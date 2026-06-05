"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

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
  // Store textarea content as a JSON string value (valid JsonValue)
  const content = (formData.get("content") as string) ?? "";

  await prisma.affiliatedCompany.create({
    data: {
      name,
      slug,
      logoUrl: formData.get("logoUrl") as string,
      website: (formData.get("website") as string) || null,
      category: (formData.get("category") as string) || null,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      content: content as any,
      tags: parseTags(formData.get("tags") as string),
      seoTitle: (formData.get("seoTitle") as string) || null,
      seoDescription: (formData.get("seoDescription") as string) || null,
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
