import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getJobFlags, parseJsonField } from "@/lib/jobs";
import { withDeadlines } from "@/lib/optionalColumns";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const found = await prisma.job.findUnique({ where: { id } });

    if (!found) {
      return NextResponse.json({ message: "Job not found." }, { status: 404 });
    }
    const [job] = await withDeadlines([found]);

    // A closed job can still be fetched by its id; `closed` tells the caller.
    return NextResponse.json({
      ...job,
      closed: getJobFlags(job).closed,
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
