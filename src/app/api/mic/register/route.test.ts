import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

// The database is never touched: after the deadline the route must stop before
// any query, and the before-deadline case below fails validation first.
const { create } = vi.hoisted(() => ({ create: vi.fn() }));
vi.mock("@/lib/prisma", () => ({
  default: { micRegistration: { create }, coupon: { findUnique: vi.fn() } },
}));

import { POST } from "./route";

const post = (body: unknown) =>
  POST(
    new NextRequest("http://localhost/api/mic/register", {
      method: "POST",
      body: JSON.stringify(body),
    })
  );

afterEach(() => {
  vi.useRealTimers();
  create.mockClear();
});

describe("POST /api/mic/register deadline", () => {
  it("rejects a complete, valid registration after the deadline", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-21T18:20:00Z")); // 00:20 AM, 22 Oct, Dhaka
    const res = await post({
      fullName: "Test Person",
      phone: "01712345678",
      email: "test@example.com",
      institute: "BUP",
      studentId: "1",
      segment: "university",
      transactionId: "ABC123",
    });
    expect(res.status).toBe(403);
    expect((await res.json()).error).toMatch(/closed/i);
    expect(create).not.toHaveBeenCalled();
  });

  it("still accepts requests through to validation before the deadline", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-21T17:59:00Z")); // 11:59 PM, 21 Oct, Dhaka
    const res = await post({});
    expect(res.status).toBe(400); // missing fields, not "closed"
  });
});
