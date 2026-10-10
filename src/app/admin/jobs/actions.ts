// app/admin/jobs/actions.ts
"use server";

import { requireAdmin } from "@/lib/adminAuth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { JobType, WorkMode } from "@/generated/prisma/client";
import { setJobDeadline } from "@/lib/optionalColumns";
import {
  endOfDayDhaka,
  JOB_TYPES,
  parseApplyLink,
  WORK_MODES,
} from "@/lib/jobs";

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

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

// Reads and checks the job form. Every value is validated here (not only in the
// browser): the job type and work mode must be real enum values, the apply link
// must be an http(s) address, and the deadline must be a real date.
function readJobForm(formData: FormData) {
  const company = text(formData, "company");
  const position = text(formData, "position");
  const description = text(formData, "description");
  const companyImage = text(formData, "companyImage");
  const type = text(formData, "type");
  const workMode = text(formData, "workMode");

  if (!company || !position || !description) {
    throw new Error("Company, position and description are required.");
  }
  if (!companyImage) throw new Error("Please upload the company logo.");
  if (!(JOB_TYPES as readonly string[]).includes(type)) {
    throw new Error("Invalid job type.");
  }
  if (workMode && !(WORK_MODES as readonly string[]).includes(workMode)) {
    throw new Error("Invalid work mode.");
  }

  const rawLink = text(formData, "recruitingUrl");
  const link = rawLink ? parseApplyLink(rawLink) : null;
  if (rawLink && !link) {
    throw new Error("The apply link must be a web address starting with http or https.");
  }

  const rawDeadline = text(formData, "deadline");
  const deadline = rawDeadline ? endOfDayDhaka(rawDeadline) : null;
  if (rawDeadline && !deadline) throw new Error("The deadline is not a valid date.");

  return {
    company,
    position,
    location: text(formData, "location") || null,
    type: type as JobType,
    salary: text(formData, "salary") || null,
    vacancy: text(formData, "vacancy") || null,
    workMode: (workMode as WorkMode) || null,
    description,
    responsibilities: serializeNewlineSeparated(formData.get("responsibilities") as string),
    requirements: serializeNewlineSeparated(formData.get("requirements") as string),
    skills: serializeCommaSeparated(formData.get("skills") as string),
    recruitingUrl: link?.href ?? null,
    recruiterMail: text(formData, "recruiterMail") || null,
    companyImage,
    deadline,
  };
}

export async function createJob(formData: FormData) {
  await requireAdmin();
  // The deadline is saved separately: it lives in a column that may not exist
  // (see src/lib/optionalColumns.ts), in which case it is quietly skipped.
  const { deadline, ...fields } = readJobForm(formData);

  const job = await prisma.job.create({ data: { Timestamp: new Date(), ...fields } });
  await setJobDeadline(job.id, deadline);
  revalidatePath("/admin/jobs");
  revalidatePath("/jobs");
  revalidatePath("/");
  redirect("/admin/jobs");
}

export async function updateJob(id: string, formData: FormData) {
  await requireAdmin();
  const { deadline, ...data } = readJobForm(formData);

  await prisma.job.update({ where: { id }, data });
  await setJobDeadline(id, deadline);
  revalidatePath("/admin/jobs");
  // Public pages show jobs from the database; refresh them after an edit.
  revalidatePath("/jobs");
  revalidatePath(`/jobs/${id}`);
  revalidatePath("/");
  redirect("/admin/jobs");
}

export async function deleteJob(id: string) {
  await requireAdmin();
  await prisma.job.delete({ where: { id } });
  revalidatePath("/admin/jobs");
  revalidatePath("/jobs");
  revalidatePath("/");
}
