"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { AFFILIATION_TIERS } from "@/lib/affiliations";

// Only the three real tiers are stored; anything else becomes a plain partner.
function readTier(formData: FormData): string {
  const value = formData.get("tier");
  return typeof value === "string" && (AFFILIATION_TIERS as readonly string[]).includes(value)
    ? value
    : "partner";
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function parseTags(raw: string): string[] {
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export async function createAffiliation(formData: FormData) {
  const name = formData.get("name") as string;
  const slugRaw = (formData.get("slug") as string) || toSlug(name);
  const slug = toSlug(slugRaw);
  const content = (formData.get("content") as string) ?? "";

  // Place new company at the end
  const maxOrder = await prisma.affiliatedCompany.aggregate({
    _max: { sortOrder: true },
  });
  const sortOrder = (maxOrder._max.sortOrder ?? -1) + 1;

  await prisma.affiliatedCompany.create({
    data: {
      name,
      slug,
      logoUrl: formData.get("logoUrl") as string,
      website: (formData.get("website") as string) || null,
      category: (formData.get("category") as string) || null,
      tier: readTier(formData),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      content: content as any,
      tags: parseTags(formData.get("tags") as string),
      seoTitle: (formData.get("seoTitle") as string) || null,
      seoDescription: (formData.get("seoDescription") as string) || null,
      sortOrder,
    },
  });

  revalidatePath("/admin/affiliations");
  revalidatePath("/affiliations");
  redirect("/admin/affiliations");
}

export async function updateAffiliation(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const slugRaw = (formData.get("slug") as string) || toSlug(name);
  const slug = toSlug(slugRaw);
  const content = (formData.get("content") as string) ?? "";

  await prisma.affiliatedCompany.update({
    where: { id },
    data: {
      name,
      slug,
      logoUrl: formData.get("logoUrl") as string,
      website: (formData.get("website") as string) || null,
      category: (formData.get("category") as string) || null,
      tier: readTier(formData),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      content: content as any,
      tags: parseTags(formData.get("tags") as string),
      seoTitle: (formData.get("seoTitle") as string) || null,
      seoDescription: (formData.get("seoDescription") as string) || null,
    },
  });

  revalidatePath("/admin/affiliations");
  revalidatePath(`/companies/${slug}`);
  revalidatePath("/affiliations");
  redirect("/admin/affiliations");
}

export async function deleteAffiliation(id: string) {
  await prisma.affiliatedCompany.delete({ where: { id } });
  revalidatePath("/admin/affiliations");
  revalidatePath("/affiliations");
}

export async function moveAffiliation(
  id: string,
  direction: "up" | "down"
): Promise<void> {
  const company = await prisma.affiliatedCompany.findUnique({
    where: { id },
    select: { id: true, sortOrder: true },
  });
  if (!company) return;

  const neighbor = await prisma.affiliatedCompany.findFirst({
    where:
      direction === "up"
        ? { sortOrder: { lt: company.sortOrder } }
        : { sortOrder: { gt: company.sortOrder } },
    orderBy: { sortOrder: direction === "up" ? "desc" : "asc" },
    select: { id: true, sortOrder: true },
  });

  if (!neighbor) return;

  await prisma.$transaction([
    prisma.affiliatedCompany.update({
      where: { id },
      data: { sortOrder: neighbor.sortOrder },
    }),
    prisma.affiliatedCompany.update({
      where: { id: neighbor.id },
      data: { sortOrder: company.sortOrder },
    }),
  ]);

  revalidatePath("/admin/affiliations");
  revalidatePath("/affiliations");
}
