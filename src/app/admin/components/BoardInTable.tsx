"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { BoardInRegistration } from "@/generated/prisma/client";

export default function BoardInTable({
  registrations,
}: {
  registrations: BoardInRegistration[];
}) {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter registrations based on search term
  const filteredRegistrations = registrations.filter((reg) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      reg.name.toLowerCase().includes(searchLower) ||
      reg.email.toLowerCase().includes(searchLower) ||
      reg.universityId.toLowerCase().includes(searchLower) ||
      reg.department.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div>
      {/* Search Control */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name, email, university ID, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {/* Results count */}
      <div className="mb-4 text-sm text-gray-600">
        Showing {filteredRegistrations.length} of {registrations.length}{" "}
        registrations
      </div>

      {/* Table */}
      <div className="a-card overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                NO.
              </th>
              <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                Name
              </th>
              <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                Email
              </th>
              <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                Department
              </th>
              <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                Batch
              </th>
              <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                University ID
              </th>
              <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                CV
              </th>
              <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                Registration Date
              </th>
              <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredRegistrations.map((reg, idx) => (
              <tr key={reg.id} className="hover:bg-gray-50">
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm font-medium text-gray-900">
                  {idx + 1}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm font-medium text-gray-900">
                  {reg.name}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                  {reg.email}
                </td>
                <td className="px-3 py-3.5 sm:px-5 text-sm text-gray-900 max-w-xs truncate">
                  {reg.department}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-900">
                  {reg.batch}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                  {reg.universityId}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm">
                  {reg.cvUrl ? (
                    <a
                      href={reg.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-blue-800 flex items-center gap-1"
                    >
                      View CV
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="text-gray-400">No CV</span>
                  )}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                  {reg.createdAt
                    ? new Date(reg.createdAt).toLocaleString("en-BD", {
                        timeZone: "Asia/Dhaka",
                      })
                    : "-"}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm">
                  <Link
                    href={`/admin/boardin/${reg.id}`}
                    className="text-primary hover:text-primary-hover font-medium"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredRegistrations.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No registrations found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
