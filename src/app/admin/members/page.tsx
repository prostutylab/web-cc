// app/admin/members/page.tsx
import prisma from "@/lib/prisma";
import Link from "next/link";
import DeleteMemberButton from "../components/DeleteMemberButton";
import MembersFilter from "../components/MemberFilter";
import { Panel, Status } from "@/generated/prisma/client";
import { Prisma } from "@/generated/prisma/client";

interface SearchParams {
  panel?: string;
  status?: string;
  batch?: string;
  search?: string;
}

export default async function MembersPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  // Build filter conditions
  const where: Prisma.MemberWhereInput = {};

  if (params.panel) {
    where.panel = params.panel as Panel;
  }

  if (params.status) {
    where.status = params.status as Status;
  }

  if (params.batch) {
    where.batch = parseInt(params.batch);
  }

  if (params.search) {
    where.name = {
      contains: params.search,
      mode: "insensitive",
    };
  }

  const members = await prisma.member.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  // Get unique batches for filter
  const batches = await prisma.member.findMany({
    select: { batch: true },
    distinct: ["batch"],
    orderBy: { batch: "desc" },
  });

  return (
    <div>
      <div className="a-header">
        <h1 className="a-title">Members</h1>
        <Link
          href="/admin/members/new"
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover"
        >
          Add New Member
        </Link>
      </div>

      <MembersFilter
        batches={batches.map((b) => b.batch)}
        currentFilters={params}
      />

      <div className="a-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                  Image
                </th>
                <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                  Designation
                </th>
                <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                  Panel
                </th>
                <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                  Batch
                </th>
                <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {members.map((member) => (
                <tr key={member.id}>
                  <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap">
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  </td>
                  <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {member.name}
                    </div>
                  </td>
                  <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                    {member.designation || "-"}
                  </td>
                  <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded">
                      {member.panel.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                    {member.batch}
                  </td>
                  <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        member.status === "current"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm font-medium space-x-2">
                    <Link
                      href={`/admin/members/${member.id}`}
                      className="text-primary hover:text-primary-hover"
                    >
                      View
                    </Link>
                    <Link
                      href={`/admin/members/${member.id}/edit`}
                      className="text-green-600 hover:text-green-900"
                    >
                      Edit
                    </Link>
                    <DeleteMemberButton id={member.id} name={member.name} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {members.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No members found.{" "}
            {params.panel || params.status || params.batch || params.search
              ? "Try adjusting your filters."
              : "Add your first member!"}
          </div>
        )}
      </div>
    </div>
  );
}
