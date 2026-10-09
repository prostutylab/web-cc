import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import CompanyLogo from "@/components/ui/CompanyLogo";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { formatJobType, formatWorkMode } from "@/utils/jobs";

export interface LatestJob {
  id: string;
  company: string;
  position: string;
  location: string | null;
  type: string;
  workMode: string | null;
  companyImage: string;
  Timestamp: Date;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function formatAdded(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

// The three newest jobs. Hidden when there are none, so the page never shows
// an empty "Latest jobs" heading. Jobs have no deadline yet (Phase 5), so this
// cannot skip expired ones.
export default function LatestJobs({ jobs }: { jobs: LatestJob[] }) {
  if (jobs.length === 0) return null;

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
          {jobs.map((job) => {
            const isNew = Date.now() - job.Timestamp.getTime() < 7 * DAY_MS;
            return (
              <li key={job.id}>
                <Link href={`/jobs/${job.id}`} className="group block h-full">
                  <Card interactive className="flex h-full flex-col">
                    <div className="flex items-start gap-3">
                      <CompanyLogo src={job.companyImage} name={job.company} />
                      <div className="min-w-0">
                        <h3 className="heading-4 line-clamp-2">
                          {job.position}
                        </h3>
                        <p className="mt-0.5 truncate text-sm text-muted">
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <Badge variant="primary">{formatJobType(job.type)}</Badge>
                      {job.workMode && (
                        <Badge>{formatWorkMode(job.workMode)}</Badge>
                      )}
                      {isNew && <Badge variant="success">New</Badge>}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm text-muted">
                      <span className="flex min-w-0 items-center gap-1.5">
                        <MapPin
                          size={14}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className="truncate">
                          {job.location || "Location not listed"}
                        </span>
                      </span>
                      <span className="shrink-0">
                        Added {formatAdded(job.Timestamp)}
                      </span>
                    </div>
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
