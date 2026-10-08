import { NextRequest, NextResponse } from "next/server";
import type { Prisma } from "../../../generated/prisma/client";
import prisma from "@/lib/prisma";
import { getDesignationPriority, getPanelPriority } from "@/lib/members";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "12";
    const batch = searchParams.get("batch") || null;

    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(limit, 10) || 12, 1), 50);

    // Build where clause for alumni only
    const where: Prisma.MemberWhereInput = {
      status: "alumni",
    };

    if (batch) {
      const batchNumber = parseInt(batch, 10);
      if (Number.isNaN(batchNumber)) {
        return NextResponse.json({ message: "Invalid batch." }, { status: 400 });
      }
      where.batch = batchNumber;
    }

    // Fetch distinct batch values across all alumni (for filter UI)
    const batchRows = await prisma.member.findMany({
      where: { status: "alumni" },
      select: { batch: true },
      distinct: ["batch"],
      orderBy: { batch: "desc" },
    });
    const availableBatches = batchRows
      .map((r) => r.batch)
      .filter((b): b is number => b !== null && b !== undefined);

    // Fetch all alumni matching the criteria
    const allAlumni = await prisma.member.findMany({ where });

    // Sort alumni
    const sortedAlumni = allAlumni.sort((a, b) => {
      // Primary sort: Batch (descending)
      if (a.batch !== undefined && b.batch !== undefined) {
        const batchComparison = b.batch - a.batch;
        if (batchComparison !== 0) return batchComparison;
      }

      // Secondary sort: Panel hierarchy
      const panelPriorityA = getPanelPriority(a.panel);
      const panelPriorityB = getPanelPriority(b.panel);
      if (panelPriorityA !== panelPriorityB)
        return panelPriorityA - panelPriorityB;

      // Tertiary sort: Designation hierarchy
      const designationPriorityA = getDesignationPriority(a.designation);
      const designationPriorityB = getDesignationPriority(b.designation);
      if (designationPriorityA !== designationPriorityB)
        return designationPriorityA - designationPriorityB;

      // Fallback: Alphabetical by designation
      const dA = a.designation || "";
      const dB = b.designation || "";
      if (dA !== dB) return dA.localeCompare(dB);

      // Final fallback: Alphabetical by name
      return a.name.localeCompare(b.name);
    });

    const total = sortedAlumni.length;
    const totalPages = Math.ceil(total / pageSize);

    // Paginate
    const paginatedAlumni = sortedAlumni.slice(
      (pageNumber - 1) * pageSize,
      pageNumber * pageSize
    );

    const paginatedAlumniWithExDesignation = paginatedAlumni.map((alumni) => ({
      ...alumni,
      designation: alumni.designation
        ? `EX ${alumni.designation}`
        : alumni.designation,
    }));

    return NextResponse.json({
      members: paginatedAlumniWithExDesignation,
      total,
      page: pageNumber,
      totalPages,
      hasNextPage: pageNumber < totalPages,
      hasPrevPage: pageNumber > 1,
      availableBatches,
    });
  } catch (error) {
    console.error("Error fetching alumni:", error);
    return NextResponse.json(
      { message: "Server error while fetching alumni." },
      { status: 500 }
    );
  }
}
