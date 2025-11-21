"use client";

import { deleteCoupon } from "../coupons/actions";
import { useState } from "react";

export default function DeleteCouponButton({
  id,
  code,
}: {
  id: string;
  code: string;
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete coupon "${code}"?`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteCoupon(id);
    } catch {
      alert("Failed to delete coupon");
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="text-red-600 hover:text-red-900 disabled:opacity-50"
    >
      {isDeleting ? "Deleting..." : "Delete"}
    </button>
  );
}
