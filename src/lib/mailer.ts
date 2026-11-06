import { resolve4 } from "node:dns/promises";
import nodemailer from "nodemailer";

export type MailTransporter = ReturnType<typeof nodemailer.createTransport>;

// Builds the Gmail connection (needs GMAIL_USER and GMAIL_APP_PASSWORD in .env).
// Throws if the settings are missing. Pass { pool: true } to reuse one
// connection for many emails (used by the bulk scripts).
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

// The "From" line: EMAIL_FROM in .env, or the Gmail account itself.
export function mailFrom(): string {
  return process.env.EMAIL_FROM || `BUP Career Club <${process.env.GMAIL_USER}>`;
}

// Escapes text for safe use inside an HTML email.
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
