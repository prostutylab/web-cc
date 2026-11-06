"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, ExternalLink, RefreshCw } from "lucide-react";
import { BOARDIN_EXPRESS_CLUSTERS } from "@/content/boardInExpress";
import type { ClusterScores, Zone } from "@/lib/boardInExpressScoring";

export type ExpressRow = {
  id: string;
  fullName: string;
  studentId: string;
  email: string;
  phone: string;
  batch: string;
  department: string;
  scores: ClusterScores | null;
  suggestedClusters: string[];
  preferredCluster: string;
  cvUrl: string;
  emailSent: boolean;
  createdAt: string;
};

const th = "px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase whitespace-nowrap";
const td = "px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm";

export const ZONE_STYLE: Record<Zone, string> = {
  match: "bg-green-100 text-green-800",
  maybe: "bg-yellow-100 text-yellow-800",
  pass: "bg-red-100 text-red-800",
};
export const ZONE_LABEL: Record<Zone, string> = {
  match: "Match",
  maybe: "Maybe",
  pass: "Pass",
};

const clusterIdByName = (name: string) =>
  BOARDIN_EXPRESS_CLUSTERS.find((c) => c.name === name)?.id;

function preferredPercent(r: ExpressRow): number {
  const id = clusterIdByName(r.preferredCluster);
  return id && r.scores ? r.scores[id].percent : -1;
}

function toCsv(rows: ExpressRow[]): string {
  const head = [
    "Name", "Student ID", "Email", "Phone", "Batch", "Department", "Preferred cluster",
    ...BOARDIN_EXPRESS_CLUSTERS.flatMap((c) => [`${c.short} score`, `${c.short} %`, `${c.short} zone`]),
    "Suggested", "CV", "Email sent", "Registered (Dhaka)",
  ];
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    [
      r.fullName, r.studentId, r.email, r.phone, r.batch, r.department, r.preferredCluster,
      ...BOARDIN_EXPRESS_CLUSTERS.flatMap((c) => {
        const s = r.scores?.[c.id];
        return s ? [`${s.score}/${s.max}`, s.percent, ZONE_LABEL[s.zone]] : ["", "", ""];
      }),
      r.suggestedClusters.join("; "), r.cvUrl, r.emailSent ? "Yes" : "No",
      new Date(r.createdAt).toLocaleString("en-BD", { timeZone: "Asia/Dhaka" }),
    ].map(esc).join(",")
  );
  return [head.map(esc).join(","), ...lines].join("\r\n");
}

export default function BoardInExpressTable({ registrations }: { registrations: ExpressRow[] }) {
  const [search, setSearch] = useState("");
  const [cluster, setCluster] = useState("all");
  const [zone, setZone] = useState("all");
  const [sort, setSort] = useState("newest");
  const router = useRouter();
  const [isRefreshing, startRefresh] = useTransition();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = registrations.filter((r) => {
      const matchesSearch =
        !q ||
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.phone.includes(q) ||
        r.studentId.includes(q) ||
        r.department.toLowerCase().includes(q);
      const prefId = clusterIdByName(r.preferredCluster);
      const matchesCluster = cluster === "all" || prefId === cluster;
      // Zone of the applicant's own preferred cluster
      const prefZone = prefId && r.scores ? r.scores[prefId].zone : null;
      const matchesZone = zone === "all" || prefZone === zone;
      return matchesSearch && matchesCluster && matchesZone;
    });
    const sorted = [...list];
    if (sort === "oldest") sorted.reverse();
    else if (sort === "preferred") sorted.sort((a, b) => preferredPercent(b) - preferredPercent(a));
    else if (sort !== "newest")
      sorted.sort(
        (a, b) =>
          (b.scores?.[sort as keyof ClusterScores]?.percent ?? -1) -
          (a.scores?.[sort as keyof ClusterScores]?.percent ?? -1)
      );
    return sorted;
  }, [registrations, search, cluster, zone, sort]);

  const download = () => {
    const blob = new Blob(["﻿" + toCsv(filtered)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `boardin-express-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const emailFailed = registrations.filter((r) => !r.emailSent).length;

  return (
    <div>
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <div className="a-card p-4">
          <p className="text-xs uppercase text-gray-500">Total</p>
          <p className="text-2xl font-bold">{registrations.length}</p>
          {emailFailed > 0 && (
            <p className="mt-1 text-xs text-yellow-800">{emailFailed} email(s) not sent</p>
          )}
        </div>
        {BOARDIN_EXPRESS_CLUSTERS.map((c) => (
          <div key={c.id} className="a-card p-4">
            <p className="text-xs uppercase text-gray-500" title={c.name}>{c.short}</p>
            <p className="text-2xl font-bold">
              {registrations.filter((r) => r.preferredCluster === c.name).length}
            </p>
            <p className="text-xs text-gray-500">chose this cluster</p>
          </div>
        ))}
      </div>

      <div className="mb-6 flex flex-col gap-3 lg:flex-row">
        <input
          type="text"
          placeholder="Search name, email, phone, student ID, department..."
          aria-label="Search registrations"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
        />
        <select aria-label="Preferred cluster" value={cluster} onChange={(e) => setCluster(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 lg:w-44">
          <option value="all">All clusters</option>
          {BOARDIN_EXPRESS_CLUSTERS.map((c) => (
            <option key={c.id} value={c.id}>{c.short}</option>
          ))}
        </select>
        <select aria-label="Zone in preferred cluster" value={zone} onChange={(e) => setZone(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 lg:w-48">
          <option value="all">Any zone</option>
          <option value="match">Match (75%+)</option>
          <option value="maybe">Maybe (50–74%)</option>
          <option value="pass">Pass (&lt;50%)</option>
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 lg:w-52">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="preferred">Best in preferred cluster</option>
          {BOARDIN_EXPRESS_CLUSTERS.map((c) => (
            <option key={c.id} value={c.id}>Best in {c.short}</option>
          ))}
        </select>
        <button type="button" onClick={() => startRefresh(() => router.refresh())} disabled={isRefreshing}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-hover disabled:opacity-60">
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} aria-hidden="true" />
          {isRefreshing ? "Refreshing..." : "Refresh"}
        </button>
        <button type="button" onClick={download}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 hover:bg-gray-50">
          <Download className="h-4 w-4" aria-hidden="true" /> CSV
        </button>
      </div>

      <p className="mb-2 text-sm text-gray-600">
        Showing {filtered.length} of {registrations.length} registrations. Zones: Match 75%+, Maybe 50–74%, Pass below 50%.
        The highlighted score is the applicant&apos;s preferred cluster.
      </p>

      <div className="a-card overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className={th}>No.</th>
              <th className={th}>Name</th>
              <th className={th}>Student ID</th>
              <th className={th}>Department</th>
              <th className={th}>Batch</th>
              <th className={th}>Phone</th>
              <th className={th}>Email</th>
              <th className={th}>Preferred</th>
              {BOARDIN_EXPRESS_CLUSTERS.map((c) => (
                <th key={c.id} className={th} title={c.name}>{c.short}</th>
              ))}
              <th className={th}>Suggested</th>
              <th className={th}>CV</th>
              <th className={th}>Mail</th>
              <th className={th}>Time</th>
              <th className={th}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {filtered.map((r, idx) => {
              const prefId = clusterIdByName(r.preferredCluster);
              return (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className={td}>{idx + 1}</td>
                  <td className={`${td} font-medium text-gray-900`}>{r.fullName}</td>
                  <td className={`${td} font-mono text-gray-600`}>{r.studentId}</td>
                  <td className={`${td} max-w-[14rem] truncate text-gray-700`} title={r.department}>{r.department}</td>
                  <td className={`${td} text-gray-700`}>{r.batch}</td>
                  <td className={`${td} text-gray-600`}>{r.phone}</td>
                  <td className={`${td} text-gray-600`}>{r.email}</td>
                  <td className={`${td} font-medium text-gray-900`} title={r.preferredCluster}>
                    {BOARDIN_EXPRESS_CLUSTERS.find((c) => c.id === prefId)?.short ?? r.preferredCluster}
                  </td>
                  {BOARDIN_EXPRESS_CLUSTERS.map((c) => {
                    const s = r.scores?.[c.id];
                    return (
                      <td key={c.id} className={td}>
                        {s ? (
                          <span
                            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold ${ZONE_STYLE[s.zone]} ${
                              c.id === prefId ? "ring-2 ring-primary ring-offset-1" : ""
                            }`}
                            title={`${ZONE_LABEL[s.zone]}: ${s.score} of ${s.max}`}
                          >
                            {s.score}/{s.max} · {s.percent}%
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                    );
                  })}
                  <td className={`${td} text-gray-600`}>
                    {r.suggestedClusters
                      .map((n) => BOARDIN_EXPRESS_CLUSTERS.find((c) => c.name === n)?.short ?? n)
                      .join(", ")}
                  </td>
                  <td className={td}>
                    <a href={r.cvUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:text-primary-hover">
                      View <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </td>
                  <td className={td}>
                    <span className={`rounded px-2 py-1 text-xs font-medium ${r.emailSent ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                      {r.emailSent ? "Sent" : "Not sent"}
                    </span>
                  </td>
                  <td className={`${td} text-gray-500`}>
                    {new Date(r.createdAt).toLocaleString("en-BD", { timeZone: "Asia/Dhaka" })}
                  </td>
                  <td className={td}>
                    <Link href={`/admin/boardin-express/${r.id}`} className="font-medium text-primary hover:text-primary-hover">
                      Details
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-gray-500">No registrations found matching your criteria.</div>
        )}
      </div>
    </div>
  );
}
