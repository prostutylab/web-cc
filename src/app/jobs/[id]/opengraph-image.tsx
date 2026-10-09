import prisma from "@/lib/prisma";
import { renderOg } from "@/lib/ogImage";
import { formatJobType } from "@/utils/jobs";

export const alt = "Job at BUP Career Club";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share image for one job: its title, the company and the job type.
export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await prisma.job
    .findUnique({
      where: { id },
      select: { position: true, company: true, type: true, location: true },
    })
    .catch(() => null);

  if (!job) return renderOg({ eyebrow: "Job Portal", title: "Jobs for BUP students" });
  return renderOg({
    eyebrow: `Job · ${formatJobType(job.type)}`,
    title: job.position,
    subtitle: [job.company, job.location].filter(Boolean).join(" · "),
  });
}
