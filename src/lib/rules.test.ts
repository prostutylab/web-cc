import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  affiliationsHref,
  categoryOptions,
  filterAffiliations,
  groupByTier,
  parseAffiliationQuery,
  shortDescription,
  tierOf,
  type AffiliationRow,
} from "@/lib/affiliations";
import {
  EVENTS,
  formatEventDates,
  getEvent,
  getEventStatus,
  getFeaturedEvent,
  getMicEarlyBirdLastDay,
  groupEvents,
} from "@/lib/events";
import { yearsSince } from "@/lib/site";
import { buildStorageName, detectCvKind } from "@/lib/uploads";
import { isRateLimited } from "@/lib/rateLimit";
import {
  applyCouponToPrice,
  BD_PHONE_REGEX,
  isMicRegistrationOpen,
} from "@/lib/mic";

// members.ts imports the database client; these tests never touch a database.
vi.mock("@/lib/prisma", () => ({ default: {} }));

const company = (over: Partial<AffiliationRow>): AffiliationRow => ({
  id: "1", name: "Co", slug: "co", logoUrl: "/x.svg", category: null, tags: [],
  seoDescription: null, content: "", tier: null, ...over,
});

describe("affiliations", () => {
  it("an empty or unknown tier counts as a partner", () => {
    expect(tierOf({ tier: null })).toBe("partner");
    expect(tierOf({ tier: "bogus" })).toBe("partner");
    expect(tierOf({ tier: "title" })).toBe("title");
  });
  it("groups companies by tier", () => {
    const g = groupByTier([company({ id: "a", tier: "title" }), company({ id: "b" }), company({ id: "c", tier: "signature" })]);
    expect([g.title.length, g.signature.length, g.partner.length]).toEqual([1, 1, 1]);
  });
  it("merges category spellings and capitalises an all-lowercase one", () => {
    const cats = categoryOptions([
      { category: "Banking" }, { category: "banking " }, { category: "Banking" }, { category: "FMCG" }, { category: null },
    ]);
    expect(cats.map((c) => [c.label, c.count])).toEqual([["Banking", 3], ["FMCG", 1]]);
  });
  it("uses the SEO description, else plain text from the profile", () => {
    expect(shortDescription(company({ seoDescription: "Own text" }))).toBe("Own text");
    const text = shortDescription(company({ content: "<p>We hire <strong>BUP</strong> grads&nbsp;often.</p>" }));
    expect(text).toBe("We hire BUP grads often.");
    expect(shortDescription(company({ content: "<p>" + "word ".repeat(80) + "</p>" })).endsWith("...")).toBe(true);
    expect(shortDescription(company({}))).toBe("");
  });
  it("searches name, category and tags, and filters by category", () => {
    const list = [company({ id: "1", name: "Robi", category: "Telecom" }), company({ id: "2", name: "BRAC", category: "Banking", tags: ["ngo"] })];
    expect(filterAffiliations(list, parseAffiliationQuery({ q: "rob" })).map((c) => c.id)).toEqual(["1"]);
    expect(filterAffiliations(list, parseAffiliationQuery({ q: "NGO" })).map((c) => c.id)).toEqual(["2"]);
    expect(filterAffiliations(list, parseAffiliationQuery({ category: "Banking" })).map((c) => c.id)).toEqual(["2"]);
  });
  it("builds links that reset the page", () => {
    const q = parseAffiliationQuery({ q: "a", page: "3" });
    expect(affiliationsHref(q, { category: "telecom" })).toBe("/affiliations?q=a&category=telecom");
    expect(affiliationsHref(q, { page: 2 })).toBe("/affiliations?q=a&page=2");
  });
});

describe("events", () => {
  it("computes status from real dates", () => {
    const fest = getEvent("education-fest");
    expect(getEventStatus(fest, new Date("2026-05-01T00:00:00Z"))).toBe("upcoming");
    expect(getEventStatus(fest, new Date("2026-05-18T05:00:00Z"))).toBe("ongoing");
    expect(getEventStatus(fest, new Date("2026-10-09T00:00:00Z"))).toBe("completed");
  });
  it("gives no status to an event with no data, and never guesses", () => {
    expect(
      getEventStatus({ slug: "x", name: "X", description: "", image: "", href: "/" })
    ).toBeNull();
    const { upcoming, past, other } = groupEvents(new Date("2026-10-09T00:00:00Z"));
    expect(upcoming.map((e) => e.slug)).toEqual(["board-in", "mic"]);
    expect(past.map((e) => e.slug).sort()).toEqual(["career-edge", "education-fest"]);
    expect(other).toEqual([]);
    expect(upcoming.length + past.length + other.length).toBe(EVENTS.length);
  });
  it("features the open event, else the latest finished one", () => {
    expect(getEventStatus(getEvent("board-in"), new Date("2026-11-06T00:00:00Z"))).toBe("registration-open");
    expect(getFeaturedEvent(new Date("2026-11-06T00:00:00Z"))?.event.slug).toBe("board-in");
  });
  it("writes a date range from the dates", () => {
    expect(formatEventDates(getEvent("education-fest"))).toBe("17 to 21 May 2026");
    expect(formatEventDates(getEvent("mic"))).toBeNull();
  });
  it("closes MIC registration right after 11:59 PM on 21 October (Bangladesh time)", () => {
    // 23:59:59 in Dhaka is 17:59:59 UTC
    expect(isMicRegistrationOpen(new Date("2026-10-21T17:59:59Z"))).toBe(true);
    expect(isMicRegistrationOpen(new Date("2026-10-21T18:00:00Z"))).toBe(false);
    const mic = getEvent("mic");
    expect(getEventStatus(mic, new Date("2026-10-09T00:00:00Z"))).toBe("registration-open");
    // 00:20 AM on 22 October in Dhaka
    expect(getEventStatus(mic, new Date("2026-10-21T18:20:00Z"))).toBe("registration-closed");
  });
  it("moves MIC to the past list once registration closed", () => {
    const after = new Date("2026-10-21T18:20:00Z");
    expect(groupEvents(after).past.map((e) => e.slug)).toContain("mic");
    expect(groupEvents(after).upcoming.map((e) => e.slug)).not.toContain("mic");
    expect(getFeaturedEvent(after)?.event.slug).not.toBe("mic");
  });
  it("closes Board-In at 12:20 AM on 13 November (Bangladesh time)", () => {
    const boardIn = getEvent("board-in");
    // 00:20 in Dhaka is 18:20 UTC the day before
    expect(getEventStatus(boardIn, new Date("2026-11-12T18:19:59Z"))).toBe("registration-open");
    expect(getEventStatus(boardIn, new Date("2026-11-12T18:20:00Z"))).toBe("registration-closed");
    expect(getFeaturedEvent(new Date("2026-11-12T18:20:00Z"))?.event.slug).not.toBe("board-in");
  });
  it("knows the last day of the MIC early-bird price", () => {
    expect(getMicEarlyBirdLastDay(new Date("2026-10-09T00:00:00Z"))).toBe("14 October 2026");
    expect(getMicEarlyBirdLastDay(new Date("2026-10-20T00:00:00Z"))).toBeNull();
  });
});

describe("years since founding", () => {
  it("counts whole years from the founding date", () => {
    expect(yearsSince("2016-01-07", new Date("2026-01-06T12:00:00Z"))).toBe(9);
    expect(yearsSince("2016-01-07", new Date("2026-01-08T12:00:00Z"))).toBe(10);
    expect(yearsSince("2016-01-07", new Date("2026-10-09T00:00:00Z"))).toBe(10);
  });
});

describe("upload checks", () => {
  it("reads the file type from its bytes, not its name", () => {
    expect(detectCvKind(Buffer.from("%PDF-1.7 ..."))).toBe("pdf");
    expect(detectCvKind(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0]))).toBe("doc");
    expect(detectCvKind(Buffer.from([0x50, 0x4b, 0x03, 0x04, 0]))).toBe("docx");
    expect(detectCvKind(Buffer.from("MZ not a document"))).toBeNull();
  });
  it("makes a safe storage name whatever the browser sent", () => {
    const name = buildStorageName("../../etc/passwd.pdf", "pdf");
    expect(name).not.toContain("/");
    expect(name).not.toContain("..");
    expect(name.endsWith(".pdf")).toBe(true);
  });
});

describe("rate limit", () => {
  const request = (ip: string) => ({ headers: new Headers({ "x-forwarded-for": ip }) }) as never;
  beforeEach(() => vi.useRealTimers());
  it("allows up to the limit, then blocks, per address", () => {
    const hits = Array.from({ length: 4 }, () => isRateLimited(request("1.1.1.1"), "t1", 3, 60000));
    expect(hits).toEqual([false, false, false, true]);
    expect(isRateLimited(request("2.2.2.2"), "t1", 3, 60000)).toBe(false);
  });
  it("starts again after the window", () => {
    vi.useFakeTimers();
    for (let i = 0; i < 4; i++) isRateLimited(request("3.3.3.3"), "t2", 3, 1000);
    vi.advanceTimersByTime(1500);
    expect(isRateLimited(request("3.3.3.3"), "t2", 3, 1000)).toBe(false);
  });
});

describe("MIC price and phone", () => {
  it("applies coupons and never goes below zero", () => {
    expect(applyCouponToPrice(299, { discount: 10, type: "percentage" })).toBe(269);
    expect(applyCouponToPrice(299, { discount: 100, type: "amount" })).toBe(199);
    expect(applyCouponToPrice(100, { discount: 500, type: "amount" })).toBe(0);
    expect(applyCouponToPrice(299, null)).toBe(299);
  });
  it("accepts Bangladeshi mobile numbers", () => {
    expect(BD_PHONE_REGEX.test("01712345678")).toBe(true);
    expect(BD_PHONE_REGEX.test("+8801712345678")).toBe(true);
    expect(BD_PHONE_REGEX.test("12345")).toBe(false);
  });
});
