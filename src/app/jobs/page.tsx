// app/career/page.tsx
import JobList from "@/components/JobList";

export const metadata = {
  title: "Career Opportunities",
  description:
    "Explore the latest job openings and career opportunities at BUP Career Club.",
};

async function getJobs(page: number = 1, limit: number = 12) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/jobs?page=${page}&limit=${limit}`,
      {
        next: { revalidate: 0 }, // disables caching
      }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch jobs: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error in getJobs:", error);
    throw error; // rethrow so the calling function knows
  }
}

export default async function CareerPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = parseInt(page || "1", 10);
  const { jobs, totalPages } = await getJobs(currentPage);

  return (
    <JobList
      total={jobs.total}
      jobs={jobs}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}
