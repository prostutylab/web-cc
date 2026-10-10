import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const member = await prisma.member.findUnique({
    where: { id },
  });

  if (!member) {
    notFound();
  }

  return (
    <div>
      <div className="a-header">
        <h1 className="a-title">Member Details</h1>
        <Link
          href={`/admin/members/${member.id}/edit`}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover"
        >
          Edit Member
        </Link>
      </div>

      <div className="a-card p-8">
        <div className="flex gap-8">
          <img
            src={member.imageUrl}
            alt={member.name}
            className="w-48 h-48 rounded-lg object-cover"
          />

          <div className="flex-1 space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Name</label>
              <p className="text-lg font-semibold">{member.name}</p>
            </div>

            {member.designation && (
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Designation
                </label>
                <p className="text-lg">{member.designation}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Panel
                </label>
                <p className="text-lg capitalize">
                  {member.panel.replace("_", " ")}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">
                  Batch
                </label>
                <p className="text-lg">{member.batch}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">
                  Status
                </label>
                <p className="text-lg capitalize">{member.status}</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              {member.facebookUrl && (
                <Link
                  href={member.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-hover"
                >
                  Facebook
                </Link>
              )}
              {member.linkedinUrl && (
                <Link
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-hover"
                >
                  LinkedIn
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
