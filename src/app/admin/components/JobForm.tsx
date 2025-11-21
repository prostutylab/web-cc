// app/admin/jobs/components/JobForm.tsx
"use client";

import Link from "next/link";
import { useFormStatus } from "react-dom";

// Define types to avoid importing Prisma in client component
type Job = {
  id: string;
  Timestamp: Date;
  company: string;
  position: string;
  location: string;
  type: string;
  salary: string | null;
  vacancy: string | null;
  workMode: string;
  description: string;
  responsibilities: string | null;
  requirements: string | null;
  skills: string;
  recruitingUrl: string | null;
  recruiterMail: string | null;
  companyImage: string;
};

interface JobFormProps {
  job?: Job;
  action: (formData: FormData) => Promise<void>;
}

// Define enums directly
const JobType = {
  full_time: "full_time",
  part_time: "part_time",
  internship: "internship",
  contract: "contract",
} as const;

const WorkMode = {
  remote: "remote",
  hybrid: "hybrid",
  onsite: "onsite",
} as const;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
    >
      {pending ? "Saving..." : "Save Job"}
    </button>
  );
}

export default function JobForm({ job, action }: JobFormProps) {
  return (
    <form action={action} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company *
          </label>
          <input
            type="text"
            name="company"
            defaultValue={job?.company}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Position *
          </label>
          <input
            type="text"
            name="position"
            defaultValue={job?.position}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location *
          </label>
          <input
            type="text"
            name="location"
            defaultValue={job?.location}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job Type *
          </label>
          <select
            name="type"
            defaultValue={job?.type}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value={JobType.full_time}>Full Time</option>
            <option value={JobType.part_time}>Part Time</option>
            <option value={JobType.internship}>Internship</option>
            <option value={JobType.contract}>Contract</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Work Mode *
          </label>
          <select
            name="workMode"
            defaultValue={job?.workMode}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value={WorkMode.remote}>Remote</option>
            <option value={WorkMode.hybrid}>Hybrid</option>
            <option value={WorkMode.onsite}>Onsite</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company Image URL *
          </label>
          <input
            type="url"
            name="companyImage"
            defaultValue={job?.companyImage}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Salary
          </label>
          <input
            type="text"
            name="salary"
            defaultValue={job?.salary || ""}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Vacancy
          </label>
          <input
            type="text"
            name="vacancy"
            defaultValue={job?.vacancy || ""}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recruiting URL
          </label>
          <input
            type="url"
            name="recruitingUrl"
            defaultValue={job?.recruitingUrl || ""}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recruiter Email
          </label>
          <input
            type="email"
            name="recruiterMail"
            defaultValue={job?.recruiterMail || ""}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description *
        </label>
        <textarea
          name="description"
          defaultValue={job?.description}
          required
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Responsibilities
        </label>
        <textarea
          name="responsibilities"
          defaultValue={job?.responsibilities || ""}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Requirements
        </label>
        <textarea
          name="requirements"
          defaultValue={job?.requirements || ""}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Skills *
        </label>
        <textarea
          name="skills"
          defaultValue={job?.skills}
          required
          rows={3}
          placeholder="Comma-separated skills"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex gap-4">
        <SubmitButton />
        <Link
          href="/admin/jobs"
          className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
