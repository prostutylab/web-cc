// app/admin/members/actions.ts
"use server";

import { requireAdmin } from "@/lib/adminAuth";
import prisma from "../../../lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Panel, Status } from "../../../generated/prisma/client";
import { PANELS } from "@/lib/members";
import { setMemberWork } from "@/lib/optionalColumns";

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

// Reads and checks the member form on the server. Panel and status must be real
// values, the batch must be a number, and the two alumni fields are optional.
function readMemberForm(formData: FormData) {
  const name = text(formData, "name");
  const imageUrl = text(formData, "imageUrl");
  const panel = text(formData, "panel");
  const status = text(formData, "status");
  const batch = parseInt(text(formData, "batch"), 10);
  if (!name) throw new Error("Name is required.");
  if (!imageUrl) throw new Error("Please upload a photo.");
  if (!(PANELS as readonly string[]).includes(panel)) throw new Error("Invalid panel.");
  if (status !== "current" && status !== "alumni") throw new Error("Invalid status.");
  if (Number.isNaN(batch)) throw new Error("Batch must be a number.");
  return {
    name,
    designation: text(formData, "designation") || null,
    facebookUrl: text(formData, "facebookUrl") || null,
    linkedinUrl: text(formData, "linkedinUrl") || null,
    imageUrl,
    batch,
    status: status as Status,
    panel: panel as Panel,
    // Saved separately, because they live in columns that may not exist
    work: {
      company: text(formData, "currentCompany").slice(0, 120) || null,
      role: text(formData, "currentRole").slice(0, 120) || null,
    },
  };
}

export async function createMember(formData: FormData) {
  await requireAdmin();
  const { work, ...data } = readMemberForm(formData);

  const member = await prisma.member.create({ data });
  await setMemberWork(member.id, work.company, work.role);
  revalidatePath("/admin/members");
  revalidatePath("/members");
  revalidatePath("/alumni");
  redirect("/admin/members");
}

export async function updateMember(id: string, formData: FormData) {
  await requireAdmin();
  const { work, ...data } = readMemberForm(formData);

  await prisma.member.update({
    where: { id },
    data,
  });
  await setMemberWork(id, work.company, work.role);

  revalidatePath("/admin/members");
  revalidatePath(`/admin/members/${id}`);
  revalidatePath("/members");
  revalidatePath("/alumni");
  redirect("/admin/members");
}

export async function deleteMember(id: string) {
  await requireAdmin();
  await prisma.member.delete({
    where: { id },
  });

  revalidatePath("/admin/members");
}
