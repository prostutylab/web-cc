import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import VerifyButton from "../../components/VerifyButton";

export default async function RegistrationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const registration = await prisma.registration.findUnique({
    where: { id },
  });

  if (!registration) {
    notFound();
  }

  const details = [
    { label: "Full Name", value: registration.fullName },
    { label: "Email", value: registration.email },
    { label: "Phone", value: registration.phone },
    { label: "Institution", value: registration.institution },
    { label: "Department", value: registration.departmenet },
    {
      label: "Segment",
      value: (
        <span
          className={`px-3 py-1 rounded text-sm font-medium ${
            registration.segment === "data"
              ? "bg-blue-100 text-blue-800"
              : "bg-purple-100 text-purple-800"
          }`}
        >
          {registration.segment}
        </span>
      ),
    },
    { label: "Payment Method", value: registration.paymentMethod },
    { label: "Amount", value: `৳${registration.amount}`, highlight: true },
    { label: "Transaction ID", value: registration.transactionId || "-" },
    { label: "Payment Number", value: registration.paymentNumber || "-" },
    { label: "Coupon Code", value: registration.coupon || "-" },
    { label: "Reference", value: registration.reference || "-" },
    {
      label: "Registration Date",
      value: new Date(registration.createdAt).toLocaleString("en-BD", {
        timeZone: "Asia/Dhaka",
      }),
    },
    {
      label: "Verification Status",
      value: (
        <span
          className={`px-3 py-1 rounded text-sm font-medium ${
            registration.verified
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {registration.verified ? "Verified" : "Pending Verification"}
        </span>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link
            href="/admin/registrations"
            className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-2 inline-block"
          >
            ← Back to Registrations
          </Link>
          <h1 className="text-3xl font-bold">Registration Details</h1>
        </div>
        {!registration.verified && <VerifyButton id={registration.id} />}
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
              <div key={index} className="border-b border-gray-100 pb-4">
                <dt className="text-sm font-medium text-gray-500 mb-2">
                  {detail.label}
                </dt>
                <dd
                  className={`text-base ${
                    detail.highlight
                      ? "text-lg font-bold text-gray-900"
                      : "text-gray-900"
                  }`}
                >
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {registration.verified && (
          <div className="px-6 py-4 bg-green-50 border-t border-green-100">
            <div className="flex items-center text-green-800">
              <span className="text-2xl mr-2">✓</span>
              <span className="font-medium">
                This registration has been verified
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Payment Information Card */}
      <div className="mt-6 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Payment Summary
        </h3>

        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Payment Method:</span>
            <span className="font-medium">{registration.paymentMethod}</span>
          </div>

          {registration.transactionId && (
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-gray-600">Transaction ID:</span>
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                {registration.transactionId}
              </code>
            </div>
          )}

          {registration.paymentNumber && (
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-gray-600">Payment Number:</span>
              <span className="font-medium">{registration.paymentNumber}</span>
            </div>
          )}

          {registration.coupon && (
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-gray-600">Coupon Applied:</span>
              <code className="bg-green-100 text-green-800 px-3 py-1 rounded font-semibold">
                {registration.coupon}
              </code>
            </div>
          )}

          <div className="flex justify-between items-center py-3 bg-blue-50 px-4 rounded-lg mt-4">
            <span className="text-lg font-semibold text-gray-900">
              Total Amount:
            </span>
            <span className="text-2xl font-bold text-blue-600">
              ৳{registration.amount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
