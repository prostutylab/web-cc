import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

// The routes are called directly with fake requests. The database and file
// storage are replaced by mocks, so these tests check the INPUT RULES (what is
// accepted and what is refused) and never touch real data.
const create = vi.fn(async (args: { data: Record<string, unknown> }) => ({ id: "new-id", ...args.data }));
const couponFind = vi.fn(async () => null as null | { discount: number; type: string });
const upload = vi.fn(async (path: string) => ({ data: { path }, error: null }));

vi.mock("@/lib/prisma", () => ({
  default: {
    cvBank: { create },
    registration: { create },
    coupon: { findUnique: couponFind },
    member: { findMany: vi.fn(async () => []) },
  },
}));
vi.mock("@/utils/supabase/admin", () => ({
  createAdminClient: () => ({
    storage: {
      from: () => ({
        upload,
        getPublicUrl: (p: string) => ({ data: { publicUrl: `https://proj.supabase.co/storage/v1/object/public/cv/${p}` } }),
      }),
    },
  }),
}));

process.env.NEXT_PUBLIC_SUPABASE_URL = "https://proj.supabase.co";
process.env.NEXT_PUBLIC_SUPABASE_BUCKET = "cv";

let ipCounter = 0;
const nextIp = () => `10.0.0.${++ipCounter}`; // a fresh address per test, so rate limits never overlap

const post = (url: string, body: BodyInit, headers: Record<string, string> = {}) =>
  new NextRequest(`http://localhost${url}`, { method: "POST", body, headers: { "x-forwarded-for": nextIp(), ...headers } });
const json = (url: string, data: unknown) =>
  post(url, JSON.stringify(data), { "content-type": "application/json" });

const pdfBytes = () => new Uint8Array([...Buffer.from("%PDF-1.4\n"), ...Buffer.alloc(100, 1)]);
const form = (file: Uint8Array | null, name = "cv.pdf") => {
  const fd = new FormData();
  if (file) fd.append("file", new File([file as BlobPart], name, { type: "application/pdf" }));
  fd.append("fileName", "../../evil.pdf");
  return fd;
};

beforeEach(() => vi.clearAllMocks());

describe("POST /api/cvbank/upload", async () => {
  const { POST } = await import("@/app/api/cvbank/upload/route");

  it("refuses a request with no file", async () => {
    expect((await POST(post("/api/cvbank/upload", form(null)))).status).toBe(400);
  });
  it("refuses a file that is not really a PDF, even if it says it is", async () => {
    const res = await POST(post("/api/cvbank/upload", form(new TextEncoder().encode("just text"))));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toMatch(/PDF/);
  });
  it("refuses a file over 3MB", async () => {
    const big = new Uint8Array(3 * 1024 * 1024 + 1);
    big.set(Buffer.from("%PDF-"));
    const res = await POST(post("/api/cvbank/upload", form(big)));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toMatch(/3MB/);
  });
  it("accepts a PDF and chooses the storage name itself", async () => {
    const res = await POST(post("/api/cvbank/upload", form(pdfBytes())));
    expect(res.status).toBe(200);
    const stored = upload.mock.calls[0][0] as string;
    expect(stored.startsWith("cvbank/")).toBe(true);
    expect(stored).not.toContain("..");
    expect(stored.split("/")).toHaveLength(2);
  });
  it("stops one address after 5 uploads in 10 minutes", async () => {
    const headers = { "x-forwarded-for": "9.9.9.9" };
    const codes: number[] = [];
    for (let i = 0; i < 6; i++) {
      codes.push((await POST(new NextRequest("http://localhost/api/cvbank/upload", { method: "POST", body: form(null), headers }))).status);
    }
    expect(codes).toEqual([400, 400, 400, 400, 400, 429]);
  });
});

describe("POST /api/cvbank/submit (Talent Hub form)", async () => {
  const { POST } = await import("@/app/api/cvbank/submit/route");
  const valid = () => ({
    fullName: "  Rahim Uddin ", email: " Rahim@Example.COM ", phone: "01712345678", universityId: "2020123456",
    department: "Department of Law", yearOfStudy: "4th Year", batch: "2023", cgpa: "3.5", skills: ["Excel"],
    linkedinUrl: "https://linkedin.com/in/rahim", careerInterests: ["Law & Compliance"], eca: "Debate club",
    cvUrl: "https://proj.supabase.co/storage/v1/object/public/cv/cvbank/123_cv.pdf",
  });

  it("accepts a good submission and tidies the values", async () => {
    const res = await POST(json("/api/cvbank/submit", valid()));
    expect(res.status).toBe(201);
    const saved = create.mock.calls[0][0].data;
    expect(saved.email).toBe("rahim@example.com");
    expect(saved.fullName).toBe("Rahim Uddin");
  });
  it.each([
    ["a missing required field", { ...valid(), fullName: "" }],
    ["a bad email", { ...valid(), email: "not-an-email" }],
    ["a short phone number", { ...valid(), phone: "123" }],
    ["a short university ID", { ...valid(), universityId: "123" }],
    ["a batch that does not exist", { ...valid(), batch: "1999" }],
    ["no career interest", { ...valid(), careerInterests: [] }],
    ["a LinkedIn link that is not a web address", { ...valid(), linkedinUrl: "javascript:alert(1)" }],
    ["a CV link that is not in our storage", { ...valid(), cvUrl: "https://evil.example.com/cv.pdf" }],
    ["text far too long", { ...valid(), fullName: "x".repeat(500) }],
  ])("refuses %s", async (_name, body) => {
    const res = await POST(json("/api/cvbank/submit", body));
    expect(res.status).toBe(400);
    expect(create).not.toHaveBeenCalled();
  });
});

describe("POST /api/register (event registration)", async () => {
  const { POST } = await import("@/app/api/register/route");
  const base = {
    fullName: "A", email: "a@b.com", phone: "017", institution: "BUP", departmenet: "Law",
    segment: "data", paymentMethod: "Bkash", transactionId: "TX1", paymentNumber: "017",
  };

  it("ignores the price the browser sends and uses the server price", async () => {
    const res = await POST(json("/api/register", { ...base, amount: 1 }));
    expect(res.status).toBe(201);
    expect(create.mock.calls[0][0].data.amount).toBe(399);
  });
  it("refuses a coupon that does not exist", async () => {
    couponFind.mockResolvedValueOnce(null);
    const res = await POST(json("/api/register", { ...base, coupon: "FAKE" }));
    expect(res.status).toBe(400);
    expect(create).not.toHaveBeenCalled();
  });
  it("applies a real coupon on the server", async () => {
    couponFind.mockResolvedValueOnce({ discount: 100, type: "amount" });
    await POST(json("/api/register", { ...base, coupon: "save100" }));
    expect(create.mock.calls[0][0].data.amount).toBe(299);
  });
  it("refuses missing fields and a Bkash payment with no transaction ID", async () => {
    expect((await POST(json("/api/register", { fullName: "A" }))).status).toBe(400);
    expect((await POST(json("/api/register", { ...base, transactionId: "" }))).status).toBe(400);
  });
});

describe("POST /api/validate-coupon", async () => {
  const { POST } = await import("@/app/api/validate-coupon/route");
  it("refuses an empty or oversized code", async () => {
    expect((await POST(json("/api/validate-coupon", { code: " " }))).status).toBe(400);
    expect((await POST(json("/api/validate-coupon", { code: "x".repeat(100) }))).status).toBe(400);
  });
  it("answers 404 for an unknown code and stops guessing after 10 tries a minute", async () => {
    const headers = { "x-forwarded-for": "8.8.8.8", "content-type": "application/json" };
    const codes: number[] = [];
    for (let i = 0; i < 11; i++) {
      codes.push((await POST(new NextRequest("http://localhost/api/validate-coupon", { method: "POST", body: JSON.stringify({ code: "nope" }), headers }))).status);
    }
    expect(codes.slice(0, 10).every((c) => c === 404)).toBe(true);
    expect(codes[10]).toBe(429);
  });
});

describe("GET /api/members", async () => {
  const { GET } = await import("@/app/api/members/route");
  const get = (qs: string) => GET(new NextRequest(`http://localhost/api/members?${qs}`));
  it("refuses a status, panel or batch that is not real", async () => {
    expect((await get("status=foo")).status).toBe(400);
    expect((await get("panel=bogus")).status).toBe(400);
    expect((await get("batch=abc")).status).toBe(400);
  });
  it("accepts real filters", async () => {
    expect((await get("status=current&panel=executive")).status).toBe(200);
  });
});
