// app/admin/jobs/actions.ts
"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { JobType, WorkMode } from "@/generated/prisma/client";

export async function createJob(formData: FormData) {
  const data = {
    Timestamp: new Date(),
    company: formData.get("company") as string,
    position: formData.get("position") as string,
    location: formData.get("location") as string,
    type: formData.get("type") as JobType,
    salary: (formData.get("salary") as string) || null,
    vacancy: (formData.get("vacancy") as string) || null,
    workMode: formData.get("workMode") as WorkMode,
    description: formData.get("description") as string,
    responsibilities: (formData.get("responsibilities") as string) || null,
    requirements: (formData.get("requirements") as string) || null,
    skills: formData.get("skills") as string,
    recruitingUrl: (formData.get("recruitingUrl") as string) || null,
    recruiterMail: (formData.get("recruiterMail") as string) || null,
    companyImage: formData.get("companyImage") as string,
  };

  await prisma.job.create({ data });
  revalidatePath("/admin/jobs");
  redirect("/admin/jobs");
}

export async function updateJob(id: string, formData: FormData) {
  const data = {
    company: formData.get("company") as string,
    position: formData.get("position") as string,
    location: formData.get("location") as string,
    type: formData.get("type") as JobType,
    salary: (formData.get("salary") as string) || null,
    vacancy: (formData.get("vacancy") as string) || null,
    workMode: formData.get("workMode") as WorkMode,
    description: formData.get("description") as string,
    responsibilities: (formData.get("responsibilities") as string) || null,
    requirements: (formData.get("requirements") as string) || null,
    skills: formData.get("skills") as string,
    recruitingUrl: (formData.get("recruitingUrl") as string) || null,
    recruiterMail: (formData.get("recruiterMail") as string) || null,
    companyImage: formData.get("companyImage") as string,
  };

  await prisma.job.update({
    where: { id },
    data,
  });

  revalidatePath("/admin/jobs");
  redirect("/admin/jobs");
}

export async function deleteJob(id: string) {
  await prisma.job.delete({
    where: { id },
  });

  revalidatePath("/admin/jobs");
}
