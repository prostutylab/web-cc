// Input rules for the Board-In: Express application. Shared by the form (to
// show errors early) and the API (the real check). Holds no points.
import {
  BOARDIN_EXPRESS_BATCHES,
  BOARDIN_EXPRESS_CLUSTERS,
  BOARDIN_EXPRESS_DEPARTMENTS,
  BOARDIN_EXPRESS_PASSWORD,
  BOARDIN_EXPRESS_SKILLS,
} from "@/content/boardInExpress";
import { BD_PHONE_REGEX } from "@/lib/mic";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const STUDENT_ID_REGEX = /^\d{8,14}$/;
export const FACT_MIN_CHARS = 20;
export const FACT_MAX_CHARS = 1000;

export type TicketFields = {
  fullName: string;
  studentId: string;
  email: string;
  phone: string;
  batch: string;
  department: string;
};

export type BaggageFields = {
  portfolioUrl: string;
  skills: string[];
  otherSkill: string;
  linkedinUrl: string;
  fact: string;
  password: string;
};

export type FieldErrors = Partial<Record<string, string>>;

// Adds https:// to a scheme-less link; returns null for anything that is not
// a valid http(s) address.
export function normalizeUrl(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`;
  try {
    const url = new URL(withScheme);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function countSentences(text: string): number {
  return text
    .split(/[.!?।]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1).length;
}

export function validateTicket(f: TicketFields): FieldErrors {
  const e: FieldErrors = {};
  const name = f.fullName.trim();
  if (name.length < 2) e.fullName = "Please enter your full name.";
  else if (name.length > 100) e.fullName = "Name is too long.";
  if (!STUDENT_ID_REGEX.test(f.studentId.trim()))
    e.studentId = "Enter your student ID (numbers only).";
  if (!EMAIL_REGEX.test(f.email.trim()) || f.email.length > 200)
    e.email = "Enter a valid email address.";
  if (!BD_PHONE_REGEX.test(f.phone.replace(/[\s-]/g, "")))
    e.phone = "Enter a valid Bangladeshi number, e.g. 01712345678.";
  if (!(BOARDIN_EXPRESS_BATCHES as readonly string[]).includes(f.batch))
    e.batch = "Select your batch.";
  if (!(BOARDIN_EXPRESS_DEPARTMENTS as readonly string[]).includes(f.department))
    e.department = "Select your department.";
  return e;
}

export function isClusterId(value: unknown): boolean {
  return BOARDIN_EXPRESS_CLUSTERS.some((c) => c.id === value);
}

export function validateBaggage(f: BaggageFields): FieldErrors {
  const e: FieldErrors = {};
  if (f.portfolioUrl.trim() && !normalizeUrl(f.portfolioUrl))
    e.portfolioUrl = "Enter a valid link (https://...).";
  if (f.linkedinUrl.trim() && !normalizeUrl(f.linkedinUrl))
    e.linkedinUrl = "Enter a valid link (https://...).";
  if (f.skills.length === 0) e.skills = "Pick at least one (or N/A).";
  else if (f.skills.some((s) => !(BOARDIN_EXPRESS_SKILLS as readonly string[]).includes(s)))
    e.skills = "Unknown skill selected.";
  if (f.skills.includes("Other") && !f.otherSkill.trim())
    e.otherSkill = "Write down your other skill.";
  if (f.otherSkill.length > 200) e.otherSkill = "Keep it under 200 characters.";
  const fact = f.fact.trim();
  if (fact.length < FACT_MIN_CHARS) e.fact = "Tell us a little more (3 to 5 sentences).";
  else if (fact.length > FACT_MAX_CHARS) e.fact = `Keep it under ${FACT_MAX_CHARS} characters.`;
  if (f.password.trim() !== BOARDIN_EXPRESS_PASSWORD)
    e.password = `Type the word ${BOARDIN_EXPRESS_PASSWORD} in capital letters.`;
  return e;
}
