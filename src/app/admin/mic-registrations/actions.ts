"use server";

import { requireAdmin } from "@/lib/adminAuth";
import { sendMicConfirmationEmail } from "@/lib/micEmail";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export type MicActionResult = {
  // Set when the email could not be sent; the registration is then NOT confirmed
  emailError?: string;
};

function refresh(id: string) {
  revalidatePath("/admin/mic-registrations");
  revalidatePath(`/admin/mic-registrations/${id}`);
}

// Confirms a registration and emails the participant. A registration counts as
// confirmed only once the email has gone out: if sending fails, the confirmation
// is rolled back so the admin can simply click Confirm again. Confirmation is
// final (no undo, no resend).
//
// The "claim" step flips pending to confirmed in one conditional update, so two
// clicks at once (or two admins) cannot both send the email.
export async function confirmMicRegistration(
  id: string
): Promise<MicActionResult> {
  await requireAdmin();

  const claimed = await prisma.micRegistration.updateMany({
    where: { id, verified: false },
    data: { verified: true, verifiedAt: new Date() },
  });
  if (claimed.count === 0) {
    refresh(id);
    return {}; // already confirmed (or gone): nothing to send
  }

  try {
    const registration = await prisma.micRegistration.findUniqueOrThrow({
      where: { id },
      select: { email: true },
    });
    await sendMicConfirmationEmail(registration.email);
  } catch (error) {
    console.error("MIC confirmation email failed:", error);
    await prisma.micRegistration.update({
      where: { id },
      data: { verified: false, verifiedAt: null },
    });
    refresh(id);
    return {
      emailError: error instanceof Error ? error.message : "Unknown email error",
    };
  }

  refresh(id);
  return {};
}
