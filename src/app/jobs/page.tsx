import type { Metadata } from "next";
import { Briefcase, SearchX } from "lucide-react";
import JobCard from "@/components/JobCard";
import JobsSearch, { JobsChipBar } from "@/components/jobs/JobsFilters";
import JobsPagination from "@/components/jobs/JobsPagination";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import EmptyState from "@/components/ui/EmptyState";
import prisma from "@/lib/prisma";
import { getClosedJobIds, getDbFeatures, withDeadlines } from "@/lib/optionalColumns";
import {
  activeJobWhere,
  buildJobsWhere,
  hasActiveFilters,
  JOBS_PER_PAGE,
  locationOptions,
  parseJobsQuery,
} from "@/lib/jobs";

export const revalidate = 300;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const query = parseJobsQuery(await searchParams);
  return {
    title: "Career Opportunities",
    description:
      "Open jobs and internships for BUP students and alumni. Search by role, company or skill, and filter by job type, work mode and location.",
    // Filtered and later pages are for people, not for the search index.
    robots:
      hasActiveFilters(query) || query.page > 1
        ? { index: false, follow: true }
        : undefined,
  };
}

export default async function JobsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = parseJobsQuery(await searchParams);
  const now = new Date();
  const [closedIds, features] = await Promise.all([getClosedJobIds(now), getDbFeatures()]);
  const where = buildJobsWhere(query, closedIds);

  const [total, locationRows] = await Promise.all([
    prisma.job.count({ where }),
    // Location chips come from the open jobs that exist right now
    prisma.job.findMany({
      where: activeJobWhere(closedIds),
      select: { location: true },
    }),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / JOBS_PER_PAGE));
  const page = Math.min(query.page, totalPages);
  const rows = await prisma.job.findMany({
    where,
    orderBy: { Timestamp: "desc" },
    skip: (page - 1) * JOBS_PER_PAGE,
    take: JOBS_PER_PAGE,
    select: {
      id: true,
      company: true,
      position: true,
      location: true,
      type: true,
      workMode: true,
      companyImage: true,
      Timestamp: true,
    },
  });
  const jobs = await withDeadlines(rows);
  const locations = locationOptions(locationRows.map((r) => r.location));
  const filtered = hasActiveFilters(query);
  const current = { ...query, page };

  return (
    <main className="bg-surface-subtle">
      <section className="on-dark bg-gradient-to-br from-secondary via-secondary-light to-primary pb-12 pt-28 text-white sm:pb-16 sm:pt-32">
        <Container className="text-center">
          <p className="mb-3 text-micro font-bold uppercase tracking-[0.2em] text-white/80">
            Job Portal
          </p>
          <h1 className="heading-1">Career Opportunities</h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-[var(--text-on-dark)] sm:text-lg">
            Open jobs and internships for BUP students and alumni.
          </p>
          <JobsSearch query={current} />
        </Container>
      </section>

      <JobsChipBar query={current} locations={locations} />

      <Container className="py-10 sm:py-14">
        <p className="mb-6 text-sm text-muted sm:mb-8" aria-live="polite">
          <span className="font-bold text-heading">{total}</span>{" "}
          {total === 1 ? "job" : "jobs"} found
          {query.q && (
            <>
              {" "}
              for &ldquo;<span className="text-heading">{query.q}</span>&rdquo;
            </>
          )}
        </p>

        {jobs.length > 0 ? (
          <>
          <h2 className="sr-only">Job listings</h2>
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {jobs.map((job) => (
              <li key={job.id}>
                <JobCard job={job} now={now} showDeadline={features.jobDeadline} />
              </li>
            ))}
          </ul>
          </>
        ) : filtered ? (
          <EmptyState
            icon={<SearchX size={24} />}
            title="No jobs match your filters"
            description="Try a different search, or remove a filter."
            action={
              <Button href="/jobs" variant="outline" size="sm">
                Clear all filters
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={<Briefcase size={24} />}
            title="No open jobs right now"
            description="New jobs are added from time to time. Submit your CV to the Talent Hub so recruiters in our network can find you."
            action={
              <Button href="/cv-bank" size="sm">
                Go to the Talent Hub
              </Button>
            }
          />
        )}

        <JobsPagination query={current} totalPages={totalPages} />
      </Container>
    </main>
  );
}
