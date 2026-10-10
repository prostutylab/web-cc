import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  CalendarClock,
  CalendarPlus,
  Info,
  MapPin,
  Users,
} from "lucide-react";
import CopyRecruiterEmail from "@/components/CopyRecruiterEmail";
import JsonLd from "@/components/JsonLd";
import { jobPostingJsonLd } from "@/lib/jsonLd";
import JobCard from "@/components/JobCard";
import ShareButton from "@/components/jobs/ShareButton";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import CompanyLogo from "@/components/ui/CompanyLogo";
import Container from "@/components/ui/Container";
import prisma from "@/lib/prisma";
import { getClosedJobIds, getDbFeatures, withDeadlines } from "@/lib/optionalColumns";
import {
  activeJobWhere,
  formatDate,
  formatDeadline,
  getJobFlags,
  parseApplyLink,
  parseJsonField,
  pickSimilarJobs,
  STALE_AFTER_DAYS,
} from "@/lib/jobs";
import { formatJobType, formatWorkMode } from "@/utils/jobs";

// Strips any leading bullet character or number prefix that an admin may have
// typed in the textarea (e.g. "- item", "• item", "1. item", "2) item").
// This prevents double-markers when the renderer adds its own bullet on top.
function stripBulletPrefix(text: string): string {
  return text
    .replace(/^[\s]*\d+[.)]\s*/, "")
    .replace(/^[\s]*[-•*·◦▸►]\s*/, "")
    .trim();
}

// One database read per request, shared by the page and its metadata.
const getJobById = cache(async (id: string) => {
  const found = await prisma.job.findUnique({ where: { id } });
  if (!found) return null;
  const [job] = await withDeadlines([found]);
  return {
    ...job,
    skills: parseJsonField(job.skills),
    responsibilities: parseJsonField(job.responsibilities),
    requirements: parseJsonField(job.requirements),
  };
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) return { title: "Job not found", robots: { index: false } };
  const closed = getJobFlags(job).closed;
  return {
    // The site template adds "BUP Career Club | " in front
    title: `${job.position} at ${job.company}`,
    description: job.description.replace(/\s+/g, " ").trim().slice(0, 160),
    // A closed job should drop out of search results
    robots: closed ? { index: false, follow: true } : undefined,
  };
}

function Fact({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  // dt and dd must be direct children of the wrapper (valid definition list),
  // so the icon sits inside the dt.
  return (
    <div>
      <dt className="flex items-center gap-2 text-sm text-muted">
        <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        {label}
      </dt>
      <dd className="mt-0.5 pl-7 font-medium text-heading">{children}</dd>
    </div>
  );
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-surface-muted px-4">
        <div className="text-center">
          <h1 className="heading-2 mb-4">Job not found</h1>
          <p className="mb-6 text-body">
            This job may have been removed, or the link may be wrong.
          </p>
          <Button href="/jobs">Back to Career Opportunities</Button>
        </div>
      </main>
    );
  }

  const now = new Date();
  const [closedIds, features] = await Promise.all([getClosedJobIds(now), getDbFeatures()]);
  const flags = getJobFlags(job, now);
  const apply = parseApplyLink(job.recruitingUrl);

  // Similar jobs: other open jobs, ranked by how much they share with this one
  const candidates = await prisma.job.findMany({
    where: { AND: [activeJobWhere(closedIds), { id: { not: job.id } }] },
    orderBy: { Timestamp: "desc" },
    take: 20,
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
  const similar = pickSimilarJobs(job, await withDeadlines(candidates));

  return (
    <main className="min-h-screen bg-surface-muted">
      {/* Search engines get the job as a vacancy only while it is open */}
      <JsonLd data={flags.closed ? null : jobPostingJsonLd(job)} />
      {/* ── Header ── */}
      <div className="on-dark bg-gradient-to-br from-secondary to-secondary-light pb-12 pt-28 text-white sm:pb-14 sm:pt-32">
        <Container>
          <Link
            href="/jobs"
            className="mb-6 inline-flex min-h-11 items-center gap-1.5 text-sm text-white/85 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to all jobs
          </Link>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <CompanyLogo
              src={job.companyImage}
              name={job.company}
              className="h-16 w-16 rounded-xl p-1 sm:h-20 sm:w-20"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-white/85">{job.company}</p>
              <h1 className="heading-1 mt-1 text-white">{job.position}</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="on-dark">{formatJobType(job.type)}</Badge>
                {job.workMode && (
                  <Badge variant="on-dark">{formatWorkMode(job.workMode)}</Badge>
                )}
                {flags.closed ? (
                  <Badge variant="danger" className="bg-white">
                    Closed
                  </Badge>
                ) : flags.closingSoon ? (
                  <Badge variant="warning" className="bg-white">
                    Closing soon
                  </Badge>
                ) : flags.isNew ? (
                  <Badge variant="success" className="bg-white">
                    New
                  </Badge>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!flags.closed && (apply || job.recruiterMail) && (
              <Button href="#apply" variant="light" size="sm">
                How to apply
              </Button>
            )}
            <ShareButton
              title={`${job.position} at ${job.company}`}
              variant="outline-light"
            />
          </div>
        </Container>
      </div>

      {/* ── Content ── */}
      <Container className="py-8 sm:py-10">
        <div className="mx-auto max-w-3xl space-y-4 sm:space-y-6">
          {flags.closed && job.deadline && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-error/30 bg-error/10 p-4 text-error"
            >
              <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="font-medium">
                This job is closed. The deadline was {formatDeadline(job.deadline)}.
              </p>
            </div>
          )}
          {flags.stale && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4 text-warning"
            >
              <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="font-medium">
                This job has no deadline and was added more than {STALE_AFTER_DAYS}{" "}
                days ago. It may already be closed. Check with the employer
                before you apply.
              </p>
            </div>
          )}

          <Card padding="lg">
            <h2 className="heading-4 mb-4">Job summary</h2>
            <dl className="grid gap-4 sm:grid-cols-2">
              <Fact icon={CalendarPlus} label="Posted">
                {formatDate(job.Timestamp)}
              </Fact>
              {features.jobDeadline && (
                <Fact icon={CalendarClock} label="Apply by">
                  {job.deadline ? formatDeadline(job.deadline) : "No deadline listed"}
                </Fact>
              )}
              {job.location && (
                <Fact icon={MapPin} label="Location">
                  {job.location}
                </Fact>
              )}
              {job.vacancy && (
                <Fact icon={Users} label="Vacancies">
                  {job.vacancy}
                </Fact>
              )}
              {job.salary && (
                <Fact icon={Banknote} label="Salary">
                  {job.salary}
                </Fact>
              )}
            </dl>
          </Card>

          <Card padding="lg">
            <h2 className="heading-4 mb-3">About the role</h2>
            <p className="whitespace-pre-line leading-relaxed text-body">
              {job.description}
            </p>
          </Card>

          {job.responsibilities.length > 0 && (
            <Card padding="lg">
              <h2 className="heading-4 mb-4">Key responsibilities</h2>
              <ol className="space-y-2.5">
                {job.responsibilities.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed text-body">
                      {stripBulletPrefix(item)}
                    </span>
                  </li>
                ))}
              </ol>
            </Card>
          )}

          {job.requirements.length > 0 && (
            <Card padding="lg">
              <h2 className="heading-4 mb-4">Qualifications and requirements</h2>
              <ul className="space-y-2.5">
                {job.requirements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary"
                    />
                    <span className="leading-relaxed text-body">
                      {stripBulletPrefix(item)}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {job.skills.length > 0 && (
            <Card padding="lg">
              <h2 className="heading-4 mb-4">Skills</h2>
              <ul className="flex flex-wrap gap-2">
                {job.skills.map((skill, index) => (
                  <li key={index}>
                    <Badge variant="primary" className="px-3 py-1.5 text-xs normal-case tracking-normal">
                      {skill}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* How to apply. The button text names where the link goes, and the
              wording never claims it is the company's official portal. */}
          <section id="apply" aria-labelledby="apply-title" className="scroll-mt-24">
            {flags.closed ? (
              <Card padding="lg">
                <h2 id="apply-title" className="heading-4">
                  Applications are closed
                </h2>
                <p className="mt-2 text-body">
                  This job is no longer taking applications. See other open jobs
                  below, or browse them all.
                </p>
                <div className="mt-4">
                  <Button href="/jobs" variant="outline" size="sm">
                    Browse open jobs
                  </Button>
                </div>
              </Card>
            ) : apply || job.recruiterMail ? (
              <div className="space-y-4">
                {apply && (
                  <div className="on-dark rounded-2xl bg-gradient-to-br from-primary to-secondary p-5 text-white sm:p-7">
                    <h2 id="apply-title" className="heading-4">
                      Apply for this job
                    </h2>
                    <p className="mb-5 mt-2 text-sm text-[var(--text-on-dark)]">
                      This link takes you to {apply.host}, where you can apply.
                    </p>
                    <Button href={apply.href} variant="light">
                      {apply.label}
                    </Button>
                  </div>
                )}
                {job.recruiterMail && (
                  <Card padding="lg">
                    <h2 id={apply ? undefined : "apply-title"} className="heading-4 mb-1.5">
                      Contact the recruiter
                    </h2>
                    <p className="mb-4 text-sm text-muted">
                      Send your CV directly to the recruiter by email.
                    </p>
                    <CopyRecruiterEmail email={job.recruiterMail} />
                  </Card>
                )}
              </div>
            ) : (
              <Card padding="lg">
                <h2 id="apply-title" className="heading-4">
                  How to apply
                </h2>
                <p className="mt-2 text-body">
                  No application link or email was given for this job. Read the
                  description above, or contact the club for help.
                </p>
              </Card>
            )}
          </section>

          {similar.length > 0 && (
            <section aria-labelledby="similar-title" className="pt-4">
              <h2 id="similar-title" className="heading-3 mb-5">
                Similar jobs
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {similar.map((s) => (
                  <li key={s.id}>
                    <JobCard job={s} now={now} showDeadline={features.jobDeadline} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Container>
    </main>
  );
}
