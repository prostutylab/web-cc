import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { isBoardInExpressOpen, SWIPE_CARDS, type Swipe } from "@/content/boardInExpress";
import {
  __cardPointIds,
  parseAnswers,
  scoreAnswers,
  suggestClusters,
  zoneFor,
} from "@/lib/boardInExpressScoring";
import {
  countSentences,
  normalizeUrl,
  validateBaggage,
  validateTicket,
} from "@/lib/boardInExpress";
import { buildBoardInExpressEmail, ticketNumber } from "@/lib/boardInExpressEmail";

const all = (dir: Swipe) =>
  Object.fromEntries(SWIPE_CARDS.map((c) => [c.id, dir])) as Record<string, Swipe>;

describe("Board-In Express scoring", () => {
  it("has points for every card and no extra ones", () => {
    expect([...__cardPointIds].sort()).toEqual(SWIPE_CARDS.map((c) => c.id).sort());
  });

  it("uses the max of each card for the cluster maximum", () => {
    const s = scoreAnswers(all("right"));
    expect(s.admin.max).toBe(27);
    expect(s.logistics.max).toBe(17);
    expect(s.academics.max).toBe(17);
    expect(s.creative.max).toBe(26);
  });

  it("scores trap cards by what we want, not by direction", () => {
    const s = scoreAnswers(all("right"));
    // admin right: 0+3+3+3+3-1-2+3-2 = 10
    expect(s.admin.score).toBe(10);
    expect(s.admin.zone).toBe("pass");
  });

  it("puts zones at 75% and 50%", () => {
    expect(zoneFor(75)).toBe("match");
    expect(zoneFor(74)).toBe("maybe");
    expect(zoneFor(50)).toBe("maybe");
    expect(zoneFor(49)).toBe("pass");
  });

  it("never reports a negative percentage", () => {
    const s = scoreAnswers(all("left"));
    for (const v of Object.values(s)) expect(v.percent).toBeGreaterThanOrEqual(0);
  });

  it("suggests all Match clusters, or the best one(s) when none match", () => {
    const right = scoreAnswers(all("right"));
    // logistics all-right = 17/17, creative = 26/26, academics 14/17 = 82%
    expect(suggestClusters(right)).toEqual(["logistics", "academics", "creative"]);
    const none = scoreAnswers({});
    expect(suggestClusters(none)).toEqual(["admin", "logistics", "academics", "creative"]);
  });

  it("accepts only a complete set of left/right answers", () => {
    expect(parseAnswers(all("left"))).not.toBeNull();
    const missing = all("left");
    delete missing.q05;
    expect(parseAnswers(missing)).toBeNull();
    expect(parseAnswers({ ...all("left"), q05: "up" })).toBeNull();
    expect(parseAnswers({ ...all("left"), extra: "left" })).toBeNull();
    expect(parseAnswers(null)).toBeNull();
  });

  it("keeps points out of the browser-side files", () => {
    for (const file of [
      "src/content/boardInExpress.ts",
      "src/app/events/board-in/register/BoardInExpressForm.tsx",
      "src/app/events/board-in/register/SwipeDeck.tsx",
    ]) {
      // Type-only imports are erased from the bundle, so only value imports count.
      expect(readFileSync(file, "utf8")).not.toMatch(
        /import\s+(?!type\b)[^;]*from\s+["'][^"']*boardInExpressScoring["']/
      );
    }
  });
});

describe("Board-In Express deadline", () => {
  it("is open until 12:19:59 AM and closed from 12:20 AM on 13 November (Dhaka)", () => {
    expect(isBoardInExpressOpen(new Date("2026-11-12T18:19:59Z"))).toBe(true);
    expect(isBoardInExpressOpen(new Date("2026-11-12T18:20:00Z"))).toBe(false);
  });
});

describe("Board-In Express input rules", () => {
  const ticket = {
    fullName: "Ahmed Rahman",
    studentId: "262500000001",
    email: "ahmed@gmail.com",
    phone: "01712345678",
    batch: "2026",
    department: "Economics",
  };
  const baggage = {
    portfolioUrl: "",
    skills: ["Canva"],
    otherSkill: "",
    linkedinUrl: "linkedin.com/in/ahmed",
    fact: "I once rode a train for 14 hours. I loved every minute. I still do.",
    password: "EXPRESS",
  };

  it("accepts a valid ticket and baggage", () => {
    expect(validateTicket(ticket)).toEqual({});
    expect(validateBaggage(baggage)).toEqual({});
  });

  it("rejects unknown batch/department and bad phone", () => {
    const e = validateTicket({ ...ticket, batch: "2024", department: "Physics", phone: "123" });
    expect(Object.keys(e).sort()).toEqual(["batch", "department", "phone"]);
  });

  it("requires the exact word EXPRESS and a written Other skill", () => {
    expect(validateBaggage({ ...baggage, password: "express" }).password).toBeTruthy();
    expect(validateBaggage({ ...baggage, skills: ["Other"] }).otherSkill).toBeTruthy();
  });

  it("normalizes links and rejects non-http ones", () => {
    expect(normalizeUrl("github.com/me")).toBe("https://github.com/me");
    expect(normalizeUrl("javascript:alert(1)")).toBeNull();
    expect(normalizeUrl("hello")).toBeNull();
  });

  it("counts sentences", () => {
    expect(countSentences("One. Two! Three?")).toBe(3);
    expect(countSentences("")).toBe(0);
  });
});

describe("Board-In Express email", () => {
  it("has the ticket and cluster, escapes the name and shows no scores", () => {
    const { subject, html, text } = buildBoardInExpressEmail({
      fullName: "<b>Ahmed</b>",
      id: "abcd1234-5678-90ab-cdef-1234567890ab",
      preferredCluster: "Academics, Content, and Public Relations",
    });
    expect(ticketNumber("abcd1234-5678")).toBe("BX-ABCD1234");
    expect(subject).toContain("BX-ABCD1234");
    expect(html).toContain("&lt;b&gt;Ahmed&lt;/b&gt;");
    for (const body of [html, text]) {
      expect(body).toContain("Academics, Content, and Public Relations");
      expect(body.toLowerCase()).not.toMatch(/score|suggest/);
    }
  });
});
