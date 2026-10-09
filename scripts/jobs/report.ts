// READ-ONLY report on every job: what looks wrong and what to check.
// It never changes the database.
//
//   npm run jobs:report
//
import prisma from "../../src/lib/prisma";
import {
  formatDate,
  formatDeadline,
  getJobFlags,
  parseApplyLink,
} from "../../src/lib/jobs";
import { getDbFeatures, withDeadlines } from "../../src/lib/optionalColumns";
import { databaseHost } from "./_common";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// Looks for text like "Deadline: 07th May" in the description and proposes a
// date. The year is guessed from the posting date, so a human must check it.
function findDeadlineMention(description: string, posted: Date): { text: string; proposed: string | null } | null {
  const match = description.match(
    /(deadline|apply (?:by|before)|last date|closing date)[^\n.]{0,40}?(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]{3,9})/i
  );
  if (!match) return null;
  const day = parseInt(match[2], 10);
  const monthIndex = MONTHS.indexOf(match[3].slice(0, 3).toLowerCase());
  const snippet = match[0].replace(/\s+/g, " ");
  if (monthIndex < 0 || day < 1 || day > 31) return { text: snippet, proposed: null };
  let year = posted.getUTCFullYear();
  // A deadline earlier in the calendar than the posting date is next year.
  if (new Date(Date.UTC(year, monthIndex, day)).getTime() < posted.getTime() - 7 * 86400000) year += 1;
  const iso = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return { text: snippet, proposed: iso };
}

async function main() {
  console.log(`Database host: ${databaseHost()}  (read-only report)\n`);
  const features = await getDbFeatures();
  const jobs = await withDeadlines(await prisma.job.findMany({ orderBy: { Timestamp: "desc" } }));
  const now = new Date();
  if (!features.jobDeadline) {
    console.log("Note: the database has no deadline column, so deadlines are not available.");
    console.log("      Deadline notes below come only from the job text.\n");
  }
  const endpoint = process.env.IMAGEKIT_URL_ENDPOINT ?? "";
  const counts = { total: jobs.length, closed: 0, stale: 0, noDeadline: 0, offsiteLogo: 0, badLink: 0, typeCheck: 0 };

  for (const job of jobs) {
    const flags = getJobFlags(job, now);
    const notes: string[] = [];

    if (flags.closed) { counts.closed++; notes.push("CLOSED: deadline passed, hidden from the public list"); }
    if (!job.deadline) { counts.noDeadline++; notes.push("No deadline set"); }
    if (flags.stale) { counts.stale++; notes.push("STALE: no deadline and posted more than 90 days ago, may be closed"); }

    const looksLikeIntern = /intern/i.test(job.position);
    if (looksLikeIntern && job.type !== "internship") {
      counts.typeCheck++;
      notes.push(`CHECK TYPE: the title says "intern" but the type is "${job.type}"`);
    }
    if (job.type === "internship" && !/intern|placement|trainee/i.test(job.position + " " + job.description)) {
      counts.typeCheck++;
      notes.push("CHECK TYPE: type is internship but the text never says intern, placement or trainee");
    }

    const mention = findDeadlineMention(job.description, job.Timestamp);
    if (mention && !job.deadline) {
      notes.push(
        `DEADLINE IN TEXT: "${mention.text}"` +
          (mention.proposed ? ` -> proposed ${mention.proposed} (year guessed from the posting date, please check)` : "")
      );
    }

    const onOwnHost = endpoint && job.companyImage.startsWith(endpoint);
    if (!onOwnHost) {
      counts.offsiteLogo++;
      let host = "invalid URL";
      try { host = new URL(job.companyImage).host; } catch {}
      notes.push(`LOGO hosted elsewhere (${host}): run npm run jobs:logos`);
    }

    if (job.recruitingUrl) {
      const link = parseApplyLink(job.recruitingUrl);
      if (!link) { counts.badLink++; notes.push(`APPLY LINK is not a valid web address: "${job.recruitingUrl}"`); }
      else notes.push(`Apply button will say "${link.label}" (goes to ${link.host})`);
    } else if (!job.recruiterMail) {
      notes.push("No apply link and no recruiter email");
    }

    console.log(`${job.company} | ${job.position}`);
    console.log(`  id ${job.id}`);
    console.log(`  type ${job.type}, mode ${job.workMode ?? "-"}, posted ${formatDate(job.Timestamp)}, deadline ${job.deadline ? formatDeadline(job.deadline) : "none"}`);
    for (const n of notes) console.log(`  - ${n}`);
    console.log("");
  }

  console.log("Summary");
  console.log(`  ${counts.total} jobs, ${counts.closed} closed, ${counts.noDeadline} without a deadline (${counts.stale} of them stale)`);
  console.log(`  ${counts.offsiteLogo} logos hosted on other websites, ${counts.badLink} invalid apply links, ${counts.typeCheck} job types to check`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
