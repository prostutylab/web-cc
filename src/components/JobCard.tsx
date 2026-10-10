import Link from "next/link";
import { CalendarClock, MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { formatDate, getJobFlags } from "@/lib/jobs";
import { formatJobType, formatWorkMode } from "@/utils/jobs";

export interface JobCardData {
  id: string;
  company: string;
  position: string;
  location: string | null;
  type: string;
  workMode: string | null;
  companyImage: string;
  Timestamp: Date;
  deadline: Date | null;
}

// One job in a list. The badges (New, Closing soon, Closed) come from the real
// posting date and deadline, never from typed-in text. Every card has the same
// parts in the same places so cards in a grid line up.
export default function JobCard({
  job,
  now = new Date(),
  showDeadline = true,
}: {
  job: JobCardData;
  now?: Date;
  // False when the site has no deadline data, so "No deadline listed" is not
  // shown on every card
  showDeadline?: boolean;
}) {
  const flags = getJobFlags(job, now);

  return (
    <Link href={`/jobs/${job.id}`} className="group block h-full">
      <Card interactive className="flex h-full flex-col">
        <div className="flex items-start gap-3">
          <CompanyLogo src={job.companyImage} name={job.company} />
          <div className="min-w-0">
            <h3 className="heading-4 line-clamp-2">{job.position}</h3>
            <p className="mt-0.5 truncate text-sm text-muted">{job.company}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="primary">{formatJobType(job.type)}</Badge>
          {job.workMode && <Badge>{formatWorkMode(job.workMode)}</Badge>}
          {flags.closed ? (
            <Badge variant="danger">Closed</Badge>
          ) : flags.closingSoon ? (
            <Badge variant="warning">Closing soon</Badge>
          ) : flags.isNew ? (
            <Badge variant="success">New</Badge>
          ) : null}
        </div>

        <div className="mt-auto space-y-1.5 pt-4 text-sm text-muted">
          <p className="flex items-center gap-1.5">
            <MapPin size={14} aria-hidden="true" className="shrink-0" />
            <span className="truncate">{job.location || "Location not listed"}</span>
          </p>
          {showDeadline && (
            <p className="flex items-center gap-1.5">
              <CalendarClock size={14} aria-hidden="true" className="shrink-0" />
              <span className="truncate">
                {job.deadline
                  ? `${flags.closed ? "Closed on" : "Apply by"} ${formatDate(job.deadline)}`
                  : "No deadline listed"}
              </span>
            </p>
          )}
          <p className="text-xs text-subtle">Added {formatDate(job.Timestamp)}</p>
        </div>
      </Card>
    </Link>
  );
}
