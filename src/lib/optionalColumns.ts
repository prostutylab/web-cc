import prisma from "@/lib/prisma";

// Three OPTIONAL features need a column that your database does not have today:
//   Job.deadline                         (application deadline, closing jobs)
//   Member.currentCompany / currentRole  (alumni "where they work now")
//   AffiliatedCompany.tier               (Title / Signature / Partner groups)
//
// The database is NOT changed by this project (the MIC registration is live).
// These columns are therefore not in prisma/schema.prisma, so every normal query
// matches the real database. This file reads and writes the columns directly,
// and only when they exist. If they do not exist, every function here does
// nothing and the matching feature stays switched off, with no errors. If the
// columns are ever added (see prisma/sql/optional/), the features switch on by
// themselves, with no code change.
//
// Reading the list of columns (information_schema) changes nothing.

export interface DbFeatures {
  jobDeadline: boolean;
  memberWork: boolean;
  affiliationTier: boolean;
}

const OFF: DbFeatures = { jobDeadline: false, memberWork: false, affiliationTier: false };

let cache: { value: DbFeatures; at: number } | null = null;
const CACHE_MS = 60_000;

export async function getDbFeatures(): Promise<DbFeatures> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.value;
  try {
    const rows = await prisma.$queryRaw<{ table_name: string; column_name: string }[]>`
      SELECT table_name, column_name FROM information_schema.columns
      WHERE table_schema = current_schema()
        AND (
          (table_name = 'Job' AND column_name = 'deadline') OR
          (table_name = 'Member' AND column_name IN ('currentCompany', 'currentRole')) OR
          (table_name = 'AffiliatedCompany' AND column_name = 'tier')
        )`;
    const has = (table: string, column: string) =>
      rows.some((r) => r.table_name === table && r.column_name === column);
    const value: DbFeatures = {
      jobDeadline: has("Job", "deadline"),
      // Both columns are needed for the alumni feature
      memberWork: has("Member", "currentCompany") && has("Member", "currentRole"),
      affiliationTier: has("AffiliatedCompany", "tier"),
    };
    cache = { value, at: Date.now() };
    return value;
  } catch (error) {
    console.error("Could not check optional database columns:", error);
    return OFF;
  }
}

// For tests: forget what was found.
export function resetDbFeaturesCache() {
  cache = null;
}

/* ── Job deadline ──────────────────────────────────────────────────────── */

// Deadlines for the given jobs (only jobs that have one).
export async function getJobDeadlines(ids: string[]): Promise<Map<string, Date>> {
  const map = new Map<string, Date>();
  if (ids.length === 0 || !(await getDbFeatures()).jobDeadline) return map;
  const rows = await prisma.$queryRaw<{ id: string; deadline: Date | null }[]>`
    SELECT id, deadline FROM "Job" WHERE id = ANY(${ids}) AND deadline IS NOT NULL`;
  for (const row of rows) if (row.deadline) map.set(row.id, new Date(row.deadline));
  return map;
}

// Ids of jobs whose deadline has passed. Empty when deadlines are not available,
// so then no job is ever treated as closed.
export async function getClosedJobIds(now: Date = new Date()): Promise<string[]> {
  if (!(await getDbFeatures()).jobDeadline) return [];
  const rows = await prisma.$queryRaw<{ id: string }[]>`
    SELECT id FROM "Job" WHERE deadline IS NOT NULL AND deadline < ${now}`;
  return rows.map((r) => r.id);
}

// Adds a `deadline` field to rows that were loaded without it.
export async function withDeadlines<T extends { id: string }>(
  rows: T[]
): Promise<(T & { deadline: Date | null })[]> {
  const deadlines = await getJobDeadlines(rows.map((r) => r.id));
  return rows.map((r) => ({ ...r, deadline: deadlines.get(r.id) ?? null }));
}

// Returns false (and writes nothing) when the column does not exist.
export async function setJobDeadline(id: string, deadline: Date | null): Promise<boolean> {
  if (!(await getDbFeatures()).jobDeadline) return false;
  await prisma.$executeRaw`UPDATE "Job" SET deadline = ${deadline} WHERE id = ${id}`;
  return true;
}

/* ── Alumni company and role ───────────────────────────────────────────── */

export async function getMemberWork(
  ids: string[]
): Promise<Map<string, { company: string | null; role: string | null }>> {
  const map = new Map<string, { company: string | null; role: string | null }>();
  if (ids.length === 0 || !(await getDbFeatures()).memberWork) return map;
  const rows = await prisma.$queryRaw<
    { id: string; currentCompany: string | null; currentRole: string | null }[]
  >`SELECT id, "currentCompany", "currentRole" FROM "Member" WHERE id = ANY(${ids})`;
  for (const row of rows) {
    map.set(row.id, { company: row.currentCompany, role: row.currentRole });
  }
  return map;
}

export async function setMemberWork(
  id: string,
  company: string | null,
  role: string | null
): Promise<boolean> {
  if (!(await getDbFeatures()).memberWork) return false;
  await prisma.$executeRaw`
    UPDATE "Member" SET "currentCompany" = ${company}, "currentRole" = ${role} WHERE id = ${id}`;
  return true;
}

/* ── Affiliation tier ──────────────────────────────────────────────────── */

export async function getAffiliationTiers(): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  if (!(await getDbFeatures()).affiliationTier) return map;
  const rows = await prisma.$queryRaw<{ id: string; tier: string | null }[]>`
    SELECT id, tier FROM "AffiliatedCompany" WHERE tier IS NOT NULL`;
  for (const row of rows) if (row.tier) map.set(row.id, row.tier);
  return map;
}

export async function setAffiliationTier(id: string, tier: string): Promise<boolean> {
  if (!(await getDbFeatures()).affiliationTier) return false;
  await prisma.$executeRaw`UPDATE "AffiliatedCompany" SET tier = ${tier} WHERE id = ${id}`;
  return true;
}
