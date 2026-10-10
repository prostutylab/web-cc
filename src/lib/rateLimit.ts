import type { NextRequest } from "next/server";

// Best-effort in-memory rate limiter (fixed window, per IP + bucket name).
// State lives in one server instance, so on serverless hosts each instance
// counts separately. It stops casual abuse, not a distributed attack.
const hits = new Map<string, { count: number; resetAt: number }>();

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

// Returns true when the caller is over the limit and should get a 429.
export function isRateLimited(
  request: NextRequest,
  bucket: string,
  limit: number,
  windowMs: number
): boolean {
  const now = Date.now();
  const key = `${bucket}:${getClientIp(request)}`;
  const entry = hits.get(key);

  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    // Drop expired entries so the map cannot grow without bound.
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
    }
    return false;
  }

  entry.count += 1;
  return entry.count > limit;
}
