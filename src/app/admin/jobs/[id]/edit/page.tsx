import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import JobForm from "@/app/admin/components/JobForm";
import { updateJob } from "../../actions";

export default async function EditJobPage({
  params,
}: {
  params: { id: string };
}) {
  const job = await prisma.job.findUnique({
    where: { id: params.id },
  });

  if (!job) {
    notFound();
  }

  const updateJobWithId = updateJob.bind(null, params.id);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Edit Job</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <JobForm job={job} action={updateJobWithId} />
      </div>
    </div>
  );
}
