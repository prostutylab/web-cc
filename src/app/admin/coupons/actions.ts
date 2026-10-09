"use server";

import { requireAdmin } from "@/lib/adminAuth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { CouponType } from "@/generated/prisma/client";

export async function createCoupon(formData: FormData) {
  await requireAdmin();
  const code = (formData.get("code") as string).toUpperCase();
  const discount = parseFloat(formData.get("discount") as string);
  const type = formData.get("type") as CouponType;

  try {
    await prisma.coupon.create({
      data: { code, discount, type },
    });
    revalidatePath("/admin/coupons");
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      throw new Error("Coupon code already exists");
    }
    throw error;
  }
}

export async function deleteCoupon(id: string) {
  await requireAdmin();
  await prisma.coupon.delete({
    where: { id },
  });
  revalidatePath("/admin/coupons");
}
