import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export default async function BoardInDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const registration = await prisma.boardInRegistration.findUnique({
    where: { id },
  });

  if (!registration) {
    notFound();
  }

  const details = [
    { label: "Name", value: registration.name },
    { label: "Email", value: registration.email },
    { label: "Department", value: registration.department },
    { label: "Batch", value: registration.batch },
    { label: "University ID", value: registration.universityId },
    {
      label: "Why do you want to join BUP Career Club?",
      value: registration.whyJoinClub,
      isTextArea: true,
    },
    {
      label: "Interested Cluster",
      value: registration.interestedCluster,
    },
    {
      label: "Why are you interested to join these departments?",
      value: registration.whyInterestedCluster,
      isTextArea: true,
    },
    {
      label: "Strengths & Weaknesses",
      value: registration.strengthsWeaknesses,
      isTextArea: true,
    },
    {
      label: "Movie Character",
      value: registration.movieCharacter,
    },
    {
      label: "Software Skills",
      value: registration.softwareSkills.join(", ") || "None",
    },
    {
      label: "Other Software Skills",
      value: registration.otherSoftwareSkill || "-",
    },
    {
      label: "Facebook URL",
      value: registration.facebookUrl,
      isLink: true,
    },
    {
      label: "LinkedIn URL",
      value: registration.linkedinUrl || "-",
      isLink: !!registration.linkedinUrl,
    },
    {
      label: "CV",
      value: registration.cvUrl || "-",
      isLink: !!registration.cvUrl,
    },
    {
      label: "Registration Date",
      value: new Date(registration.createdAt).toLocaleString("en-BD", {
        timeZone: "Asia/Dhaka",
      }),
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/boardin"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-2 inline-block"
        >
          ← Back to Board-In Registrations
        </Link>
        <h1 className="text-3xl font-bold">Registration Details</h1>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Registration Information
          </h2>
        </div>

        <div className="p-6">
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {details.map((detail, index) => (
              <div
                key={index}
                className={`border-b border-gray-100 pb-4 ${
                  detail.isTextArea ? "md:col-span-2" : ""
                }`}
              >
                <dt className="text-sm font-medium text-gray-500 mb-2">
                  {detail.label}
                </dt>
                <dd className="text-base text-gray-900">
                  {detail.isLink && detail.value !== "-" ? (
                    <a
                      href={detail.value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    >
                      {detail.value}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : detail.isTextArea ? (
                    <div className="whitespace-pre-wrap bg-gray-50 p-3 rounded-lg">
                      {detail.value}
                    </div>
                  ) : (
                    detail.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
