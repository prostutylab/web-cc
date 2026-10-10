// app/admin/jobs/components/JobForm.tsx
"use client";

import Link from "next/link";
import { useFormStatus } from "react-dom";
import ImageUpload from "./ImageUpload";
import { deadlineToInput } from "@/lib/jobs";

type Job = {
  id: string;
  Timestamp: Date;
  company: string;
  position: string;
  location: string | null;
  type: string;
  salary: string | null;
  vacancy: string | null;
  workMode: string | null;
  description: string;
  responsibilities: string | null;
  requirements: string | null;
  skills: string;
  recruitingUrl: string | null;
  recruiterMail: string | null;
  companyImage: string;
  deadline: Date | null;
};

interface JobFormProps {
  job?: Job;
  action: (formData: FormData) => Promise<void>;
  // Only shown when the database has a deadline column
  showDeadline?: boolean;
}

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

// Converts a stored JSON array string back to a display-friendly string.
// JSON array → joined by separator | plain text → returned as-is
// This is needed for the edit form so admins see clean text, not raw JSON.
function parseForDisplay(
  value: string | null | undefined,
  separator: string
): string {
  if (!value) return "";
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed.join(separator);
    return value;
  } catch {
    return value;
  }
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover disabled:opacity-50 transition-colors"
    >
      {pending ? "Saving..." : "Save Job"}
    </button>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
      {children}
    </h2>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-error ml-1">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

const inputClass =
  "w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow";

export default function JobForm({ job, action, showDeadline = false }: JobFormProps) {
  return (
    <form action={action} className="space-y-8">
      {/* ── Section 1: Company ── */}
      <div>
        <SectionHeading>Company Information</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Company Name" required>
            <input
              type="text"
              name="company"
              defaultValue={job?.company}
              required
              placeholder="e.g. Grameenphone"
              className={inputClass}
            />
          </Field>

          <Field label="Position / Role" required>
            <input
              type="text"
              name="position"
              defaultValue={job?.position}
              required
              placeholder="e.g. Software Engineer"
              className={inputClass}
            />
          </Field>

          <Field
            label="Company Logo"
            required
            hint="Upload the logo. It is stored on our own image host, so it never breaks when another website changes."
          >
            <ImageUpload
              name="companyImage"
              defaultValue={job?.companyImage}
              folder="/cc-web/company-logos"
              required
              aspectSquare
            />
          </Field>
        </div>
      </div>

      {/* ── Section 2: Job Details ── */}
      <div>
        <SectionHeading>Job Details</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Job Type" required>
            <select
              name="type"
              defaultValue={job?.type ?? JobType.full_time}
              required
              className={inputClass}
            >
              <option value={JobType.full_time}>Full Time</option>
              <option value={JobType.part_time}>Part Time</option>
              <option value={JobType.internship}>Internship</option>
              <option value={JobType.contract}>Contract</option>
            </select>
          </Field>

          <Field label="Work Mode" hint="Leave blank if not applicable">
            <select
              name="workMode"
              defaultValue={job?.workMode ?? ""}
              className={inputClass}
            >
              <option value="">— Not specified —</option>
              <option value={WorkMode.onsite}>Onsite</option>
              <option value={WorkMode.hybrid}>Hybrid</option>
              <option value={WorkMode.remote}>Remote</option>
            </select>
          </Field>

          <Field label="Location" hint="Leave blank if not applicable">
            <input
              type="text"
              name="location"
              defaultValue={job?.location ?? ""}
              placeholder="e.g. Dhaka, Bangladesh"
              className={inputClass}
            />
          </Field>

          <Field label="Salary" hint="Optional — visible to applicants">
            <input
              type="text"
              name="salary"
              defaultValue={job?.salary ?? ""}
              placeholder="e.g. 30,000 – 50,000 BDT"
              className={inputClass}
            />
          </Field>

          {showDeadline && (
          <Field
            label="Application Deadline"
            hint="Last day to apply, in Bangladesh time (the end of that day). The job is hidden from the list after this date. Leave empty if there is no known deadline."
          >
            <input
              type="date"
              name="deadline"
              defaultValue={deadlineToInput(job?.deadline)}
              className={inputClass}
            />
          </Field>
          )}

          <Field label="Vacancy" hint="Number of open positions">
            <input
              type="text"
              name="vacancy"
              defaultValue={job?.vacancy ?? ""}
              placeholder="e.g. 3"
              className={inputClass}
            />
          </Field>
        </div>
      </div>

      {/* ── Section 3: Description ── */}
      <div>
        <SectionHeading>Job Description</SectionHeading>
        <Field
          label="Description"
          required
          hint="A short overview of the role shown at the top of the job listing"
        >
          <textarea
            name="description"
            defaultValue={job?.description}
            required
            rows={4}
            placeholder="Describe the role in 2–3 sentences..."
            className={inputClass}
          />
        </Field>
      </div>

      {/* ── Section 4: Responsibilities & Requirements ── */}
      <div>
        <SectionHeading>Responsibilities &amp; Requirements</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Key Responsibilities"
            hint="One item per line — each line becomes a bullet point"
          >
            <textarea
              name="responsibilities"
              defaultValue={parseForDisplay(job?.responsibilities, "\n")}
              rows={6}
              placeholder={"Manage day-to-day operations\nCoordinate with cross-functional teams\nPrepare weekly reports"}
              className={inputClass}
            />
          </Field>

          <Field
            label="Qualifications &amp; Requirements"
            hint="One item per line — each line becomes a bullet point"
          >
            <textarea
              name="requirements"
              defaultValue={parseForDisplay(job?.requirements, "\n")}
              rows={6}
              placeholder={"Bachelor's degree in any discipline\n1–2 years of relevant experience\nStrong communication skills"}
              className={inputClass}
            />
          </Field>
        </div>
      </div>

      {/* ── Section 5: Skills ── */}
      <div>
        <SectionHeading>Skills</SectionHeading>
        <Field
          label="Required Skills"
          required
          hint="Comma-separated — e.g. Python, SQL, Excel, Power BI"
        >
          <textarea
            name="skills"
            defaultValue={parseForDisplay(job?.skills, ", ")}
            required
            rows={3}
            placeholder="Python, SQL, Excel, Communication"
            className={inputClass}
          />
        </Field>
      </div>

      {/* ── Section 6: Application ── */}
      <div>
        <SectionHeading>Application</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Apply Link"
            hint="External URL where applicants submit their application"
          >
            <input
              type="url"
              name="recruitingUrl"
              defaultValue={job?.recruitingUrl ?? ""}
              placeholder="https://..."
              className={inputClass}
            />
          </Field>

          <Field
            label="Recruiter Email"
            hint="Shown as a copyable email on the job page"
          >
            <input
              type="email"
              name="recruiterMail"
              defaultValue={job?.recruiterMail ?? ""}
              placeholder="recruiter@company.com"
              className={inputClass}
            />
          </Field>
        </div>
      </div>

      {/* ── Actions ── */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <SubmitButton />
        <Link
          href="/admin/jobs"
          className="px-6 py-2.5 bg-gray-100 text-gray-600 rounded-lg font-medium hover:bg-gray-200 text-sm transition-colors"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
