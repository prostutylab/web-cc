import { type NextRequest, NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      institution,
      departmenet,
      segment,
      paymentMethod,
      amount,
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

    // const isCouponValid = coupon?.toUpperCase() === "UNYSAB";
    const finalAmount = parseFloat(amount);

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
        coupon: coupon || null,
        reference,
        transactionId: transactionId || null,
        paymentNumber: paymentNumber || null,
        verified: paymentMethod === "Cash" ? false : false,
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
