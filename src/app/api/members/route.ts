import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import type { Prisma, Status, Panel } from "../../../generated/prisma/client";

import {
  getDesignationPriority,
  getPanelPriority,
  getSubExecutiveDepartment,
  getSubExecutiveRolePriority,
} from "../../../lib/members";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "12";
    const status = searchParams.get("status") || "current";
    const panel = searchParams.get("panel") || "all";
    const batch = searchParams.get("batch") || null;

    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(limit, 10) || 12, 1), 50);

    // Reject values that are not real enum members instead of passing them to Prisma.
    const validStatuses = ["current", "alumni"];
    const validPanels = ["executive", "sub_executive", "executive_member", "general_member", "advisory"];
    if (!validStatuses.includes(status) || (panel !== "all" && !validPanels.includes(panel))) {
      return NextResponse.json({ message: "Invalid filter." }, { status: 400 });
    }

    // Build where clause
    const where: Prisma.MemberWhereInput = {
      status: status as Status, // cast string to enum
    };

    if (panel !== "all") {
      where.panel = panel as Panel;
    } else {
      where.panel = { not: "advisory" }; // Prisma expects { not: Panel }
    }
    if (batch) {
      const batchNumber = parseInt(batch, 10);
      if (Number.isNaN(batchNumber)) {
        return NextResponse.json({ message: "Invalid batch." }, { status: 400 });
      }
      where.batch = batchNumber;
    }

    // Fetch all members matching the criteria
    const allMembers = await prisma.member.findMany({ where });

    // Sort members
    const sortedMembers = allMembers.sort((a, b) => {
      if (panel === "all") {
        // Primary sort: Panel hierarchy
        const panelPriorityA = getPanelPriority(a.panel);
        const panelPriorityB = getPanelPriority(b.panel);
        if (panelPriorityA !== panelPriorityB) {
          return panelPriorityA - panelPriorityB;
        }
      }

      // Sub-executive: sort by department (A→Z) then role level (Head → Deputy → Assistant)
      if (a.panel === "sub_executive" && b.panel === "sub_executive") {
        const deptCmp = getSubExecutiveDepartment(a.designation).localeCompare(
          getSubExecutiveDepartment(b.designation)
        );
        if (deptCmp !== 0) return deptCmp;
        const roleCmp =
          getSubExecutiveRolePriority(a.designation) -
          getSubExecutiveRolePriority(b.designation);
        if (roleCmp !== 0) return roleCmp;
        return a.name.localeCompare(b.name);
      }

      // All other panels: designation hierarchy
      const designationPriorityA = getDesignationPriority(a.designation);
      const designationPriorityB = getDesignationPriority(b.designation);
      if (designationPriorityA !== designationPriorityB) {
        return designationPriorityA - designationPriorityB;
      }

      const dA = a.designation || "";
      const dB = b.designation || "";
      if (dA !== dB) return dA.localeCompare(dB);

      return a.name.localeCompare(b.name);
    });

    const total = sortedMembers.length;
    const totalPages = Math.ceil(total / pageSize);

    // Paginate
    const paginatedMembers = sortedMembers.slice(
      (pageNumber - 1) * pageSize,
      pageNumber * pageSize
    );

    return NextResponse.json({
      members: paginatedMembers,
      total,
      page: pageNumber,
      totalPages,
      hasNextPage: pageNumber < totalPages,
      hasPrevPage: pageNumber > 1,
    });
  } catch (error) {
    console.error("Error fetching members:", error);
    return NextResponse.json(
      { message: "Server error while fetching members." },
      { status: 500 }
    );
  }
}
