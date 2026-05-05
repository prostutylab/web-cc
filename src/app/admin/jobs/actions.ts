// app/admin/jobs/actions.ts
"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { JobType, WorkMode } from "@/generated/prisma/client";

// Converts a comma-separated string into a JSON array string for storage.
// e.g. "React, Node.js, SQL" → '["React","Node.js","SQL"]'
function serializeCommaSeparated(raw: string | null): string {
  if (!raw?.trim()) return "[]";
  return JSON.stringify(
    raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  );
}

// Converts a newline-separated string into a JSON array string for storage.
// e.g. "Manage team\nReport to CTO" → '["Manage team","Report to CTO"]'
function serializeNewlineSeparated(raw: string | null): string | null {
  if (!raw?.trim()) return null;
  const items = raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  if (items.length === 0) return null;
  return JSON.stringify(items);
}

export async function createJob(formData: FormData) {
  const rawLocation = (formData.get("location") as string)?.trim() || null;
  const rawWorkMode = (formData.get("workMode") as string)?.trim() || null;

  const data = {
    Timestamp: new Date(),
    company: formData.get("company") as string,
    position: formData.get("position") as string,
    location: rawLocation,
    type: formData.get("type") as JobType,
    salary: (formData.get("salary") as string)?.trim() || null,
    vacancy: (formData.get("vacancy") as string)?.trim() || null,
    workMode: (rawWorkMode as WorkMode) || null,
    description: formData.get("description") as string,
    responsibilities: serializeNewlineSeparated(
      formData.get("responsibilities") as string
    ),
    requirements: serializeNewlineSeparated(
      formData.get("requirements") as string
    ),
    skills: serializeCommaSeparated(formData.get("skills") as string),
    recruitingUrl: (formData.get("recruitingUrl") as string)?.trim() || null,
    recruiterMail: (formData.get("recruiterMail") as string)?.trim() || null,
    companyImage: formData.get("companyImage") as string,
  };

  await prisma.job.create({ data });
  revalidatePath("/admin/jobs");
  redirect("/admin/jobs");
}

export async function updateJob(id: string, formData: FormData) {
  const rawLocation = (formData.get("location") as string)?.trim() || null;
  const rawWorkMode = (formData.get("workMode") as string)?.trim() || null;

  const data = {
    company: formData.get("company") as string,
    position: formData.get("position") as string,
    location: rawLocation,
    type: formData.get("type") as JobType,
    salary: (formData.get("salary") as string)?.trim() || null,
    vacancy: (formData.get("vacancy") as string)?.trim() || null,
    workMode: (rawWorkMode as WorkMode) || null,
    description: formData.get("description") as string,
    responsibilities: serializeNewlineSeparated(
      formData.get("responsibilities") as string
    ),
    requirements: serializeNewlineSeparated(
      formData.get("requirements") as string
    ),
    skills: serializeCommaSeparated(formData.get("skills") as string),
    recruitingUrl: (formData.get("recruitingUrl") as string)?.trim() || null,
    recruiterMail: (formData.get("recruiterMail") as string)?.trim() || null,
    companyImage: formData.get("companyImage") as string,
  };

  await prisma.job.update({ where: { id }, data });
  revalidatePath("/admin/jobs");
  redirect("/admin/jobs");
}

export async function deleteJob(id: string) {
  await prisma.job.delete({ where: { id } });
  revalidatePath("/admin/jobs");
}
