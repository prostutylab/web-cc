// Copies every job logo that lives on another website to our own ImageKit
// storage, then points the job at the copy. Fixes logos that break when the
// other website changes or expires a link (LinkedIn, Facebook, Vecteezy).
//
//   npm run jobs:logos                                       dry run: downloads and checks, uploads nothing
//   npm run jobs:logos -- --apply --confirm-host=<host>      does it for real
//
// What it changes: Job.companyImage only. Before any change, the old URLs are
// saved to scripts/jobs/backups/logos-<time>.json so it can be undone.
// A logo that cannot be downloaded or is not an image is skipped and left as is
// (the site then shows the company initial instead of a broken image).
import fs from "node:fs";
import path from "node:path";
import ImageKit from "imagekit";
import sharp from "sharp";
import prisma from "../../src/lib/prisma";
import { resolveMode, timestamp } from "./_common";

const MAX_BYTES = 5 * 1024 * 1024;
const FOLDER = "/cc-web/company-logos";

function slug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "company";
}

async function download(url: string): Promise<Buffer> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    headers: { "user-agent": "Mozilla/5.0 (BUP Career Club logo import)" },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const type = response.headers.get("content-type") ?? "";
  if (!type.startsWith("image/")) throw new Error(`not an image (${type || "no content type"})`);
  const length = Number(response.headers.get("content-length") ?? 0);
  if (length > MAX_BYTES) throw new Error("file is larger than 5 MB");
  const data = Buffer.from(await response.arrayBuffer());
  if (data.length > MAX_BYTES) throw new Error("file is larger than 5 MB");
  return data;
}

async function main() {
  const { apply } = resolveMode("jobs:logos");
  const endpoint = process.env.IMAGEKIT_URL_ENDPOINT;
  if (!endpoint) throw new Error("IMAGEKIT_URL_ENDPOINT is not set in .env");

  const imagekit = apply
    ? new ImageKit({
        publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
        urlEndpoint: endpoint,
      })
    : null;

  const jobs = await prisma.job.findMany({ select: { id: true, company: true, companyImage: true } });
  const todo = jobs.filter((j) => !j.companyImage.startsWith(endpoint));
  console.log(`${jobs.length} jobs, ${todo.length} with a logo on another website.\n`);

  const converted = new Map<string, string | null>(); // old URL -> new URL (or null if it failed)
  const backup: { id: string; company: string; oldUrl: string; newUrl: string }[] = [];
  let ok = 0;
  let failed = 0;

  for (const job of todo) {
    const label = `${job.company} (${job.id.slice(0, 8)})`;
    try {
      let newUrl = converted.get(job.companyImage);
      if (newUrl === null) throw new Error("the same logo URL already failed for another job");
      if (newUrl === undefined) {
        const raw = await download(job.companyImage);
        // WebP, at most 512 px on the longest side, never enlarged
        const webp = await sharp(raw, { density: 300 })
          .rotate()
          .resize(512, 512, { fit: "inside", withoutEnlargement: true })
          .webp({ quality: 85 })
          .toBuffer();
        if (apply && imagekit) {
          const uploaded = await imagekit.upload({
            file: webp,
            fileName: `${slug(job.company)}-${job.id.slice(0, 8)}.webp`,
            folder: FOLDER,
            useUniqueFileName: false,
          });
          newUrl = uploaded.url;
        } else {
          newUrl = `(dry run) ${FOLDER}/${slug(job.company)}-${job.id.slice(0, 8)}.webp, ${Math.round(webp.length / 1024)} KB`;
        }
        converted.set(job.companyImage, newUrl);
      }
      console.log(`OK     ${label}\n         ${job.companyImage}\n      -> ${newUrl}`);
      backup.push({ id: job.id, company: job.company, oldUrl: job.companyImage, newUrl });
      ok++;
    } catch (error) {
      failed++;
      converted.set(job.companyImage, null);
      console.log(`SKIP   ${label}: ${error instanceof Error ? error.message : error}\n         ${job.companyImage}`);
    }
  }

  if (apply && backup.length > 0) {
    const dir = path.join(__dirname, "backups");
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `logos-${timestamp()}.json`);
    fs.writeFileSync(file, JSON.stringify(backup, null, 2));
    console.log(`\nBackup of the old URLs written to ${file}`);
    for (const row of backup) {
      await prisma.job.update({ where: { id: row.id }, data: { companyImage: row.newUrl } });
    }
    console.log(`Updated ${backup.length} jobs.`);
  }

  console.log(`\nDone: ${ok} ready, ${failed} skipped.`);
  if (!apply) console.log("This was a dry run. Nothing was uploaded or changed.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
