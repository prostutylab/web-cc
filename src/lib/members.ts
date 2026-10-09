import prisma from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma/client";
import { getMemberWork } from "@/lib/optionalColumns";

const getSubCategoryPriority = (lower: string): number => {
  if (lower.includes("(administration)")) return 0;
  if (lower.includes("(communication)")) return 1;
  if (lower.includes("(operations)")) return 2;
  if (lower.includes("(external affairs)")) return 3;
  return 0;
};

export const getDesignationPriority = (designation: string | null): number => {
  if (!designation) return 9999;
  const lower = designation.toLowerCase().trim();
  const sub = getSubCategoryPriority(lower);

  if (lower === "president") return 0;
  if (lower.startsWith("general secretary")) return 10 + sub;
  if (lower.startsWith("senior vice president")) return 20 + sub;
  if (lower.startsWith("vice president")) return 30 + sub;
  if (lower.startsWith("assistant general secretary")) return 40 + sub;
  if (lower.startsWith("deputy treasurer")) return 60 + sub;
  if (lower.startsWith("treasurer")) return 50 + sub;
  if (lower.startsWith("joint secretary")) return 70 + sub;
  if (lower.startsWith("deputy organizing secretary")) return 110 + sub;
  if (lower.startsWith("deputy publication secretary")) return 120 + sub;
  if (lower.startsWith("deputy print media secretary")) return 130 + sub;
  if (lower.startsWith("organizing secretary")) return 80 + sub;
  if (lower.startsWith("publication secretary")) return 90 + sub;
  if (lower.startsWith("print media secretary")) return 100 + sub;
  if (lower.includes("office secretary")) return 140 + sub;

  return 500;
};

// ── Sub-executive sorting helpers ──
// Designations follow the pattern: "Head of X", "Deputy Head of X", "Assistant Head of X"

export const getSubExecutiveDepartment = (designation: string | null): string => {
  if (!designation) return "";
  const match = designation.trim().match(/\(([^)]+)\)/);
  return match ? match[1].trim() : designation.trim();
};

export const getSubExecutiveRolePriority = (designation: string | null): number => {
  if (!designation) return 99;
  const lower = designation.toLowerCase().trim();
  if (lower.startsWith("assistant head of")) return 3;
  if (lower.startsWith("deputy head of")) return 2;
  if (lower.startsWith("head of")) return 1;
  return 99;
};

export const getPanelPriority = (panel: string): number => {
  switch (panel) {
    case "executive":
      return 1;
    case "sub_executive":
      return 2;
    case "executive_member":
      return 3;
    case "general_member":
      return 4;
    default:
      return 100;
  }
};

/* ── Queries shared by the /members and /alumni pages and the API routes ── */

export const PANELS = [
  "advisory",
  "executive",
  "sub_executive",
  "executive_member",
  "general_member",
] as const;
export type PanelValue = (typeof PANELS)[number];

export const PANEL_LABELS: Record<PanelValue, string> = {
  advisory: "Advisory",
  executive: "Executive Panel",
  sub_executive: "Sub-Executive Panel",
  executive_member: "Executive Members",
  general_member: "General Members",
};

export interface MemberRow {
  id: string;
  name: string;
  designation: string | null;
  facebookUrl: string | null;
  linkedinUrl: string | null;
  imageUrl: string;
  batch: number;
  panel: string;
  status: string;
  // Alumni only, and only set for people who agreed to show them
  currentCompany?: string | null;
  currentRole?: string | null;
}

const baseSelect = {
  id: true,
  name: true,
  designation: true,
  facebookUrl: true,
  linkedinUrl: true,
  imageUrl: true,
  batch: true,
  panel: true,
  status: true,
} satisfies Prisma.MemberSelect;

function compareCurrent(a: MemberRow, b: MemberRow, panel: string): number {
  if (panel === "all") {
    const byPanel = getPanelPriority(a.panel) - getPanelPriority(b.panel);
    if (byPanel !== 0) return byPanel;
  }
  // Sub-executive: by department (A to Z), then Head, Deputy, Assistant
  if (a.panel === "sub_executive" && b.panel === "sub_executive") {
    const dept = getSubExecutiveDepartment(a.designation).localeCompare(
      getSubExecutiveDepartment(b.designation)
    );
    if (dept !== 0) return dept;
    const role =
      getSubExecutiveRolePriority(a.designation) -
      getSubExecutiveRolePriority(b.designation);
    if (role !== 0) return role;
    return a.name.localeCompare(b.name);
  }
  const byDesignation =
    getDesignationPriority(a.designation) - getDesignationPriority(b.designation);
  if (byDesignation !== 0) return byDesignation;
  const da = a.designation || "";
  const db = b.designation || "";
  if (da !== db) return da.localeCompare(db);
  return a.name.localeCompare(b.name);
}

function compareAlumni(a: MemberRow, b: MemberRow): number {
  // Newest batch first, then panel, then designation, then name
  const byBatch = b.batch - a.batch;
  if (byBatch !== 0) return byBatch;
  const byPanel = getPanelPriority(a.panel) - getPanelPriority(b.panel);
  if (byPanel !== 0) return byPanel;
  const byDesignation =
    getDesignationPriority(a.designation) - getDesignationPriority(b.designation);
  if (byDesignation !== 0) return byDesignation;
  const da = a.designation || "";
  const db = b.designation || "";
  if (da !== db) return da.localeCompare(db);
  return a.name.localeCompare(b.name);
}

// All current members of one panel ("all" = every panel except advisory),
// sorted by role.
export async function getCurrentMembers(panel: string = "all"): Promise<MemberRow[]> {
  const where: Prisma.MemberWhereInput = {
    status: "current",
    panel: panel === "all" ? { not: "advisory" } : (panel as PanelValue),
  };
  const rows = await prisma.member.findMany({ where, select: baseSelect });
  return rows.sort((a, b) => compareCurrent(a, b, panel));
}

// Alumni, newest batch first, optionally one batch.
export async function getAlumni(batch?: number): Promise<MemberRow[]> {
  const rows = await prisma.member.findMany({
    where: { status: "alumni", ...(batch !== undefined ? { batch } : {}) },
    select: baseSelect,
  });
  // Where they work now: only set for alumni who agreed, and only available if
  // the database has those columns (see src/lib/optionalColumns.ts).
  const work = await getMemberWork(rows.map((r) => r.id));
  return rows
    .map((r) => ({
      ...r,
      currentCompany: work.get(r.id)?.company ?? null,
      currentRole: work.get(r.id)?.role ?? null,
    }))
    .sort(compareAlumni);
}

// Every batch that has at least one alumnus, newest first. Built from the data,
// so a new batch appears as soon as one alumnus is added.
export async function getAlumniBatches(): Promise<number[]> {
  const rows = await prisma.member.findMany({
    where: { status: "alumni" },
    select: { batch: true },
    distinct: ["batch"],
    orderBy: { batch: "desc" },
  });
  return rows.map((r) => r.batch);
}

// The current President, or null if none is recorded. Looks for the exact
// designation "President" so Vice Presidents are not picked up.
export async function getCurrentPresident(): Promise<MemberRow | null> {
  return prisma.member.findFirst({
    where: {
      status: "current",
      designation: { equals: "President", mode: "insensitive" },
    },
    select: baseSelect,
  });
}

// Pulls one page out of a sorted list.
export function paginate<T>(items: T[], page: number, pageSize: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(page, 1), totalPages);
  return {
    items: items.slice((current - 1) * pageSize, current * pageSize),
    page: current,
    totalPages,
    total: items.length,
  };
}
