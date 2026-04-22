import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function parseJsonField(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const job = await prisma.job.findUnique({ where: { id } });

    if (!job) {
      return NextResponse.json({ message: "Job not found." }, { status: 404 });
    }

    return NextResponse.json({
      ...job,
      skills: parseJsonField(job.skills),
      responsibilities: parseJsonField(job.responsibilities),
      requirements: parseJsonField(job.requirements),
    });
  } catch (error) {
    console.error("Error fetching job:", error);
    return NextResponse.json(
      { message: "Server error while fetching job." },
      { status: 500 }
    );
  }
}
