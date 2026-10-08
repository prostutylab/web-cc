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

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = Math.max(parseInt(searchParams.get("page") || "1", 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(searchParams.get("limit") || "12", 10) || 12, 1), 50);

    const [jobs, total] = await Promise.all([
      prisma.job.findMany({
        orderBy: { Timestamp: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.job.count(),
    ]);

    const parsedJobs = jobs.map((job) => ({
      ...job,
      skills: parseJsonField(job.skills),
      responsibilities: parseJsonField(job.responsibilities),
      requirements: parseJsonField(job.requirements),
    }));

    return NextResponse.json({
      jobs: parsedJobs,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1,
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return NextResponse.json(
      { message: "Server error while fetching jobs." },
      { status: 500 }
    );
  }
}
