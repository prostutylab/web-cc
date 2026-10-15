import { resolve4 } from "node:dns/promises";
import nodemailer from "nodemailer";
import { MIC_FULL_NAME } from "@/lib/mic";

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

export type MailTransporter = ReturnType<typeof nodemailer.createTransport>;

// Builds the Gmail connection (needs GMAIL_USER and GMAIL_APP_PASSWORD in .env).
// Throws if the settings are missing. Pass { pool: true } to reuse one
// connection for many emails (used by the bulk script).
export async function createGmailTransporter(
  options: { pool?: boolean } = {}
): Promise<MailTransporter> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) {
    throw new Error("Email is not set up: GMAIL_USER or GMAIL_APP_PASSWORD is missing.");
  }

  // Connect to Gmail over IPv4 only. Left alone, nodemailer picks randomly
  // between Gmail's IPv4 and IPv6 addresses, and on networks without IPv6
  // routing the IPv6 pick fails with "connect ENETUNREACH 2404:6800:...".
  // So we look the IPv4 address up ourselves and connect to it, keeping the
  // real host name for the TLS certificate check.
  const GMAIL_HOST = "smtp.gmail.com";
  let host = GMAIL_HOST;
  try {
    const [ipv4] = await resolve4(GMAIL_HOST);
    if (ipv4) host = ipv4;
  } catch {
    // DNS lookup failed: fall back to the plain host name
  }

  return nodemailer.createTransport({
    host,
    port: 465,
    secure: true,
    auth: { user, pass },
    tls: { servername: GMAIL_HOST },
    ...(options.pool ? { pool: true, maxConnections: 1 } : {}),
  });
}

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
    from:
      process.env.EMAIL_FROM || `BUP Career Club <${process.env.GMAIL_USER}>`,
    to,
    subject,
    text,
    html,
  });
}
