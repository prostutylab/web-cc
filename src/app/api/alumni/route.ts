import { NextRequest, NextResponse } from "next/server";
import { getAlumni, getAlumniBatches, paginate } from "@/lib/members";

// Paginated alumni list. Uses the same queries and sorting as the /alumni page.
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = Math.max(parseInt(searchParams.get("page") || "1", 10) || 1, 1);
    const pageSize = Math.min(
      Math.max(parseInt(searchParams.get("limit") || "12", 10) || 12, 1),
      50
    );
    const batchParam = searchParams.get("batch");
    let batch: number | undefined;
    if (batchParam) {
      batch = parseInt(batchParam, 10);
      if (Number.isNaN(batch)) {
        return NextResponse.json({ message: "Invalid batch." }, { status: 400 });
      }
    }

    const [alumni, availableBatches] = await Promise.all([
      getAlumni(batch),
      getAlumniBatches(),
    ]);
    const result = paginate(alumni, page, pageSize);

    return NextResponse.json({
      members: result.items,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
      hasNextPage: result.page < result.totalPages,
      hasPrevPage: result.page > 1,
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
