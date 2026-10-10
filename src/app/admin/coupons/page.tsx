import prisma from "@/lib/prisma";
import CreateCouponForm from "../components/CreateCouponForm";
import DeleteCouponButton from "../components/DeleteCouponButton";

export default async function CouponsPage() {
  const coupons = await prisma.coupon.findMany({
    orderBy: { code: "asc" },
  });

  return (
    <div>
      <h1 className="a-title">Coupons</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="a-card p-6 sticky top-8">
            <h2 className="text-xl font-bold mb-4">Create New Coupon</h2>
            <CreateCouponForm />
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="a-card overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                    Code
                  </th>
                  <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                    Discount
                  </th>
                  <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                    Type
                  </th>
                  <th className="px-3 py-3 sm:px-5 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {coupons.map((coupon) => (
                  <tr key={coupon.id}>
                    <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap">
                      <code className="px-2 py-1 bg-gray-100 rounded font-mono text-sm font-bold">
                        {coupon.code}
                      </code>
                    </td>
                    <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {coupon.type === "percentage"
                        ? `${coupon.discount}%`
                        : `৳${coupon.discount}`}
                    </td>
                    <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          coupon.type === "percentage"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {coupon.type}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 sm:px-5 whitespace-nowrap text-sm">
                      <DeleteCouponButton id={coupon.id} code={coupon.code} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {coupons.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No coupons found. Create your first coupon!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
