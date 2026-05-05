import { formatJobType, formatWorkMode } from "@/utils/jobs";
import Link from "next/link";
import CopyRecruiterEmail from "@/components/CopyRecruiterEmail";
import prisma from "@/lib/prisma";
import FadeIn from "@/components/FadeIn";
import {
  MapPin,
  Briefcase,
  Monitor,
  Users,
  Banknote,
  ArrowLeft,
} from "lucide-react";

export type JobType = "full_time" | "part_time" | "internship" | "contract";
export type WorkMode = "remote" | "hybrid" | "onsite";

function parseJsonField(value: string | null | undefined): string[] {
  if (!value?.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return value
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
}

// Strips any leading bullet character or number prefix that an admin may have
// typed in the textarea (e.g. "- item", "• item", "1. item", "2) item").
// This prevents double-markers when the renderer adds its own bullet on top.
function stripBulletPrefix(text: string): string {
  return text
    .replace(/^[\s]*\d+[.)]\s*/, "")   // "1. " or "2) "
    .replace(/^[\s]*[-•*·◦▸►]\s*/, "") // "- " or "• " or "* " etc.
    .trim();
}

async function getJobById(id: string) {
  const job = await prisma.job.findUnique({ where: { id } });
  if (!job) return null;
  return {
    ...job,
    skills: parseJsonField(job.skills),
    responsibilities: parseJsonField(job.responsibilities),
    requirements: parseJsonField(job.requirements),
  };
}

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) return { title: "Job Not Found" };
  return {
    title: `${job.position} at ${job.company} — BUP Career Club`,
    description: job.description,
  };
};

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--surface-muted)" }}
      >
        <div className="text-center px-4">
          <h1 className="font-heading text-2xl font-bold mb-4 text-heading">
            Job Not Found
          </h1>
          <Link href="/jobs" className="text-sm text-primary hover:underline">
            ← Back to Career Opportunities
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--surface-muted)" }}>
      {/* ── Dark gradient header ── */}
      <div
        className="px-4 pt-8 pb-10"
        style={{
          background:
            "linear-gradient(135deg, var(--secondary) 0%, #0d2d45 100%)",
        }}
      >
        <div className="container-content">
          {/* Back link */}
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors mb-7"
          >
            <ArrowLeft size={14} />
            Back to opportunities
          </Link>

          <FadeIn direction="up">
            {/* On mobile: stacks vertically. On desktop: flex row. */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              {/* Company logo — white rounded box */}
              <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white flex items-center justify-center p-2.5 sm:p-3 shadow-md">
                <img
                  src={job.companyImage}
                  alt={job.company}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Title + meta */}
              <div className="flex-1 min-w-0">
                <p className="text-white/50 text-xs sm:text-sm mb-1">
                  {job.company}
                </p>
                <h1
                  className="font-heading font-bold text-white leading-tight mb-3"
                  style={{ fontSize: "clamp(1.35rem, 3.5vw, 2rem)" }}
                >
                  {job.position}
                </h1>

                {/* Meta chips */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {job.location && (
                    <span className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/80">
                      <MapPin size={10} />
                      {job.location}
                    </span>
                  )}
                  <span className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/80">
                    <Briefcase size={10} />
                    {formatJobType(job.type)}
                  </span>
                  {job.workMode && (
                    <span className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/80">
                      <Monitor size={10} />
                      {formatWorkMode(job.workMode)}
                    </span>
                  )}
                  {job.vacancy && (
                    <span className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/80">
                      <Users size={10} />
                      {job.vacancy}{" "}
                      {job.vacancy === "1" ? "vacancy" : "vacancies"}
                    </span>
                  )}
                  {job.salary && (
                    <span className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/80">
                      <Banknote size={10} />
                      {job.salary}
                    </span>
                  )}
                </div>

                {/* Apply button — visible on mobile INSIDE the header so it's
                    immediately reachable. On desktop it shows at the right end
                    of the flex row (below). */}
                {job.recruitingUrl && (
                  <div className="mt-5 sm:hidden">
                    <Link
                      href={job.recruitingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors duration-200"
                    >
                      Apply Now →
                    </Link>
                  </div>
                )}
              </div>

              {/* Apply button — desktop only (right side of row) */}
              {job.recruitingUrl && (
                <div className="hidden sm:block flex-shrink-0">
                  <Link
                    href={job.recruitingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors duration-200"
                  >
                    Apply Now →
                  </Link>
                </div>
              )}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── Content area ── */}
      <div className="container-content py-8 sm:py-10">
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">

          {/* About the Role */}
          <FadeIn direction="up" delay={0.05}>
            <div
              className="bg-white rounded-2xl p-5 sm:p-7"
              style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
            >
              <h2 className="font-heading font-bold text-base sm:text-lg text-heading mb-3 sm:mb-4">
                About the Role
              </h2>
              <p className="leading-relaxed text-body text-sm sm:text-base">
                {job.description}
              </p>
            </div>
          </FadeIn>

          {/* Responsibilities */}
          {job.responsibilities.length > 0 && (
            <FadeIn direction="up" delay={0.1}>
              <div
                className="bg-white rounded-2xl p-5 sm:p-7"
                style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
              >
                <h2 className="font-heading font-bold text-base sm:text-lg text-heading mb-3 sm:mb-4">
                  Key Responsibilities
                </h2>
                <ul className="space-y-2.5">
                  {job.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5 bg-primary">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed text-body text-sm sm:text-base">
                        {stripBulletPrefix(item)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          )}

          {/* Requirements */}
          {job.requirements.length > 0 && (
            <FadeIn direction="up" delay={0.15}>
              <div
                className="bg-white rounded-2xl p-5 sm:p-7"
                style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
              >
                <h2 className="font-heading font-bold text-base sm:text-lg text-heading mb-3 sm:mb-4">
                  Qualifications &amp; Requirements
                </h2>
                <ul className="space-y-2.5">
                  {job.requirements.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2 bg-primary" />
                      <span className="leading-relaxed text-body text-sm sm:text-base">
                        {stripBulletPrefix(item)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          )}

          {/* Skills */}
          {job.skills.length > 0 && (
            <FadeIn direction="up" delay={0.2}>
              <div
                className="bg-white rounded-2xl p-5 sm:p-7"
                style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
              >
                <h2 className="font-heading font-bold text-base sm:text-lg text-heading mb-3 sm:mb-4">
                  Skills &amp; Expertise
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-blue-50 text-primary border border-blue-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}

          {/* Apply via URL — only if recruitingUrl is present.
              This is a separate card shown below the content. On desktop the
              header already has the button at the top; on mobile the header
              button is also there. This card serves as a final CTA after the
              user has read everything, and is visible on all screen sizes.
              There is NO duplicate — the header button is inline in the header
              and this is the dedicated bottom CTA section. */}
          {job.recruitingUrl && (
            <FadeIn direction="up" delay={0.25}>
              <div
                className="rounded-2xl p-5 sm:p-7"
                style={{
                  background: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
                }}
              >
                <h2 className="font-heading font-bold text-base sm:text-lg text-white mb-1.5">
                  Ready to Apply?
                </h2>
                <p className="text-white/60 text-sm mb-5">
                  Submit your application through the company&apos;s official portal.
                </p>
                <Link
                  href={job.recruitingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
                >
                  Apply Now →
                </Link>
              </div>
            </FadeIn>
          )}

          {/* Contact via email — separate card, always uses the light-bg
              CopyRecruiterEmail component (no dark-background contrast issues) */}
          {job.recruiterMail && (
            <FadeIn direction="up" delay={job.recruitingUrl ? 0.3 : 0.25}>
              <div
                className="bg-white rounded-2xl p-5 sm:p-7"
                style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
              >
                <h2 className="font-heading font-bold text-base sm:text-lg text-heading mb-1.5">
                  Contact the Recruiter
                </h2>
                <p className="text-muted text-sm mb-4">
                  Send your CV directly to the recruiter via email.
                </p>
                <CopyRecruiterEmail email={job.recruiterMail} />
              </div>
            </FadeIn>
          )}

        </div>
      </div>
    </div>
  );
}
