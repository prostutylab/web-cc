"use server";

import { requireAdmin } from "@/lib/adminAuth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function setMicVerified(id: string, verified: boolean) {
  await requireAdmin();
  await prisma.micRegistration.update({
    where: { id },
    data: { verified, verifiedAt: verified ? new Date() : null },
  });

  revalidatePath("/admin/mic-registrations");
  revalidatePath(`/admin/mic-registrations/${id}`);
}
