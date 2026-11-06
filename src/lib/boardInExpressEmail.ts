import {
  BOARDIN_EXPRESS_EDITION,
  BOARDIN_EXPRESS_NAME,
} from "@/content/boardInExpress";
import { createGmailTransporter, escapeHtml, mailFrom } from "@/lib/mailer";

// The ticket number shown on the confirmation page and in the email:
// the first 8 characters of the registration id, upper case.
export function ticketNumber(id: string): string {
  return `BX-${id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}

// Never put scores or suggestions in this email: applicants must not see them.
export function buildBoardInExpressEmail(input: {
  fullName: string;
  id: string;
  preferredCluster: string;
}) {
  const event = `${BOARDIN_EXPRESS_NAME} ${BOARDIN_EXPRESS_EDITION}`;
  const ticket = ticketNumber(input.id);
  const subject = `Registration Confirmed: ${event} | Ticket ${ticket}`;

  const text = `Dear ${input.fullName},

Your registration for ${event}, the recruitment drive of BUP Career Club, is confirmed. You are on board!

Ticket number: ${ticket}
Preferred cluster: ${input.preferredCluster}

Our team will review your application. Next steps will reach you by email, so please keep an eye on your inbox (and the spam folder).

Regards,
BUP Career Club
`;

  const name = escapeHtml(input.fullName);
  const cluster = escapeHtml(input.preferredCluster);
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0f172a;max-width:600px">
<p>Dear ${name},</p>
<p>Your registration for <strong>${event}</strong>, the recruitment drive of BUP Career Club, is confirmed. You are on board!</p>
<table role="presentation" style="border-collapse:collapse;margin:16px 0;border:1px solid #e2e8f0;border-radius:10px">
<tr><td style="padding:10px 16px;color:#475569">Ticket number</td><td style="padding:10px 16px;font-weight:bold;font-family:monospace">${ticket}</td></tr>
<tr><td style="padding:10px 16px;color:#475569;border-top:1px solid #e2e8f0">Preferred cluster</td><td style="padding:10px 16px;border-top:1px solid #e2e8f0">${cluster}</td></tr>
</table>
<p>Our team will review your application. Next steps will reach you by email, so please keep an eye on your inbox (and the spam folder).</p>
<p>Regards,<br>BUP Career Club</p>
</div>`;

  return { subject, text, html };
}

export async function sendBoardInExpressEmail(input: {
  to: string;
  fullName: string;
  id: string;
  preferredCluster: string;
}): Promise<void> {
  const mailer = await createGmailTransporter();
  const { subject, text, html } = buildBoardInExpressEmail(input);
  await mailer.sendMail({ from: mailFrom(), to: input.to, subject, text, html });
}
