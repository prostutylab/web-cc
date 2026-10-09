import { describe, expect, it } from "vitest";
import {
  activeJobWhere,
  buildJobsWhere,
  endOfDayDhaka,
  deadlineToInput,
  formatDeadline,
  getJobFlags,
  jobsHref,
  locationOptions,
  normalizeLocation,
  parseApplyLink,
  parseJobsQuery,
  pickSimilarJobs,
} from "@/lib/jobs";

const DAY = 86400000;
const now = new Date("2026-10-09T06:00:00Z");

describe("deadlines", () => {
  it("saves a chosen day as the end of that day in Bangladesh time", () => {
    expect(endOfDayDhaka("2026-05-07")?.toISOString()).toBe("2026-05-07T17:59:59.000Z");
    expect(deadlineToInput(endOfDayDhaka("2026-05-07"))).toBe("2026-05-07");
  });
  it("rejects empty, malformed and impossible dates", () => {
    expect(endOfDayDhaka("")).toBeNull();
    expect(endOfDayDhaka("7 May")).toBeNull();
    expect(endOfDayDhaka("2026-02-31")).toBeNull();
  });
  it("writes the full date with year and time zone", () => {
    expect(formatDeadline(endOfDayDhaka("2026-05-07")!)).toBe(
      "7 May 2026, 11:59 PM Bangladesh time"
    );
  });
});

describe("job expiry and badges", () => {
  const flags = (postedDaysAgo: number, deadlineInDays: number | null) =>
    getJobFlags(
      {
        Timestamp: new Date(now.getTime() - postedDaysAgo * DAY),
        deadline: deadlineInDays === null ? null : new Date(now.getTime() + deadlineInDays * DAY),
      },
      now
    );

  it("a job past its deadline is closed", () => {
    expect(flags(30, -1).closed).toBe(true);
    expect(flags(30, 1).closed).toBe(false);
  });
  it("a job with no deadline is never closed", () => {
    expect(flags(400, null).closed).toBe(false);
  });
  it("New means added in the last 7 days, and never on a closed job", () => {
    expect(flags(2, 10).isNew).toBe(true);
    expect(flags(8, 10).isNew).toBe(false);
    expect(flags(1, -1).isNew).toBe(false);
  });
  it("Closing soon means a deadline within 3 days", () => {
    expect(flags(30, 2).closingSoon).toBe(true);
    expect(flags(30, 5).closingSoon).toBe(false);
    expect(flags(30, -1).closingSoon).toBe(false);
  });
  it("a job without a deadline is stale after 90 days", () => {
    expect(flags(100, null).stale).toBe(true);
    expect(flags(10, null).stale).toBe(false);
    expect(flags(100, 5).stale).toBe(false);
  });
  it("the database filter hides exactly the closed jobs", () => {
    expect(activeJobWhere(["a", "b"])).toEqual({ id: { notIn: ["a", "b"] } });
  });
  it("with no closed jobs (or no deadline data) every job counts as open", () => {
    expect(activeJobWhere([])).toEqual({});
    expect(activeJobWhere()).toEqual({});
  });
});

describe("apply links", () => {
  it("names the real destination", () => {
    expect(parseApplyLink("https://forms.gle/abc")?.label).toBe("Apply with Google Form");
    expect(parseApplyLink("https://www.linkedin.com/jobs/view/1")?.label).toBe("Apply on LinkedIn");
    expect(parseApplyLink("https://careers.hsbc.com/x")?.label).toBe("Apply on careers.hsbc.com");
  });
  it("adds https to a link typed without a scheme", () => {
    expect(parseApplyLink("example.com/apply")?.href).toBe("https://example.com/apply");
  });
  it("rejects anything that is not a web address", () => {
    expect(parseApplyLink("javascript:alert(1)")).toBeNull();
    expect(parseApplyLink("mailto:a@b.com")).toBeNull();
    expect(parseApplyLink("localhost")).toBeNull();
    expect(parseApplyLink("  ")).toBeNull();
  });
});

describe("filters in the URL", () => {
  it("reads valid values and ignores invalid ones", () => {
    expect(
      parseJobsQuery({ q: "  react ", type: "internship", mode: "bogus", location: "Dhaka", page: "3" })
    ).toEqual({ q: "react", type: "internship", mode: undefined, location: "Dhaka", page: 3 });
    expect(parseJobsQuery({ page: "-4" }).page).toBe(1);
    expect(parseJobsQuery({ page: "99999999" }).page).toBe(1000);
    expect(parseJobsQuery({ type: ["contract", "x"] }).type).toBe("contract");
  });
  it("builds links that reset the page when a filter changes", () => {
    const q = parseJobsQuery({ type: "internship", page: "2" });
    expect(jobsHref(q, { mode: "remote" })).toBe("/jobs?type=internship&mode=remote");
    expect(jobsHref(q, { type: null })).toBe("/jobs");
    expect(jobsHref(q, { page: 3 })).toBe("/jobs?type=internship&page=3");
    expect(jobsHref(parseJobsQuery({}), { q: "c++ & sql" })).toBe("/jobs?q=c%2B%2B+%26+sql");
  });
  it("always keeps the open-jobs filter and adds the chosen ones", () => {
    const where = buildJobsWhere(parseJobsQuery({ type: "internship", q: "intern" }), ["x"]) as {
      AND: Record<string, unknown>[];
    };
    expect(where.AND).toHaveLength(3);
    expect(where.AND[0]).toEqual({ id: { notIn: ["x"] } });
    expect(where.AND[1]).toEqual({ type: "internship" });
  });
});

describe("locations and similar jobs", () => {
  it("groups free-text locations by place", () => {
    expect(normalizeLocation("Gulshan, Dhaka")).toBe("Dhaka");
    expect(normalizeLocation("Dhaka,Bangladesh")).toBe("Dhaka");
    expect(normalizeLocation("Anywhere in Bangladesh")).toBe("Anywhere in Bangladesh");
    expect(normalizeLocation(" ")).toBeNull();
    expect(locationOptions(["Dhaka,Bangladesh", "Gulshan,Dhaka", "Dhaka", "Sylhet", null])).toEqual([
      { label: "Dhaka", count: 3 },
      { label: "Sylhet", count: 1 },
    ]);
  });
  it("ranks similar jobs and leaves out the job itself", () => {
    const mk = (id: string, type: string, mode: string | null, location: string) => ({
      id, type, workMode: mode, location, company: "X", Timestamp: new Date(now.getTime() - DAY),
    });
    const current = mk("cur", "internship", "remote", "Dhaka");
    const result = pickSimilarJobs(current, [
      mk("a", "full_time", "onsite", "Sylhet"),
      mk("b", "internship", "remote", "Dhaka"),
      mk("c", "internship", "onsite", "Khulna"),
      mk("cur", "internship", "remote", "Dhaka"),
    ]);
    expect(result.map((j) => j.id)).toEqual(["b", "c", "a"]);
  });
});
