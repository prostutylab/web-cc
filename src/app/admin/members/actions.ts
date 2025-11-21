// app/admin/members/actions.ts
"use server";

import prisma from "../../../lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Panel, Status } from "../../../generated/prisma/client";

export async function createMember(formData: FormData) {
  const data = {
    name: formData.get("name") as string,
    designation: (formData.get("designation") as string) || null,
    facebookUrl: (formData.get("facebookUrl") as string) || null,
    linkedinUrl: (formData.get("linkedinUrl") as string) || null,
    imageUrl: formData.get("imageUrl") as string,
    batch: parseInt(formData.get("batch") as string),
    status: formData.get("status") as Status,
    panel: formData.get("panel") as Panel,
  };

  await prisma.member.create({ data });
  revalidatePath("/admin/members");
  redirect("/admin/members");
}

export async function updateMember(id: string, formData: FormData) {
  const data = {
    name: formData.get("name") as string,
    designation: (formData.get("designation") as string) || null,
    facebookUrl: (formData.get("facebookUrl") as string) || null,
    linkedinUrl: (formData.get("linkedinUrl") as string) || null,
    imageUrl: formData.get("imageUrl") as string,
    batch: parseInt(formData.get("batch") as string),
    status: formData.get("status") as Status,
    panel: formData.get("panel") as Panel,
  };

  await prisma.member.update({
    where: { id },
    data,
  });

  revalidatePath("/admin/members");
  revalidatePath(`/admin/members/${id}`);
  redirect("/admin/members");
}

export async function deleteMember(id: string) {
  await prisma.member.delete({
    where: { id },
  });

  revalidatePath("/admin/members");
}
