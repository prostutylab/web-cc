import { MIC_FULL_NAME } from "@/lib/mic";
import { createGmailTransporter, mailFrom, type MailTransporter } from "@/lib/mailer";

const EVENT_PAGE_URL = "https://www.facebook.com/share/1HeBpXwMSQ";

export function buildMicConfirmationEmail() {
  const eventName = `${MIC_FULL_NAME} 2026`;
  const subject = `Registration Confirmed: ${eventName}`;

  const text = `Dear Participant,

This email is to confirm that you have been successfully registered for ${eventName}, the 4th edition of BUP Career Club’s flagship national public speaking competition.

Thank you for registering for MIC 2026. Further updates regarding the competition will be communicated through our official channels. Please keep an eye on your email and the official event page for announcements.

Event Page Link: ${EVENT_PAGE_URL}

We look forward to having you on board for MIC 2026.

Regards,
BUP Career Club
`;

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0f172a;max-width:600px">
<p>Dear Participant,</p>
<p>This email is to confirm that you have been successfully registered for <strong>${eventName}</strong>, the 4th edition of BUP Career Club’s flagship national public speaking competition.</p>
<p>Thank you for registering for MIC 2026. Further updates regarding the competition will be communicated through our official channels. Please keep an eye on your email and the official event page for announcements.</p>
<p>Event Page Link: <a href="${EVENT_PAGE_URL}">${EVENT_PAGE_URL}</a></p>
<p>We look forward to having you on board for MIC 2026.</p>
<p>Regards,<br>BUP Career Club</p>
</div>`;

  return { subject, text, html };
}

// The Gmail connection is shared with other events; kept exported from here
// so the MIC scripts keep working.
export { createGmailTransporter, type MailTransporter };

// Sends the confirmation through Gmail (optionally EMAIL_FROM in .env). Throws if
// the settings are missing or Gmail refuses the message; callers decide what to
// do about it. Pass a transporter to reuse a connection across many emails.
export async function sendMicConfirmationEmail(
  to: string,
  transporter?: MailTransporter
): Promise<void> {
  const mailer = transporter ?? (await createGmailTransporter());

  const { subject, text, html } = buildMicConfirmationEmail();
  await mailer.sendMail({
    from: mailFrom(),
    to,
    subject,
    text,
    html,
  });
}
