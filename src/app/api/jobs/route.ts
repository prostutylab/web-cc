import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { activeJobWhere, parseJsonField } from "@/lib/jobs";
import { getClosedJobIds, withDeadlines } from "@/lib/optionalColumns";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = Math.max(parseInt(searchParams.get("page") || "1", 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(searchParams.get("limit") || "12", 10) || 12, 1), 50);

    // Only jobs that are still open (no deadline, or a deadline in the future)
    const where = activeJobWhere(await getClosedJobIds());
    const [jobs, total] = await Promise.all([
      prisma.job.findMany({
        where,
        orderBy: { Timestamp: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.job.count({ where }),
    ]);

    const parsedJobs = (await withDeadlines(jobs)).map((job) => ({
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
