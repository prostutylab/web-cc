import { beforeEach, describe, expect, it, vi } from "vitest";

// The three optional columns are not in your database. These tests prove the
// site is safe in both situations: columns missing (today) and columns present
// (if they are ever added). The database is replaced by a mock.
const queryRaw = vi.fn();
const executeRaw = vi.fn();
vi.mock("@/lib/prisma", () => ({ default: { $queryRaw: queryRaw, $executeRaw: executeRaw } }));

const { getDbFeatures, resetDbFeaturesCache, getClosedJobIds, getJobDeadlines, withDeadlines,
  setJobDeadline, getMemberWork, setMemberWork, getAffiliationTiers, setAffiliationTier } =
  await import("@/lib/optionalColumns");

// What information_schema returns for each situation
const MISSING: { table_name: string; column_name: string }[] = [];
const PRESENT = [
  { table_name: "Job", column_name: "deadline" },
  { table_name: "Member", column_name: "currentCompany" },
  { table_name: "Member", column_name: "currentRole" },
  { table_name: "AffiliatedCompany", column_name: "tier" },
];

// The first query is always the column check; later ones return `data`.
function database(columns: typeof MISSING, data: unknown[] = []) {
  queryRaw.mockReset();
  queryRaw.mockResolvedValueOnce(columns).mockResolvedValue(data);
}

beforeEach(() => {
  resetDbFeaturesCache();
  executeRaw.mockReset();
});

describe("columns missing (your database today)", () => {
  beforeEach(() => database(MISSING));

  it("reports every feature as off", async () => {
    expect(await getDbFeatures()).toEqual({ jobDeadline: false, memberWork: false, affiliationTier: false });
  });
  it("never treats a job as closed and never asks the database for deadlines", async () => {
    expect(await getClosedJobIds()).toEqual([]);
    expect((await getJobDeadlines(["a"])).size).toBe(0);
    // only the column check ran, no query on the missing column
    expect(queryRaw).toHaveBeenCalledTimes(1);
  });
  it("adds an empty deadline to rows", async () => {
    expect(await withDeadlines([{ id: "a" }])).toEqual([{ id: "a", deadline: null }]);
  });
  it("writes nothing", async () => {
    expect(await setJobDeadline("a", new Date())).toBe(false);
    expect(await setMemberWork("m", "Co", "Role")).toBe(false);
    expect(await setAffiliationTier("c", "title")).toBe(false);
    expect(executeRaw).not.toHaveBeenCalled();
  });
  it("returns nothing for alumni work and tiers", async () => {
    expect((await getMemberWork(["m"])).size).toBe(0);
    expect((await getAffiliationTiers()).size).toBe(0);
  });
});

describe("columns present (if they are ever added)", () => {
  it("reports the features as on", async () => {
    database(PRESENT);
    expect(await getDbFeatures()).toEqual({ jobDeadline: true, memberWork: true, affiliationTier: true });
  });
  it("needs BOTH alumni columns for the alumni feature", async () => {
    database([{ table_name: "Member", column_name: "currentCompany" }]);
    expect((await getDbFeatures()).memberWork).toBe(false);
  });
  it("lists closed jobs and attaches deadlines", async () => {
    database(PRESENT, [{ id: "old" }]);
    expect(await getClosedJobIds()).toEqual(["old"]);
    resetDbFeaturesCache();
    const when = new Date("2026-05-07T17:59:59Z");
    database(PRESENT, [{ id: "a", deadline: when }]);
    expect(await withDeadlines([{ id: "a" }, { id: "b" }])).toEqual([
      { id: "a", deadline: when },
      { id: "b", deadline: null },
    ]);
  });
  it("writes when the columns exist", async () => {
    database(PRESENT);
    expect(await setJobDeadline("a", new Date())).toBe(true);
    expect(executeRaw).toHaveBeenCalledTimes(1);
  });
});

describe("a failing check", () => {
  it("falls back to everything off instead of breaking the page", async () => {
    queryRaw.mockReset();
    queryRaw.mockRejectedValue(new Error("connection lost"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await getDbFeatures()).toEqual({ jobDeadline: false, memberWork: false, affiliationTier: false });
  });
});
