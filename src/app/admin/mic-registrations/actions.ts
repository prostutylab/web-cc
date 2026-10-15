"use server";

import { requireAdmin } from "@/lib/adminAuth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Marks a registration as confirmed. Confirming is final (no undo). This only
// changes the status; it does not send any email.
//
// The conditional update (verified: false) means two clicks at once, or two
// admins, cannot both "win"; the second one simply finds it already confirmed.
export async function confirmMicRegistration(id: string): Promise<void> {
  await requireAdmin();

  await prisma.micRegistration.updateMany({
    where: { id, verified: false },
    data: { verified: true, verifiedAt: new Date() },
  });

  revalidatePath("/admin/mic-registrations");
  revalidatePath(`/admin/mic-registrations/${id}`);
}
