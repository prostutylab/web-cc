import prisma from "@/lib/prisma";
import Link from "next/link";
import { ExternalLink, Pencil, Plus, ChevronUp, ChevronDown } from "lucide-react";
import DeleteAffiliationButton from "./DeleteAffiliationButton";
import { moveAffiliation } from "./actions";

export const dynamic = "force-dynamic";

export default async function AffiliationsAdminPage() {
  const companies = await prisma.affiliatedCompany.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Affiliations</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Manage affiliated company profiles. Use ↑↓ to set display order.
          </p>
        </div>
        <Link
          href="/admin/affiliations/new"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Affiliation
        </Link>
      </div>

      {companies.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 py-16 text-center">
          <p className="text-gray-400 text-sm">No affiliations added yet.</p>
          <Link
            href="/admin/affiliations/new"
            className="mt-4 inline-flex items-center gap-2 text-blue-600 font-medium text-sm hover:underline"
          >
            <Plus className="w-4 h-4" />
            Add your first affiliation
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-24">
                  Order
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Slug
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Tags
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {companies.map((company, index) => {
                const moveUp = moveAffiliation.bind(null, company.id, "up");
                const moveDown = moveAffiliation.bind(null, company.id, "down");
                const isFirst = index === 0;
                const isLast = index === companies.length - 1;

                return (
                  <tr key={company.id} className="hover:bg-gray-50 transition-colors">
                    {/* ── Order controls ── */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-400 w-5 text-right tabular-nums">
                          {index + 1}
                        </span>
                        <div className="flex flex-col">
                          <form action={moveUp}>
                            <button
                              type="submit"
                              disabled={isFirst}
                              title="Move up"
                              className="p-0.5 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                            >
                              <ChevronUp className="w-4 h-4" />
                            </button>
                          </form>
                          <form action={moveDown}>
                            <button
                              type="submit"
                              disabled={isLast}
                              title="Move down"
                              className="p-0.5 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>
                          </form>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={company.logoUrl}
                          alt={company.name}
                          className="w-10 h-10 object-contain rounded-lg border border-gray-200 bg-white p-1"
                        />
                        <span className="font-medium text-gray-900 text-sm">
                          {company.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                        {company.slug}
                      </code>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {company.category || "—"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {company.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                        {company.tags.length > 3 && (
                          <span className="text-[11px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                            +{company.tags.length - 3}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/companies/${company.slug}`}
                          target="_blank"
                          className="text-gray-400 hover:text-gray-700 transition-colors"
                          title="View public page"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/admin/affiliations/${company.id}/edit`}
                          className="text-blue-500 hover:text-blue-700 transition-colors"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <DeleteAffiliationButton id={company.id} name={company.name} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
