import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import JobForm from "@/app/admin/components/JobForm";
import { getDbFeatures, withDeadlines } from "@/lib/optionalColumns";
import { updateJob } from "../../actions";

export default async function EditJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const found = await prisma.job.findUnique({
    where: { id },
  });

  if (!found) {
    notFound();
  }
  const [[job], features] = await Promise.all([withDeadlines([found]), getDbFeatures()]);

  const updateJobWithId = updateJob.bind(null, id);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Edit Job</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <JobForm job={job} action={updateJobWithId} showDeadline={features.jobDeadline} />
      </div>
    </div>
  );
}
