// app/admin/registrations/actions.ts
"use server";

import { requireAdmin } from "@/lib/adminAuth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function verifyRegistration(id: string) {
  await requireAdmin();
  await prisma.registration.update({
    where: { id },
    data: { verified: true },
  });

  revalidatePath("/admin/registrations");
}
