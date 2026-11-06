import { NextRequest, NextResponse } from "next/server";
import { BOARDIN_EXPRESS_CLUSTERS } from "@/content/boardInExpress";
import {
  parseAnswers,
  scoreAnswers,
  suggestClusters,
} from "@/lib/boardInExpressScoring";
import { isRateLimited } from "@/lib/rateLimit";

// Turns the swipes into the suggested cluster(s). Only names go back to the
// browser, never points or scores.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "bx-suggest", 30, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many tries. Please wait a few minutes." },
      { status: 429 }
    );
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const answers = parseAnswers((body as { answers?: unknown } | null)?.answers);
  if (!answers) {
    return NextResponse.json(
      { error: "Please answer every card." },
      { status: 400 }
    );
  }
  const ids = suggestClusters(scoreAnswers(answers));
  return NextResponse.json({
    suggested: BOARDIN_EXPRESS_CLUSTERS.filter((c) => ids.includes(c.id)).map(
      (c) => ({ id: c.id, name: c.name })
    ),
  });
}
