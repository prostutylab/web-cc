import type { Prisma } from "@/generated/prisma/client";

// Shared job rules: which jobs are open, which badges to show, how deadlines
// are written, how filters are read from the URL and turned into a database
// query, and how an "Apply" link is checked. Pages and the admin forms use
// these so the rules live in one place.

export const JOB_TYPES = ["full_time", "part_time", "internship", "contract"] as const;
export const WORK_MODES = ["onsite", "remote", "hybrid"] as const;
export type JobTypeValue = (typeof JOB_TYPES)[number];
export type WorkModeValue = (typeof WORK_MODES)[number];

// All club dates are Bangladesh time (UTC+6, no daylight saving).
export const TIME_ZONE = "Asia/Dhaka";
const DAY_MS = 24 * 60 * 60 * 1000;

export const NEW_WITHIN_DAYS = 7;
export const CLOSING_SOON_WITHIN_DAYS = 3;
// A job with no deadline that was posted this long ago gets a "may be closed"
// notice on its page. It is never hidden, because we cannot know it is closed.
export const STALE_AFTER_DAYS = 90;
export const JOBS_PER_PAGE = 12;

/* ── Deadlines and dates ───────────────────────────────────────────────── */

// "2026-05-07" from the admin date field -> the last second of that day in
// Bangladesh time. Returns null for empty or invalid input.
export function endOfDayDhaka(dateText: string | null | undefined): Date | null {
  const text = dateText?.trim();
  if (!text || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
  const date = new Date(`${text}T23:59:59+06:00`);
  if (Number.isNaN(date.getTime())) return null;
  // Reject impossible dates such as 2026-02-31, which JS would roll forward.
  const roundTrip = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(date);
  return roundTrip === text ? date : null;
}

// The reverse, for pre-filling the admin date field.
export function deadlineToInput(deadline: Date | null | undefined): string {
  if (!deadline) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(deadline);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

// "7 May 2026, 11:59 PM Bangladesh time": full date, year and time zone.
export function formatDeadline(date: Date): string {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .toUpperCase();
  return `${formatDate(date)}, ${time} Bangladesh time`;
}

/* ── Open, closed and badges ───────────────────────────────────────────── */

// Prisma filter for jobs that can still be applied to: every job except the
// ones whose deadline has passed. `closedIds` comes from getClosedJobIds()
// (src/lib/optionalColumns.ts); it is empty when deadlines are not available,
// and then every job counts as open.
export function activeJobWhere(closedIds: string[] = []): Prisma.JobWhereInput {
  return closedIds.length > 0 ? { id: { notIn: closedIds } } : {};
}

export interface JobFlags {
  closed: boolean;
  closingSoon: boolean;
  isNew: boolean;
  // No deadline and posted long ago: may be closed already
  stale: boolean;
}

export function getJobFlags(
  job: { Timestamp: Date; deadline: Date | null },
  now: Date = new Date()
): JobFlags {
  const posted = job.Timestamp.getTime();
  const deadline = job.deadline?.getTime() ?? null;
  const closed = deadline !== null && deadline < now.getTime();
  const closingSoon =
    deadline !== null &&
    !closed &&
    deadline - now.getTime() <= CLOSING_SOON_WITHIN_DAYS * DAY_MS;
  return {
    closed,
    closingSoon,
    isNew: !closed && now.getTime() - posted <= NEW_WITHIN_DAYS * DAY_MS,
    stale: deadline === null && now.getTime() - posted > STALE_AFTER_DAYS * DAY_MS,
  };
}

/* ── Apply link ────────────────────────────────────────────────────────── */

export interface ApplyLink {
  href: string;
  host: string;
  // Button text that says where the link really goes
  label: string;
}

// Accepts "https://...", "http://..." and also "example.com/apply" (no scheme).
// Anything else (javascript:, mailto:, garbage) returns null so a bad value is
// never rendered as a link.
export function parseApplyLink(raw: string | null | undefined): ApplyLink | null {
  const text = raw?.trim();
  if (!text) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`;
  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (!url.hostname.includes(".")) return null;

  const host = url.hostname.replace(/^www\./, "");
  let label = `Apply on ${host}`;
  if (host === "forms.gle" || (host === "docs.google.com" && url.pathname.startsWith("/forms"))) {
    label = "Apply with Google Form";
  } else if (host.endsWith("linkedin.com")) {
    label = "Apply on LinkedIn";
  }
  return { href: url.toString(), host, label };
}

/* ── Stored text lists ─────────────────────────────────────────────────── */

// Responsibilities, requirements and skills are stored as a JSON array string.
// Older rows may hold plain comma or newline separated text.
export function parseJsonField(value: string | null | undefined): string[] {
  if (!value?.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return value
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
}

/* ── Filters in the URL ────────────────────────────────────────────────── */

export interface JobsQuery {
  q: string;
  type?: JobTypeValue;
  mode?: WorkModeValue;
  location?: string;
  page: number;
}

type RawParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

// Reads ?q=&type=&mode=&location=&page= and ignores anything invalid.
export function parseJobsQuery(params: RawParams): JobsQuery {
  const type = first(params.type);
  const mode = first(params.mode);
  const page = parseInt(first(params.page), 10);
  return {
    q: first(params.q).trim().slice(0, 100),
    type: (JOB_TYPES as readonly string[]).includes(type) ? (type as JobTypeValue) : undefined,
    mode: (WORK_MODES as readonly string[]).includes(mode) ? (mode as WorkModeValue) : undefined,
    location: first(params.location).trim().slice(0, 60) || undefined,
    page: Number.isFinite(page) && page > 0 ? Math.min(page, 1000) : 1,
  };
}

// Link to /jobs with some filters changed. A filter that is already selected is
// switched off when it is picked again. Changing a filter goes back to page 1.
export function jobsHref(
  query: JobsQuery,
  change: Partial<Record<"q" | "type" | "mode" | "location" | "page", string | number | null>>
): string {
  const next: Record<string, string> = {};
  const merged = { ...query, ...change } as Record<string, unknown>;
  if (!("page" in change)) merged.page = 1;
  for (const key of ["q", "type", "mode", "location"] as const) {
    const value = merged[key];
    if (typeof value === "string" && value) next[key] = value;
  }
  if (typeof merged.page === "number" && merged.page > 1) next.page = String(merged.page);
  const qs = new URLSearchParams(next).toString();
  return qs ? `/jobs?${qs}` : "/jobs";
}

export function hasActiveFilters(query: JobsQuery): boolean {
  return Boolean(query.q || query.type || query.mode || query.location);
}

// Database filter for a jobs query: open jobs only, plus whatever was chosen.
export function buildJobsWhere(
  query: JobsQuery,
  closedIds: string[] = []
): Prisma.JobWhereInput {
  const and: Prisma.JobWhereInput[] = [activeJobWhere(closedIds)];
  if (query.type) and.push({ type: query.type });
  if (query.mode) and.push({ workMode: query.mode });
  if (query.location) {
    and.push({ location: { contains: query.location, mode: "insensitive" } });
  }
  if (query.q) {
    const contains = { contains: query.q, mode: "insensitive" as const };
    and.push({
      OR: [
        { position: contains },
        { company: contains },
        { location: contains },
        { skills: contains },
        { description: contains },
      ],
    });
  }
  return { AND: and };
}

/* ── Location chips ────────────────────────────────────────────────────── */

// "Gulshan, Dhaka" and "Dhaka,Bangladesh" both become "Dhaka". Free-text
// locations are reduced to the last place name so filters group them.
export function normalizeLocation(location: string | null | undefined): string | null {
  const text = location?.trim();
  if (!text) return null;
  if (/anywhere|nationwide|all over/i.test(text)) return "Anywhere in Bangladesh";
  const parts = text
    .split(/[,|/]/)
    .map((p) => p.trim())
    .filter((p) => p && !/^bangladesh$/i.test(p));
  const last = parts[parts.length - 1];
  if (!last) return null;
  return last.replace(/\b\w/g, (c) => c.toUpperCase());
}

// The most common places among the given locations, for the location chips.
export function locationOptions(
  locations: (string | null)[],
  limit = 6
): { label: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const location of locations) {
    const name = normalizeLocation(location);
    if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    .slice(0, limit);
}

/* ── Similar jobs ──────────────────────────────────────────────────────── */

export function pickSimilarJobs<
  T extends {
    id: string;
    type: string;
    workMode: string | null;
    location: string | null;
    company: string;
    Timestamp: Date;
  },
>(current: T, candidates: T[], count = 3): T[] {
  const place = normalizeLocation(current.location);
  const scored = candidates
    .filter((c) => c.id !== current.id)
    .map((c) => ({
      job: c,
      score:
        (c.type === current.type ? 2 : 0) +
        (c.workMode && c.workMode === current.workMode ? 1 : 0) +
        (place && normalizeLocation(c.location) === place ? 1 : 0) +
        (c.company === current.company ? 1 : 0),
    }));
  scored.sort(
    (a, b) => b.score - a.score || b.job.Timestamp.getTime() - a.job.Timestamp.getTime()
  );
  return scored.slice(0, count).map((s) => s.job);
}
