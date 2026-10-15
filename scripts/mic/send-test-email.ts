// Sends ONE real MIC confirmation email to an address you choose, to check that
// the wording and the Gmail settings work. It does not read or change the
// database or any spreadsheet.
//
//   npx tsx scripts/mic/send-test-email.ts you@example.com
//
import "dotenv/config";
import { sendMicConfirmationEmail } from "../../src/lib/micEmail";

async function main() {
  const to = process.argv[2];
  if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
    console.error("Usage: npx tsx scripts/mic/send-test-email.ts you@example.com");
    process.exit(1);
  }
  await sendMicConfirmationEmail(to);
  console.log(`Sent the confirmation email to ${to}`);
}

main().catch((error) => {
  console.error("FAILED:", error instanceof Error ? error.message : error);
  process.exit(1);
});
