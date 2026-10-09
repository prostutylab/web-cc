import { ArrowRight } from "lucide-react";
import JobCard, { type JobCardData } from "@/components/JobCard";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export type LatestJob = JobCardData;

// The three newest jobs that are still open (see activeJobWhere in lib/jobs.ts).
// Hidden when there are none, so the page never shows an empty "Latest jobs"
// heading.
export default function LatestJobs({ jobs }: { jobs: LatestJob[] }) {
  if (jobs.length === 0) return null;
  const now = new Date();

  return (
    <section aria-labelledby="latest-jobs-title" className="py-12 sm:py-16">
      <Container>
        <div className="mb-8 flex flex-col items-center gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Job Portal"
            title="Latest jobs"
            align="left"
            id="latest-jobs-title"
            className="text-center sm:text-left"
          />
          <Button href="/jobs" variant="outline" size="sm">
            View all jobs
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>

        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {jobs.map((job) => (
            <li key={job.id}>
              <JobCard job={job} now={now} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
