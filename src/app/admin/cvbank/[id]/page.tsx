import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";

const AVAILABILITY_LABELS: Record<string, string> = {
  immediately: "Immediately Available",
  "1_month": "Within 1 Month",
  "3_months": "Within 3 Months",
  "6_months": "Within 6 Months",
};

export default async function CvBankDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = await prisma.cvBank.findUnique({ where: { id } });

  if (!entry) notFound();

  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/cvbank"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6"
      >
        <ArrowLeft size={15} />
        Back to CV Bank
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{entry.fullName}</h1>
            <p className="text-gray-500 text-sm mt-1">
              {entry.department} · {entry.yearOfStudy} · Batch {entry.batch}
            </p>
          </div>
          <a
            href={entry.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Download size={15} />
            Download CV
          </a>
        </div>

        {/* Details grid */}
        <div className="p-6 grid sm:grid-cols-2 gap-x-8 gap-y-5">
          <DetailRow label="Email" value={entry.email} />
          <DetailRow label="Phone" value={entry.phone} />
          <DetailRow label="Department" value={entry.department} />
          <DetailRow label="Year of Study" value={entry.yearOfStudy} />
          <DetailRow label="Batch / Session" value={entry.batch} />
          <DetailRow label="CGPA" value={entry.cgpa ?? "—"} />
          <div className="sm:col-span-2">
            <DetailRow label="Career Interests">
              <div className="flex flex-wrap gap-2 mt-1">
                {entry.careerInterests.map((ci) => (
                  <span
                    key={ci}
                    className="px-3 py-1 text-sm bg-indigo-50 text-indigo-700 rounded-full font-medium"
                  >
                    {ci}
                  </span>
                ))}
              </div>
            </DetailRow>
          </div>
          <DetailRow
            label="Availability"
            value={AVAILABILITY_LABELS[entry.availability] ?? entry.availability}
          />

          {entry.linkedinUrl && (
            <DetailRow label="LinkedIn">
              <a
                href={entry.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-blue-600 hover:underline text-sm"
              >
                <ExternalLink size={13} />
                {entry.linkedinUrl}
              </a>
            </DetailRow>
          )}

        </div>

        {/* Skills */}
        {entry.skills.length > 0 && entry.skills[0] && (
          <div className="px-6 pb-6">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Skills
            </p>
            <p className="text-sm text-gray-800">{entry.skills[0]}</p>
          </div>
        )}

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 text-xs text-gray-400">
          Submitted on{" "}
          {new Date(entry.createdAt).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}{" "}
          at{" "}
          {new Date(entry.createdAt).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })}
          &nbsp;· ID: <span className="font-mono">{entry.id}</span>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
        {label}
      </p>
      {children ?? <p className="text-sm text-gray-800 font-medium">{value}</p>}
    </div>
  );
}
