import { type NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { applyCouponToPrice } from "@/lib/mic";
import { isRateLimited } from "@/lib/rateLimit";

// Career Edge ticket price. The server decides the price; the client value is ignored.
const CAREER_EDGE_PRICE = 399;

export async function POST(request: NextRequest) {
  try {
    if (isRateLimited(request, "register", 10, 10 * 60 * 1000)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      institution,
      departmenet,
      segment,
      paymentMethod,
      coupon,
      reference,
      transactionId,
      paymentNumber,
    } = body;

    // Validation
    if (
      !fullName ||
      !email ||
      !phone ||
      !institution ||
      !departmenet ||
      !segment ||
      !paymentMethod
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Additional validation for Bkash payment
    if (paymentMethod === "Bkash" && (!transactionId || !paymentNumber)) {
      return NextResponse.json(
        { error: "Transaction ID and Payment Number required for Bkash" },
        { status: 400 }
      );
    }

    // Price is computed here from the base price and the coupon in the database.
    let appliedCoupon: { discount: number; type: "percentage" | "amount" } | null = null;
    const couponCode = typeof coupon === "string" ? coupon.trim().toUpperCase() : "";
    if (couponCode) {
      const found = await prisma.coupon.findUnique({ where: { code: couponCode } });
      if (!found) {
        return NextResponse.json({ error: "Invalid coupon code" }, { status: 400 });
      }
      appliedCoupon = { discount: found.discount, type: found.type };
    }
    const finalAmount = applyCouponToPrice(CAREER_EDGE_PRICE, appliedCoupon);

    // Create registration record
    const registration = await prisma.registration.create({
      data: {
        fullName,
        email,
        phone,
        institution,
        departmenet,
        segment,
        paymentMethod,
        amount: finalAmount,
        coupon: couponCode || null,
        reference,
        transactionId: transactionId || null,
        paymentNumber: paymentNumber || null,
        verified: false,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        registrationId: registration.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Failed to process registration" },
      { status: 500 }
    );
  }
}
