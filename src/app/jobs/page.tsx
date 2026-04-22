import JobList from "@/components/JobList";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "Career Opportunities",
  description:
    "Explore the latest job openings and career opportunities at BUP Career Club.",
};

function parseJsonField(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function getJobs(page: number = 1, limit: number = 12) {
  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      orderBy: { Timestamp: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.job.count(),
  ]);

  return {
    jobs: jobs.map((job) => ({
      ...job,
      skills: parseJsonField(job.skills),
      responsibilities: parseJsonField(job.responsibilities),
      requirements: parseJsonField(job.requirements),
    })),
    total,
    totalPages: Math.ceil(total / limit),
  };
}

export default async function CareerPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = parseInt(page || "1", 10);
  const { jobs, total, totalPages } = await getJobs(currentPage);

  return (
    <JobList
      total={total}
      jobs={jobs}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}
