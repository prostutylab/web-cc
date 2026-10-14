import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import MicVerifyButton from "../../components/MicVerifyButton";

export default async function MicRegistrationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const r = await prisma.micRegistration.findUnique({ where: { id } });
  if (!r) notFound();

  const fmt = (d: Date) =>
    new Date(d).toLocaleString("en-BD", { timeZone: "Asia/Dhaka" });

  const details: { label: string; value: string; highlight?: boolean }[] = [
    { label: "Full Name", value: r.fullName },
    { label: "Phone", value: r.phone },
    { label: "Email", value: r.email },
    { label: "Institute", value: r.institute },
    { label: "Student ID", value: r.studentId },
    { label: "Segment", value: r.segment },
    { label: "Amount", value: `৳${r.amount}`, highlight: true },
    { label: "Coupon Code", value: r.coupon || "-" },
    { label: "bKash Transaction ID", value: r.transactionId },
    { label: "Registered At", value: fmt(r.createdAt) },
    {
      label: "Status",
      value: r.verified
        ? `Confirmed${r.verifiedAt ? ` on ${fmt(r.verifiedAt)}` : ""}`
        : "Pending",
    },
  ];

  return (
    <div>
      <div className="a-header">
        <div>
          <Link
            href="/admin/mic-registrations"
            className="text-primary hover:text-primary-hover text-sm font-medium mb-2 inline-block"
          >
            ← Back to MIC Registrations
          </Link>
          <h1 className="a-title">MIC Registration Details</h1>
        </div>
        <MicVerifyButton
          id={r.id}
          verified={r.verified}
          name={r.fullName}
          email={r.email}
          amount={r.amount}
          transactionId={r.transactionId}
        />
      </div>

      <div className="a-card p-6">
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {details.map((d) => (
            <div key={d.label} className="border-b border-gray-100 pb-4">
              <dt className="text-sm font-medium text-gray-500 mb-2">
                {d.label}
              </dt>
              <dd
                className={`${
                  d.highlight ? "text-lg font-bold" : "text-base"
                } text-gray-900 break-words`}
              >
                {d.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
