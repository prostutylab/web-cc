import type { MetadataRoute } from "next";
import { EVENTS } from "@/lib/events";
import { activeJobWhere } from "@/lib/jobs";
import prisma from "@/lib/prisma";
import { getClosedJobIds } from "@/lib/optionalColumns";
import { absoluteUrl } from "@/lib/seo";

// Rebuilt every hour, so a new job or company shows up without a deploy.
export const revalidate = 3600;

// Pages that are always listed. Registration forms, the admin area, the login
// page and the success page are left out on purpose.
const STATIC_PAGES: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/jobs", priority: 0.9, changeFrequency: "daily" },
  { path: "/events", priority: 0.8, changeFrequency: "weekly" },
  { path: "/cv-bank", priority: 0.8, changeFrequency: "monthly" },
  { path: "/affiliations", priority: 0.7, changeFrequency: "weekly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/members", priority: 0.6, changeFrequency: "monthly" },
  { path: "/alumni", priority: 0.5, changeFrequency: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  for (const event of EVENTS) {
    entries.push({
      url: absoluteUrl(event.href),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Jobs and companies come from the database. If it cannot be reached, the
  // sitemap still lists the pages above instead of failing.
  try {
    const [jobs, companies] = await Promise.all([
      // Only open jobs: a closed job should not be offered to search engines
      prisma.job.findMany({
        where: activeJobWhere(await getClosedJobIds()),
        select: { id: true, Timestamp: true },
        orderBy: { Timestamp: "desc" },
      }),
      prisma.affiliatedCompany.findMany({
        select: { slug: true, updatedAt: true },
      }),
    ]);
    for (const job of jobs) {
      entries.push({
        url: absoluteUrl(`/jobs/${job.id}`),
        lastModified: job.Timestamp,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
    for (const company of companies) {
      entries.push({
        url: absoluteUrl(`/companies/${company.slug}`),
        lastModified: company.updatedAt,
        changeFrequency: "monthly",
        priority: 0.5,
      });
    }
  } catch (error) {
    console.error("Sitemap: could not read jobs and companies:", error);
  }

  return entries;
}
