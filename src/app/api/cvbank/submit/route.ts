import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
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

    const entry = await prisma.cvBank.create({
      data: {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        universityId: universityId.trim(),
        department,
        yearOfStudy,
        batch: batch.trim(),
        cgpa: cgpa?.trim() || null,
        skills: Array.isArray(skills) ? skills : [],
        linkedinUrl: linkedinUrl?.trim() || null,
        careerInterests: careerInterests as string[],
        eca: eca?.trim() || null,
        cvUrl,
      },
    });

    return NextResponse.json({ success: true, id: entry.id }, { status: 201 });
  } catch (error) {
    console.error("CV Bank submit error:", error);
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }
}
