// Applies reviewed fixes to individual jobs, listed in scripts/jobs/fixes.json.
// Only entries with "approved": true are applied. Everything else is shown as
// skipped. Nothing is guessed: each change was proposed by a person or by the
// report script and then approved by a person.
//
//   npm run jobs:fix                                          dry run: shows before and after
//   npm run jobs:fix -- --apply --confirm-host=<host>         applies the approved entries
//
// Before any change the old values are saved to scripts/jobs/backups/fixes-<time>.json.
import fs from "node:fs";
import path from "node:path";
import prisma from "../../src/lib/prisma";
import {
  endOfDayDhaka,
  formatDeadline,
  JOB_TYPES,
  parseApplyLink,
  WORK_MODES,
} from "../../src/lib/jobs";
import { getDbFeatures, getJobDeadlines, setJobDeadline } from "../../src/lib/optionalColumns";
import { option, resolveMode, timestamp } from "./_common";

interface Fix {
  id: string;
  approved: boolean;
  reason: string;
  set: {
    type?: string;
    workMode?: string | null;
    deadline?: string | null; // "YYYY-MM-DD", the last day to apply (Bangladesh time)
    recruitingUrl?: string | null;
  };
}

function toUpdate(fix: Fix): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  const { set } = fix;
  if (set.type !== undefined) {
    if (!(JOB_TYPES as readonly string[]).includes(set.type)) throw new Error(`invalid type "${set.type}"`);
    data.type = set.type;
  }
  if (set.workMode !== undefined) {
    if (set.workMode !== null && !(WORK_MODES as readonly string[]).includes(set.workMode)) throw new Error(`invalid workMode "${set.workMode}"`);
    data.workMode = set.workMode;
  }
  // The deadline is handled separately (see fixDeadline below)
  if (set.deadline !== undefined && set.deadline !== null && !endOfDayDhaka(set.deadline)) {
    throw new Error(`invalid deadline "${set.deadline}" (use YYYY-MM-DD)`);
  }
  if (set.recruitingUrl !== undefined) {
    if (set.recruitingUrl === null) data.recruitingUrl = null;
    else {
      const link = parseApplyLink(set.recruitingUrl);
      if (!link) throw new Error(`invalid recruitingUrl "${set.recruitingUrl}"`);
      data.recruitingUrl = link.href;
    }
  }
  return data;
}

function show(value: unknown): string {
  if (value instanceof Date) return formatDeadline(value);
  return value === null || value === undefined ? "none" : String(value);
}

async function main() {
  const { apply } = resolveMode("jobs:fix");
  // --file=<path> reviews a different list than the default fixes.json
  const file = option("file") ? path.resolve(option("file")!) : path.join(__dirname, "fixes.json");
  const fixes: Fix[] = JSON.parse(fs.readFileSync(file, "utf8")).fixes;
  const backup: { id: string; before: Record<string, unknown> }[] = [];
  const deadlineAvailable = (await getDbFeatures()).jobDeadline;
  let applied = 0;

  for (const fix of fixes) {
    const job = await prisma.job.findUnique({ where: { id: fix.id } });
    const title = job ? `${job.company} | ${job.position}` : fix.id;
    if (!job) { console.log(`SKIP  ${title}: no job with this id\n`); continue; }
    if (!fix.approved) { console.log(`SKIP  ${title}: not approved yet (set "approved": true in fixes.json)\n        reason: ${fix.reason}\n`); continue; }

    const data = toUpdate(fix);
    console.log(`FIX   ${title}\n        reason: ${fix.reason}`);
    const before: Record<string, unknown> = {};
    for (const key of Object.keys(data)) {
      before[key] = (job as unknown as Record<string, unknown>)[key];
      console.log(`        ${key}: ${show(before[key])}  ->  ${show(data[key])}`);
    }
    // Deadline: only if the database has the column
    const wantsDeadline = fix.set.deadline !== undefined;
    const newDeadline = fix.set.deadline ? endOfDayDhaka(fix.set.deadline) : null;
    if (wantsDeadline) {
      if (!deadlineAvailable) {
        console.log("        deadline: SKIPPED (the database has no deadline column)");
      } else {
        const current = (await getJobDeadlines([job.id])).get(job.id) ?? null;
        before.deadline = current;
        console.log(`        deadline: ${show(current)}  ->  ${show(newDeadline)}`);
      }
    }
    console.log("");
    backup.push({ id: job.id, before });
    if (apply) {
      if (Object.keys(data).length > 0) await prisma.job.update({ where: { id: job.id }, data });
      if (wantsDeadline && deadlineAvailable) await setJobDeadline(job.id, newDeadline);
      applied++;
    }
  }

  if (apply && backup.length > 0) {
    const dir = path.join(__dirname, "backups");
    fs.mkdirSync(dir, { recursive: true });
    const out = path.join(dir, `fixes-${timestamp()}.json`);
    fs.writeFileSync(out, JSON.stringify(backup, null, 2));
    console.log(`Old values saved to ${out}`);
  }
  console.log(apply ? `Applied ${applied} fixes.` : "This was a dry run. Nothing was changed.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
