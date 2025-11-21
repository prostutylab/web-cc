// app/admin/jobs/page.tsx
import prisma from "@/lib/prisma";
import Link from "next/link";
import DeleteJobButton from "../components/DeleteJobButton";

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({
    orderBy: { Timestamp: "desc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Jobs</h1>
        <Link
          href="/admin/jobs/new"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add New Job
        </Link>
      </div>

      <div className="grid gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex gap-4">
              <img
                src={job.companyImage}
                alt={job.company}
                className="w-20 h-20 object-contain rounded"
              />

              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {job.position}
                    </h3>
                    <p className="text-gray-600">{job.company}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/jobs/${job.id}/edit`}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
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

                <div className="mt-3 flex gap-4 text-sm text-gray-500">
                  {job.vacancy && <span>Vacancy: {job.vacancy}</span>}
                  <span>
                    Posted: {new Date(job.Timestamp).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {jobs.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center text-gray-500">
            No jobs found. Add your first job posting!
          </div>
        )}
      </div>
    </div>
  );
}
