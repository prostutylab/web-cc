// app/admin/jobs/page.tsx
import prisma from "@/lib/prisma";
import Link from "next/link";
import DeleteJobButton from "../components/DeleteJobButton";
import { formatDate, getJobFlags } from "@/lib/jobs";
import { getDbFeatures, withDeadlines } from "@/lib/optionalColumns";

export default async function JobsPage() {
  const [rows, features] = await Promise.all([
    prisma.job.findMany({ orderBy: { Timestamp: "desc" } }),
    getDbFeatures(),
  ]);
  const jobs = await withDeadlines(rows);

  return (
    <div>
      <div className="a-header">
        <h1 className="a-title">Jobs</h1>
        <Link
          href="/admin/jobs/new"
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover"
        >
          Add New Job
        </Link>
      </div>

      <div className="grid gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="a-card p-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <img
                src={job.companyImage}
                alt={job.company}
                className="h-16 w-16 shrink-0 rounded-lg border border-border bg-white object-contain p-1 sm:h-20 sm:w-20"
              />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {job.position}
                    </h3>
                    <p className="text-gray-600">{job.company}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/jobs/${job.id}/edit`}
                      className="px-3 py-1 bg-primary text-white rounded hover:bg-primary-hover text-sm"
                    >
                      Edit
                    </Link>
                    <DeleteJobButton id={job.id} position={job.position} />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mt-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {job.type.replace("_", " ")}
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    {job.workMode}
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                    {job.location}
                  </span>
                  {job.salary && (
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                      {job.salary}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-gray-600 line-clamp-2">
                  {job.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                  {job.vacancy && <span>Vacancy: {job.vacancy}</span>}
                  <span>Posted: {formatDate(job.Timestamp)}</span>
                  {features.jobDeadline && (
                    <span>
                      Deadline:{" "}
                      {job.deadline ? formatDate(job.deadline) : "none set"}
                    </span>
                  )}
                  {getJobFlags(job).closed && (
                    <span className="rounded-full bg-red-100 px-3 py-0.5 font-medium text-red-800">
                      Closed (hidden from the public list)
                    </span>
                  )}
                  {getJobFlags(job).stale && (
                    <span className="rounded-full bg-amber-100 px-3 py-0.5 font-medium text-amber-900">
                      No deadline and older than 90 days: please check
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {jobs.length === 0 && (
          <div className="a-card p-12 text-center text-gray-500">
            No jobs found. Add your first job posting!
          </div>
        )}
      </div>
    </div>
  );
}
