"use client";

import { createCoupon } from "../coupons/actions";
import { useFormStatus } from "react-dom";

// Define enum directly
const CouponType = {
  percentage: "percentage",
  amount: "amount",
} as const;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
    >
      {pending ? "Creating..." : "Create Coupon"}
    </button>
  );
}

export default function CreateCouponForm() {
  return (
    <form action={createCoupon} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Coupon Code *
        </label>
        <input
          type="text"
          name="code"
          required
          placeholder="e.g., SAVE20"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 uppercase"
          style={{ textTransform: "uppercase" }}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Discount Type *
        </label>
        <select
          name="type"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value={CouponType.percentage}>Percentage</option>
          <option value={CouponType.amount}>Fixed Amount</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Discount Value *
        </label>
        <input
          type="number"
          name="discount"
          required
          step="0.01"
          min="0"
          placeholder="e.g., 20 or 500"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <SubmitButton />
    </form>
  );
}
