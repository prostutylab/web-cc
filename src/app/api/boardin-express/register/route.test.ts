import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { SWIPE_CARDS } from "@/content/boardInExpress";

// Database, storage and email are mocked; nothing real is touched.
const m = vi.hoisted(() => ({
  findFirst: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  upload: vi.fn(),
  remove: vi.fn(),
  send: vi.fn(),
  after: vi.fn(),
}));
vi.mock("@/lib/prisma", () => ({
  default: {
    boardInExpressRegistration: { findFirst: m.findFirst, create: m.create, update: m.update },
  },
}));
vi.mock("@/utils/supabase/admin", () => ({
  createAdminClient: () => ({
    storage: {
      from: () => ({
        upload: m.upload,
        remove: m.remove,
        getPublicUrl: (p: string) => ({ data: { publicUrl: `https://cdn.test/${p}` } }),
      }),
    },
  }),
}));
vi.mock("@/lib/boardInExpressEmail", async (orig) => ({
  ...(await orig<typeof import("@/lib/boardInExpressEmail")>()),
  sendBoardInExpressEmail: m.send,
}));
vi.mock("next/server", async (orig) => ({
  ...(await orig<typeof import("next/server")>()),
  after: m.after,
}));

import { POST } from "./route";

// Run as if registration were still open, whatever today's date is.
vi.useFakeTimers({ toFake: ["Date"] });
vi.setSystemTime(new Date("2026-11-10T12:00:00Z"));
afterAll(() => vi.useRealTimers());

const answers = Object.fromEntries(SWIPE_CARDS.map((c) => [c.id, "right"]));
const valid = {
  fullName: "Ahmed Rahman",
  studentId: "262500000001",
  email: "Ahmed@Gmail.com",
  phone: "01712345678",
  batch: "2026",
  department: "Economics",
  answers,
  preferredCluster: "creative",
  portfolioUrl: "",
  skills: ["Canva"],
  otherSkill: "",
  linkedinUrl: "",
  fact: "I once rode a train for 14 hours. I loved it. I still do.",
  password: "EXPRESS",
};
const pdf = (size = 2000) => {
  const bytes = new Uint8Array(size);
  bytes.set(new TextEncoder().encode("%PDF-1.7"));
  return new File([bytes], "cv.pdf", { type: "application/pdf" });
};

let ip = 0;
function post(data: unknown, cv: File | null = pdf()) {
  const fd = new FormData();
  fd.append("data", JSON.stringify(data));
  if (cv) fd.append("cv", cv);
  return POST(
    new NextRequest("http://localhost/api/boardin-express/register", {
      method: "POST",
      body: fd,
      headers: { "x-forwarded-for": `10.0.0.${++ip}` },
    })
  );
}

beforeEach(() => {
  Object.values(m).forEach((f) => f.mockReset());
  m.findFirst.mockResolvedValue(null);
  m.upload.mockResolvedValue({ data: { path: "boardin-express/x.pdf" }, error: null });
  m.create.mockResolvedValue({ id: "abcd1234-0000" });
  m.remove.mockResolvedValue({});
});

describe("POST /api/boardin-express/register", () => {
  it("saves a valid application, scores it on the server, and returns no score", async () => {
    const res = await post(valid);
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body).toEqual({
      success: true,
      ticket: "BX-ABCD1234",
      fullName: "Ahmed Rahman",
      preferredCluster: "Creative and Graphics, Digital Media, Documentation, and Technical Affairs",
    });
    const saved = m.create.mock.calls[0][0].data;
    expect(saved.email).toBe("ahmed@gmail.com");
    expect(saved.scores.creative).toMatchObject({ score: 26, max: 26, zone: "match" });
    expect(saved.cvUrl).toBe("https://cdn.test/boardin-express/x.pdf");
    expect(m.after).toHaveBeenCalledOnce(); // email queued after the response
  });

  it("rejects a CV over 1 MB before storing anything", async () => {
    const res = await post(valid, pdf(1024 * 1024 + 1));
    expect(res.status).toBe(400);
    expect((await res.json()).fields.cv).toMatch(/1 MB/);
    expect(m.upload).not.toHaveBeenCalled();
  });

  it("rejects a file that is not really a PDF", async () => {
    const fake = new File([new Uint8Array(100)], "cv.pdf", { type: "application/pdf" });
    const res = await post(valid, fake);
    expect(res.status).toBe(400);
    expect(m.upload).not.toHaveBeenCalled();
  });

  it("rejects incomplete swipes and a wrong EXPRESS word", async () => {
    const { q01: _drop, ...partial } = answers;
    void _drop;
    const res = await post({ ...valid, answers: partial, password: "express" });
    expect(res.status).toBe(400);
    const { fields } = await res.json();
    expect(fields.answers).toBeTruthy();
    expect(fields.password).toBeTruthy();
    expect(m.create).not.toHaveBeenCalled();
  });

  it("refuses a second registration with the same email", async () => {
    m.findFirst.mockResolvedValue({ email: "ahmed@gmail.com" });
    const res = await post(valid);
    expect(res.status).toBe(409);
    expect(m.upload).not.toHaveBeenCalled();
  });

  it("removes the stored CV when the save fails on a duplicate", async () => {
    m.create.mockRejectedValue(Object.assign(new Error("dup"), { code: "P2002" }));
    const res = await post(valid);
    expect(res.status).toBe(409);
    expect(m.remove).toHaveBeenCalledWith(["boardin-express/x.pdf"]);
  });
});

describe("Board-In Express register API after the deadline", () => {
  it("refuses registrations from 12:20 AM, 13 November (Dhaka)", async () => {
    vi.setSystemTime(new Date("2026-11-12T18:20:00Z"));
    const res = await POST(
      new NextRequest("http://localhost/api/boardin-express/register", { method: "POST" })
    );
    expect(res.status).toBe(403);
    vi.setSystemTime(new Date("2026-11-10T12:00:00Z"));
  });
});
