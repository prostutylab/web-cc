import { type NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import {
  applyCouponToPrice,
  BD_PHONE_REGEX,
  getMicBasePrice,
  isMicRegistrationOpen,
} from "@/lib/mic";

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(request: NextRequest) {
  // Checked first: a form left open in a browser must not get through after
  // the deadline.
  if (!isMicRegistrationOpen()) {
    return NextResponse.json(
      { error: "Registration for MIC has closed." },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();

    const fullName = str(body.fullName);
    const phone = str(body.phone).replace(/[\s-]/g, "");
    const email = str(body.email).toLowerCase();
    const institute = str(body.institute);
    const studentId = str(body.studentId);
    const segment = str(body.segment);
    const transactionId = str(body.transactionId).toUpperCase();
    const couponCode = str(body.coupon).toUpperCase();

    if (
      !fullName ||
      !phone ||
      !email ||
      !institute ||
      !studentId ||
      !segment ||
      !transactionId
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    if (segment !== "college" && segment !== "university") {
      return NextResponse.json({ error: "Invalid segment" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }
    if (!BD_PHONE_REGEX.test(phone)) {
      return NextResponse.json(
        { error: "Invalid phone number" },
        { status: 400 }
      );
    }

    // The price is always computed here; the client-sent amount is ignored.
    let coupon: { discount: number; type: "percentage" | "amount" } | null =
      null;
    if (couponCode) {
      const found = await prisma.coupon.findUnique({
        where: { code: couponCode },
      });
      if (!found) {
        return NextResponse.json(
          { error: "Invalid coupon code" },
          { status: 400 }
        );
      }
      coupon = { discount: found.discount, type: found.type };
    }
    const amount = applyCouponToPrice(getMicBasePrice(), coupon);

    const registration = await prisma.micRegistration.create({
      data: {
        fullName,
        phone,
        email,
        institute,
        studentId,
        segment,
        amount,
        coupon: couponCode || null,
        transactionId,
      },
    });

    return NextResponse.json(
      { success: true, registrationId: registration.id, amount },
      { status: 201 }
    );
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "This transaction ID has already been used" },
        { status: 409 }
      );
    }
    console.error("MIC registration error:", error);
    return NextResponse.json(
      { error: "Failed to process registration" },
      { status: 500 }
    );
  }
}
