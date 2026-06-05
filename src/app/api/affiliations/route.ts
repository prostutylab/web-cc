import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const companies = await prisma.affiliatedCompany.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      logoUrl: true,
      category: true,
      tags: true,
      seoDescription: true,
      website: true,
      createdAt: true,
    },
  });

  return NextResponse.json(companies);
}
