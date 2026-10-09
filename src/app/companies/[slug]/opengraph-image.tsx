import prisma from "@/lib/prisma";
import { renderOg } from "@/lib/ogImage";

export const alt = "BUP Career Club partner";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share image for one partner company: its name and category.
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = await prisma.affiliatedCompany
    .findUnique({ where: { slug }, select: { name: true, category: true } })
    .catch(() => null);

  if (!company) return renderOg({ eyebrow: "Partner", title: "BUP Career Club partners" });
  return renderOg({
    eyebrow: company.category ? `Partner · ${company.category}` : "Partner",
    title: company.name,
    subtitle: "A partner of BUP Career Club",
  });
}
