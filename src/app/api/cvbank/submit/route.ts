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
      availability,
      eca,
      cvUrl,
    } = body;

    // Validate required scalars
    const required: Record<string, unknown> = { fullName, email, phone, universityId, department, yearOfStudy, batch, availability, cvUrl };
    for (const [field, value] of Object.entries(required)) {
      if (!value || String(value).trim() === "") {
        return NextResponse.json({ error: `${field} is required` }, { status: 400 });
      }
    }

    // careerInterests must be a non-empty array
    if (!Array.isArray(careerInterests) || careerInterests.length === 0) {
      return NextResponse.json({ error: "At least one career interest is required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    const existing = await prisma.cvBank.findFirst({ where: { email: email.trim().toLowerCase() } });
    if (existing) {
      return NextResponse.json(
        { error: "A CV has already been submitted with this email address" },
        { status: 409 }
      );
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
        availability,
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
