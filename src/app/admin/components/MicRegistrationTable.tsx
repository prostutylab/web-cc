"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import type { MicRegistration } from "@/generated/prisma/client";
import MicVerifyButton from "./MicVerifyButton";

const th =
  "px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase";

export default function MicRegistrationTable({
  registrations,
}: {
  registrations: MicRegistration[];
}) {
  const [search, setSearch] = useState("");
  const [segment, setSegment] = useState("all");
  const [status, setStatus] = useState("all");
  const router = useRouter();
  const [isRefreshing, startRefresh] = useTransition();

  const q = search.trim().toLowerCase();
  const filtered = registrations.filter((r) => {
    const matchesSearch =
      !q ||
      r.fullName.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.phone.includes(q) ||
      r.studentId.toLowerCase().includes(q) ||
      r.transactionId.toLowerCase().includes(q);
    const matchesSegment = segment === "all" || r.segment === segment;
    const matchesStatus =
      status === "all" || (status === "verified") === r.verified;
    return matchesSearch && matchesSegment && matchesStatus;
  });

  const verifiedCount = registrations.filter((r) => r.verified).length;
  const collected = registrations
    .filter((r) => r.verified)
    .reduce((sum, r) => sum + r.amount, 0);

  return (
    <div>
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="a-card p-4">
          <p className="text-xs text-gray-500 uppercase">Total</p>
          <p className="text-2xl font-bold">{registrations.length}</p>
        </div>
        <div className="a-card p-4">
          <p className="text-xs text-gray-500 uppercase">Confirmed</p>
          <p className="text-2xl font-bold text-green-700">
            {verifiedCount}{" "}
            <span className="text-sm font-normal text-gray-500">
              ({registrations.length - verifiedCount} pending)
            </span>
          </p>
        </div>
        <div className="a-card p-4">
          <p className="text-xs text-gray-500 uppercase">
            Confirmed Revenue
          </p>
          <p className="text-2xl font-bold">৳{collected}</p>
        </div>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search name, email, phone, student ID, transaction ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        <select
          value={segment}
          onChange={(e) => setSegment(e.target.value)}
          className="sm:w-44 px-4 py-2 border border-gray-300 rounded-lg bg-white"
        >
          <option value="all">All Segments</option>
          <option value="college">College</option>
          <option value="university">University</option>
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="sm:w-44 px-4 py-2 border border-gray-300 rounded-lg bg-white"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="verified">Confirmed</option>
        </select>
        <button
          type="button"
          onClick={() => startRefresh(() => router.refresh())}
          disabled={isRefreshing}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover disabled:opacity-60"
        >
          <RefreshCw
            className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
          />
          {isRefreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="mb-4 text-sm text-gray-600">
        Showing {filtered.length} of {registrations.length} registrations
      </div>

      <div className="a-card overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className={th}>No.</th>
              <th className={th}>Name</th>
              <th className={th}>Phone</th>
              <th className={th}>Institute</th>
              <th className={th}>Student ID</th>
              <th className={th}>Segment</th>
              <th className={th}>Amount</th>
              <th className={th}>Coupon</th>
              <th className={th}>Transaction ID</th>
              <th className={th}>Email</th>
              <th className={th}>Status</th>
              <th className={th}>Time</th>
              <th className={th}>Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filtered.map((r, idx) => (
              <tr key={r.id} className={r.verified ? "bg-green-50" : ""}>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm">
                  {idx + 1}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm font-medium text-gray-900">
                  {r.fullName}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                  {r.phone}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                  {r.institute}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                  {r.studentId}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      r.segment === "college"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-purple-100 text-purple-800"
                    }`}
                  >
                    {r.segment}
                  </span>
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm font-semibold">
                  ৳{r.amount}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                  {r.coupon || "-"}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm font-mono text-gray-700">
                  {r.transactionId}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-700">
                  {r.email}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      r.verified
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {r.verified ? "Confirmed" : "Pending"}
                  </span>
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm text-gray-500">
                  {new Date(r.createdAt).toLocaleString("en-BD", {
                    timeZone: "Asia/Dhaka",
                  })}
                </td>
                <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm space-x-2">
                  <Link
                    href={`/admin/mic-registrations/${r.id}`}
                    className="text-primary hover:text-primary-hover font-medium"
                  >
                    Details
                  </Link>
                  <MicVerifyButton
                    id={r.id}
                    verified={r.verified}
                    name={r.fullName}
                    email={r.email}
                    amount={r.amount}
                    transactionId={r.transactionId}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No registrations found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
