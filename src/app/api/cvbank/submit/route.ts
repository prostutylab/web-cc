import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { isRateLimited } from "@/lib/rateLimit";

// The CV link must point at a file in our own bucket, not any URL.
function isOwnCvUrl(value: string): boolean {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const bucket = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || "cv";
  if (!base) return false;
  return value.startsWith(`${base}/storage/v1/object/public/${bucket}/cvbank/`);
}

function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    if (isRateLimited(request, "cvbank-submit", 5, 10 * 60 * 1000)) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      universityId,
      department,
      yearOfStudy,
      batch,
      cgpa,
      skills,
      linkedinUrl,
      careerInterests,
      eca,
      cvUrl,
    } = body;

    // Validate required scalars
    const required: Record<string, unknown> = { fullName, email, phone, universityId, department, yearOfStudy, batch, cvUrl };
    for (const [field, value] of Object.entries(required)) {
      if (!value || String(value).trim() === "") {
        return NextResponse.json({ error: `${field} is required` }, { status: 400 });
      }
    }

    // careerInterests must be a non-empty array
    if (!Array.isArray(careerInterests) || careerInterests.length === 0) {
      return NextResponse.json({ error: "At least one career interest is required" }, { status: 400 });
    }

    const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(String(email).trim())) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    if (String(phone).trim().length < 9) {
      return NextResponse.json({ error: "Phone number must be at least 9 characters" }, { status: 400 });
    }

    if (String(universityId).trim().length < 9) {
      return NextResponse.json({ error: "University ID must be at least 9 characters" }, { status: 400 });
    }

    const validBatches = ["2026", "2025", "2024", "2023", "2022", "2021", "2020"];
    if (!validBatches.includes(String(batch).trim())) {
      return NextResponse.json({ error: "Invalid batch / session" }, { status: 400 });
    }

    // Every value must be a string and stay within a sane length.
    const maxLengths: Record<string, number> = {
      fullName: 120, email: 160, phone: 30, universityId: 40,
      department: 120, yearOfStudy: 60, batch: 10, cvUrl: 500,
    };
    for (const [field, max] of Object.entries(maxLengths)) {
      const value = required[field];
      if (typeof value !== "string" || value.length > max) {
        return NextResponse.json({ error: `${field} is invalid` }, { status: 400 });
      }
    }
    if (typeof cgpa === "string" && cgpa.length > 10) {
      return NextResponse.json({ error: "cgpa is invalid" }, { status: 400 });
    }
    if (typeof eca === "string" && eca.length > 1500) {
      return NextResponse.json({ error: "eca is too long" }, { status: 400 });
    }
    const cleanInterests = (careerInterests as unknown[]).filter(
      (i): i is string => typeof i === "string" && i.length > 0 && i.length <= 80
    );
    if (cleanInterests.length === 0 || cleanInterests.length > 20) {
      return NextResponse.json({ error: "Invalid career interests" }, { status: 400 });
    }
    const cleanSkills = (Array.isArray(skills) ? skills : [])
      .filter((s): s is string => typeof s === "string")
      .map((s) => s.slice(0, 500))
      .slice(0, 20);

    const trimmedLinkedin = typeof linkedinUrl === "string" ? linkedinUrl.trim() : "";
    if (trimmedLinkedin && (trimmedLinkedin.length > 300 || !isHttpUrl(trimmedLinkedin))) {
      return NextResponse.json({ error: "Invalid LinkedIn URL" }, { status: 400 });
    }

    if (!isOwnCvUrl(cvUrl.trim())) {
      return NextResponse.json({ error: "Invalid CV file" }, { status: 400 });
    }

    const entry = await prisma.cvBank.create({
      data: {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        universityId: universityId.trim(),
        department: department.trim(),
        yearOfStudy: yearOfStudy.trim(),
        batch: batch.trim(),
        cgpa: typeof cgpa === "string" ? cgpa.trim() || null : null,
        skills: cleanSkills,
        linkedinUrl: trimmedLinkedin || null,
        careerInterests: cleanInterests,
        eca: typeof eca === "string" ? eca.trim() || null : null,
        cvUrl: cvUrl.trim(),
      },
    });

    return NextResponse.json({ success: true, id: entry.id }, { status: 201 });
  } catch (error) {
    console.error("CV Bank submit error:", error);
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }
}
