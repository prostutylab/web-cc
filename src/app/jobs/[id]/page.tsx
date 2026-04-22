import { formatJobType, formatWorkMode } from "@/utils/jobs";
import Link from "next/link";
import CopyRecruiterEmail from "@/components/CopyRecruiterEmail"; // Adjust path as needed
import prisma from "@/lib/prisma";
import FadeIn from "@/components/FadeIn";

export type JobType = "full_time" | "part_time" | "internship" | "contract";
export type WorkMode = "remote" | "hybrid" | "onsite";

function parseJsonField(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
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

  if (!job) {
    return {
      title: "Job Not Found",
      description: "The job you are looking for does not exist.",
    };
  }

  return {
    title: `${job.company} - ${job.position}`,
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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Job Not Found
          </h1>
          <Link href="/jobs" className="text-primary hover:underline">
            Back to Career Page
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6 max-w-4xl">
        <Link
          href="/jobs"
          className="inline-flex items-center text-primary hover:underline mb-6"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Jobs
        </Link>

        {/* First Card - Job Summary */}
        <FadeIn direction="up">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center">
            <div className="w-32 bg-gray-900 text-white rounded-lg flex items-center justify-center font-bold text-2xl">
              <img src={job.companyImage} alt={job.position} />
            </div>
            <div className="ml-4">
              <h1 className="text-3xl font-bold text-gray-900">
                {job.company}
              </h1>
              <h2 className="text-xl text-primary font-semibold mt-1">
                Designation: {job.position}
              </h2>
            </div>
          </div>

          <div className="mt-6">
            <h1 className="text-xl font-semibold">JOB SUMMARY</h1>
            <p>{job.description}</p>

            <div className="my-4">
              <div className="text-base">
                <span className="font-semibold">Location:</span> {job.location}
              </div>
              {job.vacancy && (
                <div className="text-base">
                  <span className="font-semibold">Vacancy:</span> {job.vacancy}
                </div>
              )}
              {job.salary && (
                <div className="text-base">
                  <span className="font-semibold">Salary:</span> {job.salary}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <span className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                {formatWorkMode(job.workMode)}
              </span>
              <span className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
                {formatJobType(job.type)}
              </span>
            </div>
          </div>
        </div>
        </FadeIn>

        {/* Second Card - Responsibilities, Requirements, Skills */}
        <FadeIn direction="up" delay={0.1}>
        <div className="bg-white rounded-xl shadow-lg p-8">
          {job.responsibilities?.length > 0 && (
            <section className="mb-8">
              <h3 className="text-2xl font-bold text-primary mb-4">
                Key Responsibilities
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                {job.responsibilities.map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {job.requirements?.length > 0 && (
            <section className="mb-6">
              <h3 className="text-2xl font-bold text-primary mb-4">
                Qualifications and Requirements
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                {job.requirements.map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {job.recruiterMail && (
            <div className="mb-6 flex flex-col md:flex-row items-start gap-2">
              <span className="text-gray-700 font-medium">
                Recruiter Email:{" "}
              </span>
              <CopyRecruiterEmail email={job.recruiterMail} />
            </div>
          )}

          {job.skills?.length > 0 && (
            <section>
              <h3 className="text-2xl font-bold text-primary mb-4">
                Skills & Expertise
              </h3>
              <div className="flex flex-wrap gap-3">
                {job.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-primary px-4 py-2 rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200">
            {job.recruitingUrl && (
              <Link
                href={job.recruitingUrl}
                className="w-full md:w-auto bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Apply Now
              </Link>
            )}
          </div>
        </div>
        </FadeIn>
      </div>
    </div>
  );
}
