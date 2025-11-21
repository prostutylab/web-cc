// app/admin/registrations/actions.ts
"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function verifyRegistration(id: string) {
  await prisma.registration.update({
    where: { id },
    data: { verified: true },
  });

  revalidatePath("/admin/registrations");
}
