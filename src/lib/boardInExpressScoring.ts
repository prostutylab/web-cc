// SERVER ONLY. Points for the Board-In: Express swipe cards. Never import this
// file from a client component: the applicant must not be able to see points
// or scores. The browser only sends which way each card was swiped; the API
// routes score the answers here.

import {
  BOARDIN_EXPRESS_CLUSTERS,
  SWIPE_CARDS,
  type ClusterId,
  type Swipe,
} from "@/content/boardInExpress";

// Point scale: +3 strong fit, +2 good, +1 acceptable/honest, 0 neutral,
// -1 mild red flag, -2 clear red flag. Some cards are traps where the lazy
// answer is on the right, so points follow what we want, not the direction.
const CARD_POINTS: Record<string, { cluster: ClusterId; right: number; left: number }> = {
  q01: { cluster: "admin", right: 0, left: 3 },
  q02: { cluster: "admin", right: 3, left: 1 },
  q03: { cluster: "admin", right: 3, left: 2 },
  q04: { cluster: "admin", right: 3, left: 1 },
  q05: { cluster: "admin", right: 3, left: 1 },
  q06: { cluster: "admin", right: -1, left: 3 },
  q07: { cluster: "admin", right: -2, left: 3 },
  q08: { cluster: "admin", right: 3, left: -1 },
  q09: { cluster: "admin", right: -2, left: 3 },

  q10: { cluster: "logistics", right: 3, left: 0 },
  q11: { cluster: "logistics", right: 3, left: -2 },
  q12: { cluster: "logistics", right: 3, left: -1 },
  q13: { cluster: "logistics", right: 2, left: 0 },
  q14: { cluster: "logistics", right: 3, left: 1 },
  q15: { cluster: "logistics", right: 3, left: -1 },

  q16: { cluster: "academics", right: 0, left: 3 },
  q17: { cluster: "academics", right: 2, left: 2 },
  q18: { cluster: "academics", right: 3, left: 1 },
  q19: { cluster: "academics", right: 3, left: 0 },
  q20: { cluster: "academics", right: 2, left: 0 },
  q21: { cluster: "academics", right: 3, left: 0 },
  q22: { cluster: "academics", right: 1, left: -1 },

  q23: { cluster: "creative", right: 3, left: 1 },
  q24: { cluster: "creative", right: 2, left: 0 },
  q25: { cluster: "creative", right: 2, left: 0 },
  q26: { cluster: "creative", right: 3, left: 1 },
  q27: { cluster: "creative", right: 3, left: 2 },
  q28: { cluster: "creative", right: 3, left: -2 },
  q29: { cluster: "creative", right: 3, left: 0 },
  q30: { cluster: "creative", right: 3, left: 2 },
  q31: { cluster: "creative", right: 2, left: 0 },
  q32: { cluster: "creative", right: 2, left: 0 },
};

export type Zone = "match" | "maybe" | "pass";

export interface ClusterScore {
  score: number;
  max: number;
  percent: number; // 0..100, rounded; a negative score counts as 0%
  zone: Zone;
}

export type ClusterScores = Record<ClusterId, ClusterScore>;

// 75% and above: shortlist. 50% to 74%: review / interview. Below 50%: pass.
export function zoneFor(percent: number): Zone {
  if (percent >= 75) return "match";
  if (percent >= 50) return "maybe";
  return "pass";
}

// Checks the answers object from the browser: every card answered exactly once
// with "left" or "right", and nothing else. Returns null when invalid.
export function parseAnswers(raw: unknown): Record<string, Swipe> | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const input = raw as Record<string, unknown>;
  const keys = Object.keys(input);
  if (keys.length !== SWIPE_CARDS.length) return null;
  const out: Record<string, Swipe> = {};
  for (const card of SWIPE_CARDS) {
    const v = input[card.id];
    if (v !== "left" && v !== "right") return null;
    out[card.id] = v;
  }
  return out;
}

export function scoreAnswers(answers: Record<string, Swipe>): ClusterScores {
  const scores = {} as ClusterScores;
  for (const c of BOARDIN_EXPRESS_CLUSTERS) {
    scores[c.id] = { score: 0, max: 0, percent: 0, zone: "pass" };
  }
  for (const [id, p] of Object.entries(CARD_POINTS)) {
    const s = scores[p.cluster];
    s.max += Math.max(p.right, p.left);
    const swipe = answers[id];
    if (swipe) s.score += swipe === "right" ? p.right : p.left;
  }
  for (const s of Object.values(scores)) {
    s.percent = s.max > 0 ? Math.max(0, Math.round((s.score / s.max) * 100)) : 0;
    s.zone = zoneFor(s.percent);
  }
  return scores;
}

// The clusters we suggest: every cluster in the Match zone; if none reaches
// it, the cluster(s) with the highest percentage (ties are all suggested).
export function suggestClusters(scores: ClusterScores): ClusterId[] {
  const ids = BOARDIN_EXPRESS_CLUSTERS.map((c) => c.id);
  const matches = ids.filter((id) => scores[id].zone === "match");
  if (matches.length > 0) return matches;
  const best = Math.max(...ids.map((id) => scores[id].percent));
  return ids.filter((id) => scores[id].percent === best);
}

// Admin only: the cluster and the points of one card.
export function cardPoints(id: string) {
  return CARD_POINTS[id] ?? null;
}

// Reads the stored `scores` JSON back safely (older or broken rows give null).
export function readScores(value: unknown): ClusterScores | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, Partial<ClusterScore>>;
  const ok = BOARDIN_EXPRESS_CLUSTERS.every(
    (c) => typeof v[c.id]?.score === "number" && typeof v[c.id]?.max === "number"
  );
  return ok ? (v as unknown as ClusterScores) : null;
}

// For tests: every card must have points and every pointed card must exist.
export const __cardPointIds = Object.keys(CARD_POINTS);
