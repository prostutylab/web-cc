import { NextRequest, NextResponse } from "next/server";
import { getAlumni, getCurrentMembers, PANELS, paginate } from "@/lib/members";

// Paginated member list. Uses the same queries and sorting as the /members page.
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = Math.max(parseInt(searchParams.get("page") || "1", 10) || 1, 1);
    const pageSize = Math.min(
      Math.max(parseInt(searchParams.get("limit") || "12", 10) || 12, 1),
      50
    );
    const status = searchParams.get("status") || "current";
    const panel = searchParams.get("panel") || "all";
    const batchParam = searchParams.get("batch");

    // Reject values that are not real enum members instead of passing them to Prisma.
    if (
      !["current", "alumni"].includes(status) ||
      (panel !== "all" && !(PANELS as readonly string[]).includes(panel))
    ) {
      return NextResponse.json({ message: "Invalid filter." }, { status: 400 });
    }
    let batch: number | undefined;
    if (batchParam) {
      batch = parseInt(batchParam, 10);
      if (Number.isNaN(batch)) {
        return NextResponse.json({ message: "Invalid batch." }, { status: 400 });
      }
    }

    const all =
      status === "alumni"
        ? await getAlumni(batch)
        : (await getCurrentMembers(panel)).filter(
            (m) => batch === undefined || m.batch === batch
          );
    const result = paginate(all, page, pageSize);

    return NextResponse.json({
      members: result.items,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
      hasNextPage: result.page < result.totalPages,
      hasPrevPage: result.page > 1,
    });
  } catch (error) {
    console.error("Error fetching members:", error);
    return NextResponse.json(
      { message: "Server error while fetching members." },
      { status: 500 }
    );
  }
}
