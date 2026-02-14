import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      department,
      batch,
      universityId,
      whyJoinClub,
      interestedCluster,
      whyInterestedCluster,
      strengthsWeaknesses,
      movieCharacter,
      softwareSkills,
      otherSoftwareSkill,
      facebookUrl,
      linkedinUrl,
      cvUrl,
    } = body;

    // Validation
    if (
      !name ||
      !email ||
      !department ||
      !batch ||
      !universityId ||
      !whyJoinClub ||
      !interestedCluster ||
      !whyInterestedCluster ||
      !strengthsWeaknesses ||
      !movieCharacter ||
      !facebookUrl ||
      !cvUrl
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if email or university ID already exists
    const existing = await prisma.boardInRegistration.findFirst({
      where: {
        OR: [{ email }, { universityId }],
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Registration with this email or university ID already exists" },
        { status: 400 }
      );
    }

    // Combine software skills with other if provided
    let finalSoftwareSkills = softwareSkills || [];
    if (otherSoftwareSkill && otherSoftwareSkill.trim()) {
      finalSoftwareSkills = [...finalSoftwareSkills, otherSoftwareSkill.trim()];
    }

    // Create registration record
    const registration = await prisma.boardInRegistration.create({
      data: {
        name,
        email,
        department,
        batch,
        universityId,
        whyJoinClub,
        interestedCluster,
        whyInterestedCluster,
        strengthsWeaknesses,
        movieCharacter,
        softwareSkills: finalSoftwareSkills,
        otherSoftwareSkill: otherSoftwareSkill || null,
        facebookUrl,
        linkedinUrl: linkedinUrl || null,
        cvUrl,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        registrationId: registration.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Failed to process registration" },
      { status: 500 }
    );
  }
}
