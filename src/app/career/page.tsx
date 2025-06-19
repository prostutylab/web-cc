// app/career/page.tsx
import JobList from "@/components/JobList";

async function getJobs(page: number = 1, limit: number = 12) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/api/jobs?page=${page}&limit=${limit}`,
    {
      next: { revalidate: 0 }, // disables caching
    }
  );

  if (!res.ok) throw new Error("Failed to fetch jobs");

  const data = await res.json();
  return data;
}

export default async function CareerPage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const currentPage = parseInt(searchParams.page || "1", 10);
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
