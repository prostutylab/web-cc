import prisma from "@/lib/prisma";
import Link from "next/link";
import { ExternalLink, Download } from "lucide-react";

const AVAILABILITY_LABELS: Record<string, string> = {
  immediately: "Immediately",
  "1_month": "Within 1 Month",
  "3_months": "Within 3 Months",
  "6_months": "Within 6 Months",
};

export default async function CvBankAdminPage() {
  const entries = await prisma.cvBank.findMany({
    orderBy: { createdAt: "desc" },
  });

  const total = entries.length;

  // Stats breakdown
  const byDepartment = entries.reduce<Record<string, number>>((acc, e) => {
    acc[e.department] = (acc[e.department] ?? 0) + 1;
    return acc;
  }, {});

  const byYear = entries.reduce<Record<string, number>>((acc, e) => {
    acc[e.yearOfStudy] = (acc[e.yearOfStudy] ?? 0) + 1;
    return acc;
  }, {});

  const topDept = Object.entries(byDepartment).sort((a, b) => b[1] - a[1])[0];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">CV Bank</h1>
        <span className="text-sm text-gray-500">{total} submission{total !== 1 ? "s" : ""}</span>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total CVs" value={total} />
        <StatCard label="Departments" value={Object.keys(byDepartment).length} />
        <StatCard label="Top Department" value={topDept?.[0] ?? "—"} small />
        <StatCard
          label="Immediately Available"
          value={entries.filter((e) => e.availability === "immediately").length}
        />
      </div>

      {/* ── Year breakdown ── */}
      {Object.keys(byYear).length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-8">
          <h2 className="font-semibold text-gray-700 mb-4">Submissions by Year of Study</h2>
          <div className="flex flex-wrap gap-3">
            {Object.entries(byYear)
              .sort((a, b) => b[1] - a[1])
              .map(([year, count]) => (
                <div
                  key={year}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                >
                  {year}: {count}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ── Table ── */}
      {entries.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-16 text-center text-gray-400">
          No CV submissions yet.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Department</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Year</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Batch</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Career Interest</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Availability</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">CV</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Submitted</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-gray-900">{entry.fullName}</td>
                    <td className="px-4 py-3 text-gray-600 max-w-[180px] truncate">{entry.department}</td>
                    <td className="px-4 py-3 text-gray-600">{entry.yearOfStudy}</td>
                    <td className="px-4 py-3 text-gray-600">{entry.batch}</td>
                    <td className="px-4 py-3 text-gray-600 max-w-[200px]">
                      <div className="flex flex-wrap gap-1">
                        {entry.careerInterests.map((ci) => (
                          <span key={ci} className="px-1.5 py-0.5 bg-indigo-50 text-indigo-700 rounded text-xs font-medium">
                            {ci}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          entry.availability === "immediately"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-50 text-blue-600"
                        }`}
                      >
                        {AVAILABILITY_LABELS[entry.availability] ?? entry.availability}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={entry.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-medium"
                      >
                        <Download size={14} />
                        View
                      </a>
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">
                      {new Date(entry.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/cvbank/${entry.id}`}
                        className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-800"
                      >
                        <ExternalLink size={13} />
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  small,
}: {
  label: string;
  value: string | number;
  small?: boolean;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p
        className={`font-bold text-gray-900 ${small ? "text-base leading-tight" : "text-2xl"}`}
      >
        {value}
      </p>
    </div>
  );
}
