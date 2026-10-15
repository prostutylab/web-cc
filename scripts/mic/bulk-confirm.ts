// Bulk-sends the MIC confirmation email, one email per person, and marks each
// registration Confirmed in the database after its email went out.
//
// Input is a JSON dump of the spreadsheet: [{ row, txn, status }] (made by
// scripts/mic/sheet.py dump). Rows are matched to the database by transaction ID.
//
//   npx tsx scripts/mic/bulk-confirm.ts <sheet.json> <log.json>            dry run (sends nothing)
//   npx tsx scripts/mic/bulk-confirm.ts <sheet.json> <log.json> --apply    send + confirm
//
// Who gets an email:
//   - sheet rows with Mail Status "No" whose transaction ID is in the database
//   - sheet rows marked "Yes" whose registration is still pending in the database
// Who is skipped (and listed): rows with no transaction ID, IDs not in the
// database, and registrations that are already Confirmed.
//
// Safe to run again: every send is written to the log file first, and anything
// already in the log is skipped.
import "dotenv/config";
import fs from "node:fs";
import prisma from "../../src/lib/prisma";
import {
  createGmailTransporter,
  sendMicConfirmationEmail,
} from "../../src/lib/micEmail";

type SheetRow = { row: number; txn: string; status: string };
type LogEntry = {
  txns: string[];
  rows: number[];
  sentAt: string;
  dbConfirmed: boolean;
};

const DELAY_MS = 2500;
const MAX_CONSECUTIVE_FAILURES = 3;

const [sheetPath, logPath, ...flags] = process.argv.slice(2);
const apply = flags.includes("--apply");

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const mask = (email: string) => email.replace(/^(.).*(@.*)$/, "$1***$2");

function readLog(): LogEntry[] {
  return fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath, "utf8")) : [];
}
function writeLog(entries: LogEntry[]) {
  fs.writeFileSync(logPath, JSON.stringify(entries, null, 2));
}

async function main() {
  if (!sheetPath || !logPath) {
    console.error("Usage: bulk-confirm.ts <sheet.json> <log.json> [--apply]");
    process.exit(1);
  }
  const sheet: SheetRow[] = JSON.parse(fs.readFileSync(sheetPath, "utf8"));
  const log = readLog();
  const alreadySent = new Set(log.flatMap((e) => e.txns));

  const registrations = await prisma.micRegistration.findMany();
  const byTxn = new Map(
    registrations.map((r) => [r.transactionId.trim().toUpperCase(), r])
  );

  // Group sheet rows by transaction ID
  const rowsByTxn = new Map<string, SheetRow[]>();
  const blankNoRows: number[] = [];
  for (const s of sheet) {
    const status = s.status.toLowerCase();
    if (!s.txn) {
      if (status === "no") blankNoRows.push(s.row);
      continue;
    }
    rowsByTxn.set(s.txn, [...(rowsByTxn.get(s.txn) ?? []), s]);
  }

  const targets: { txn: string; rows: number[]; id: string; email: string; why: string }[] = [];
  const unmatched: { txn: string; rows: number[] }[] = [];
  const alreadyConfirmed: string[] = [];
  const mixedStatus: string[] = [];

  for (const [txn, rows] of rowsByTxn) {
    const statuses = new Set(rows.map((r) => r.status.toLowerCase()));
    const hasNo = statuses.has("no");
    const reg = byTxn.get(txn);
    if (hasNo && statuses.has("yes")) mixedStatus.push(txn);
    if (!hasNo && !(statuses.has("yes") && reg && !reg.verified)) continue; // Yes + confirmed: nothing to do
    if (!reg) {
      unmatched.push({ txn, rows: rows.map((r) => r.row) });
      continue;
    }
    if (alreadySent.has(txn)) continue;
    if (reg.verified) {
      alreadyConfirmed.push(txn);
      continue;
    }
    targets.push({
      txn,
      rows: rows.map((r) => r.row),
      id: reg.id,
      email: reg.email.trim().toLowerCase(),
      why: hasNo ? 'sheet says "No"' : 'sheet says "Yes" but still pending',
    });
  }

  // One email per address, even if that person has two registrations
  const byEmail = new Map<string, typeof targets>();
  for (const t of targets) byEmail.set(t.email, [...(byEmail.get(t.email) ?? []), t]);
  const sharedEmails = [...byEmail.values()].filter((g) => g.length > 1);

  console.log(`Mode: ${apply ? "APPLY (will send)" : "DRY RUN (sends nothing)"}`);
  console.log(`Registrations in database: ${registrations.length}`);
  console.log(`Already in the log (sent earlier): ${alreadySent.size}`);
  console.log(`To email now: ${byEmail.size} emails covering ${targets.length} registrations`);
  console.log(`  of which "Yes" in sheet but pending in DB: ${targets.filter((t) => t.why.includes("Yes")).length}`);
  console.log(`  registrations sharing an email (one mail for both): ${sharedEmails.length}`);
  console.log(`Skipped: ${blankNoRows.length} rows with no transaction ID`);
  console.log(`Skipped: ${unmatched.length} transaction IDs not in the database: ${unmatched.map((u) => `${u.txn} (row ${u.rows.join(",")})`).join("; ") || "none"}`);
  console.log(`Skipped: ${alreadyConfirmed.length} already Confirmed in the database`);
  console.log(`Same transaction ID on rows with different statuses: ${mixedStatus.join(", ") || "none"}`);
  for (const t of targets.filter((t) => t.why.includes("Yes"))) {
    console.log(`  "Yes but pending": ${t.txn} -> ${mask(t.email)} (row ${t.rows.join(",")})`);
  }

  if (!apply) {
    console.log("\nDry run only. Add --apply to send.");
    return;
  }

  const transporter = await createGmailTransporter({ pool: true });
  await transporter.verify();
  console.log("\nGmail login OK. Sending...\n");

  let sent = 0;
  let failed = 0;
  let consecutiveFailures = 0;
  const failures: { txn: string; error: string }[] = [];

  for (const [email, group] of byEmail) {
    // Re-check right before sending: someone may have confirmed it meanwhile
    const fresh = await prisma.micRegistration.findMany({
      where: { id: { in: group.map((g) => g.id) } },
      select: { id: true, verified: true },
    });
    if (fresh.every((f) => f.verified)) continue;

    try {
      await sendMicConfirmationEmail(email, transporter);
    } catch (error) {
      failed++;
      consecutiveFailures++;
      const message = error instanceof Error ? error.message : String(error);
      group.forEach((g) => failures.push({ txn: g.txn, error: message }));
      console.log(`FAILED ${group.map((g) => g.txn).join(",")} -> ${mask(email)}: ${message}`);
      if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
        console.log(`\nStopping: ${MAX_CONSECUTIVE_FAILURES} failures in a row.`);
        break;
      }
      await sleep(DELAY_MS);
      continue;
    }
    consecutiveFailures = 0;

    // Log first, so a crash right after sending can never cause a second email
    const entry: LogEntry = {
      txns: group.map((g) => g.txn),
      rows: group.flatMap((g) => g.rows),
      sentAt: new Date().toISOString(),
      dbConfirmed: false,
    };
    log.push(entry);
    writeLog(log);

    try {
      await prisma.micRegistration.updateMany({
        where: { id: { in: group.map((g) => g.id) }, verified: false },
        data: { verified: true, verifiedAt: new Date() },
      });
      entry.dbConfirmed = true;
      writeLog(log);
    } catch (error) {
      console.log(`EMAIL SENT but database update failed for ${entry.txns.join(",")}: ${error instanceof Error ? error.message : error}`);
      console.log("Stopping so nothing is sent twice.");
      break;
    }

    sent++;
    console.log(`[${sent}/${byEmail.size}] sent + confirmed ${entry.txns.join(",")} -> ${mask(email)}`);
    await sleep(DELAY_MS);
  }

  transporter.close();
  console.log(`\nDone. Sent: ${sent}. Failed: ${failed}.`);
  if (failures.length) console.log("Failures:", JSON.stringify(failures));
}

main()
  .catch((error) => {
    console.error("ERROR:", error instanceof Error ? error.message : error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
