"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, X, FileText, CheckCircle } from "lucide-react";

const BUP_DEPARTMENTS = [
  "Department of Business Administration - General",
  "Department of Business Administration in Finance & Banking",
  "Department of Business Administration in Accounting & Information Systems",
  "Department of Business Administration in Management Studies",
  "Department of Business Administration in Marketing",
  "Department of Economics",
  "Department of English",
  "Department of Public Administration",
  "Department of Sociology",
  "Department of Development Studies",
  "Department of Disaster Management & Resilience (DMR)",
  "Department of Information and Communication Technology (ICT)",
  "Department of Computer Science and Engineering (CSE)",
  "Environmental Science",
  "Department of International Relations (IR)",
  "Department of Law",
  "Department of Mass Communication & Journalism (MC&J)",
  "Department of Peace, Conflict & Human Rights (PCHR)",
];

const BATCH_OPTIONS = ["2026", "2025", "2024", "2023", "2022", "2021", "2020"];

const YEAR_OPTIONS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Masters / Post-Graduate",
];

const CAREER_INTEREST_OPTIONS = [
  "Banking & Finance",
  "Marketing & Branding",
  "Human Resources",
  "Information Technology",
  "Consulting",
  "Supply Chain & Logistics",
  "Entrepreneurship / Startup",
  "Public Sector / NGO",
  "Research & Academia",
  "Media & Communications",
  "Law & Compliance",
  "Development & Social Work",
  "Policy & Governance",
  "Journalism & Content",
  "Engineering & Technology",
  "Other",
];

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  universityId: string;
  department: string;
  yearOfStudy: string;
  batch: string;
  cgpa: string;
  skills: string;
  linkedinUrl: string;
  eca: string;
}

interface FormErrors {
  [key: string]: string;
}

const inputCls = (error?: string) =>
  [
    "w-full px-4 py-3 border rounded-xl text-gray-800 placeholder-gray-400 text-sm",
    "focus:outline-none focus:ring-2 focus:ring-[#1877f2]/30 focus:border-[#1877f2] transition-colors bg-white",
    error ? "border-red-400 bg-red-50/30" : "border-gray-300",
  ].join(" ");

function Field({
  label,
  required,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#0b2630] mb-1.5">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-8 h-8 rounded-full bg-[#1877f2] text-white text-sm font-bold flex items-center justify-center shrink-0">
        {number}
      </div>
      <h3 className="text-lg font-bold text-[#0b2630]">{title}</h3>
    </div>
  );
}

export default function CvBankForm() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    universityId: "",
    department: "",
    yearOfStudy: "",
    batch: "",
    cgpa: "",
    skills: "",
    linkedinUrl: "",
    eca: "",
  });
  const [careerInterests, setCareerInterests] = useState<string[]>([]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvUrl, setCvUrl] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [globalError, setGlobalError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) {
      containerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [submitted]);

  const set = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const toggleInterest = (interest: string) => {
    setCareerInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest],
    );
    setErrors((prev) => ({ ...prev, careerInterests: "" }));
  };

  const handleFileChange = async (file: File | null) => {
    if (!file) return;
    setUploadError("");

    if (file.type !== "application/pdf") {
      setUploadError("Only PDF files are allowed.");
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      setUploadError("File must be smaller than 1MB.");
      return;
    }

    setCvFile(file);
    setUploading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      fd.append("fileName", `${Date.now()}_${safeName}`);

      const res = await fetch("/api/cvbank/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();

      if (!res.ok) {
        setUploadError(data.error || "Upload failed.");
        setCvFile(null);
      } else {
        setCvUrl(data.url);
      }
    } catch {
      setUploadError("Upload failed. Please try again.");
      setCvFile(null);
    } finally {
      setUploading(false);
    }
  };

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.fullName.trim()) errs.fullName = "Full name is required.";
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address.";
    if (!form.phone.trim()) errs.phone = "Phone number is required.";
    else if (form.phone.trim().length < 9)
      errs.phone = "Phone number must be at least 9 characters.";
    if (!form.universityId.trim())
      errs.universityId = "University ID is required.";
    else if (form.universityId.trim().length < 9)
      errs.universityId = "University ID must be at least 9 characters.";
    if (!form.department) errs.department = "Please select your department.";
    if (!form.yearOfStudy)
      errs.yearOfStudy = "Please select your year of study.";
    if (!form.batch.trim()) errs.batch = "Batch / session is required.";
    if (careerInterests.length === 0)
      errs.careerInterests = "Select at least one career interest.";
    if (!cvUrl) errs.cv = "Please upload your CV (PDF, max 1MB).";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/cvbank/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          skills: form.skills.trim() ? [form.skills.trim()] : [],
          careerInterests,
          eca: form.eca.trim() || null,
          cvUrl,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setGlobalError(data.error || "Submission failed. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setGlobalError("An unexpected error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        ref={containerRef}
        className="bg-white rounded-2xl shadow-lg p-12 text-center flex flex-col items-center gap-5 border border-gray-100"
      >
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-[#0b2630]">CV Submitted!</h2>
        <p className="text-gray-600 max-w-md leading-relaxed">
          Thank you! Your CV is now part of the BUP Career Club Talent Hub.
          Verified recruiters in our network will be able to discover your
          profile. We&apos;ll be in touch if there&apos;s a match.
        </p>
      </div>
    );
  }

  return (
    <form
      id="submit-form"
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
      noValidate
    >
      {/* ── 1. Personal Information ── */}
      <div className="px-8 pt-8 pb-6">
        <SectionHeader number="1" title="Personal Information" />
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Full Name" required error={errors.fullName}>
            <input
              type="text"
              placeholder="e.g. Farhan Ahmed"
              value={form.fullName}
              onChange={(e) => set("fullName", e.target.value)}
              className={inputCls(errors.fullName)}
            />
          </Field>
          <Field label="Email Address" required error={errors.email}>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              className={inputCls(errors.email)}
            />
          </Field>
          <Field label="Phone Number" required error={errors.phone}>
            <input
              type="tel"
              placeholder="01XXXXXXXXX"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              className={inputCls(errors.phone)}
            />
          </Field>
          <Field label="University ID" required error={errors.universityId}>
            <input
              type="text"
              placeholder="e.g. 24XXXXXXX"
              value={form.universityId}
              onChange={(e) => set("universityId", e.target.value)}
              className={inputCls(errors.universityId)}
            />
          </Field>
          <Field
            label="CGPA"
            error={errors.cgpa}
            hint="Optional - e.g. 3.25 / 3.75"
          >
            <input
              type="text"
              placeholder="e.g. 3.75 / 4.00"
              value={form.cgpa}
              onChange={(e) => set("cgpa", e.target.value)}
              className={inputCls(errors.cgpa)}
            />
          </Field>
        </div>
      </div>

      <div className="mx-8 border-t border-gray-100" />

      {/* ── 2. Academic Information ── */}
      <div className="px-8 py-6">
        <SectionHeader number="2" title="Academic Information" />
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <Field label="Department" required error={errors.department}>
              <select
                value={form.department}
                onChange={(e) => set("department", e.target.value)}
                className={inputCls(errors.department)}
              >
                <option value="">Select your department</option>
                {BUP_DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Year of Study" required error={errors.yearOfStudy}>
            <select
              value={form.yearOfStudy}
              onChange={(e) => set("yearOfStudy", e.target.value)}
              className={inputCls(errors.yearOfStudy)}
            >
              <option value="">Select year</option>
              {YEAR_OPTIONS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Batch / Session" required error={errors.batch}>
            <select
              value={form.batch}
              onChange={(e) => set("batch", e.target.value)}
              className={inputCls(errors.batch)}
            >
              <option value="">Select batch / session</option>
              {BATCH_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      <div className="mx-8 border-t border-gray-100" />

      {/* ── 3. Professional Profile ── */}
      <div className="px-8 py-6">
        <SectionHeader number="3" title="Professional Profile" />

        {/* Career Interests — scrollable checkbox listbox */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-[#0b2630] mb-1.5">
            Career Interests<span className="ml-0.5 text-red-500">*</span>
            <span className="ml-2 text-xs font-normal text-gray-400">
              Select all that apply
            </span>
          </label>
          <div
            className={[
              "border rounded-xl overflow-y-auto bg-white",
              errors.careerInterests ? "border-red-400" : "border-gray-300",
            ].join(" ")}
            style={{ maxHeight: "180px" }}
          >
            {CAREER_INTEREST_OPTIONS.map((interest, idx) => {
              const active = careerInterests.includes(interest);
              return (
                <label
                  key={interest}
                  className={[
                    "flex items-center gap-3 px-4 py-2.5 cursor-pointer select-none transition-colors text-sm",
                    idx !== CAREER_INTEREST_OPTIONS.length - 1
                      ? "border-b border-gray-100"
                      : "",
                    active ? "bg-blue-50" : "hover:bg-gray-50",
                  ].join(" ")}
                >
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggleInterest(interest)}
                    className="w-4 h-4 rounded accent-[#1877f2] shrink-0"
                  />
                  <span
                    className={
                      active ? "text-[#1877f2] font-medium" : "text-gray-700"
                    }
                  >
                    {interest}
                  </span>
                </label>
              );
            })}
          </div>
          {errors.careerInterests && (
            <p className="text-xs text-red-500 mt-1">
              {errors.careerInterests}
            </p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <Field
            label="Skills"
            error={errors.skills}
            hint="e.g. Microsoft Excel, Python, Canva, Public Speaking"
          >
            <input
              type="text"
              placeholder="List your key skills, separated by commas"
              value={form.skills}
              onChange={(e) => set("skills", e.target.value)}
              className={inputCls(errors.skills)}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field
              label="LinkedIn URL"
              error={errors.linkedinUrl}
              hint="Optional but recommended by recruiters"
            >
              <input
                type="url"
                placeholder="https://linkedin.com/in/yourname"
                value={form.linkedinUrl}
                onChange={(e) => set("linkedinUrl", e.target.value)}
                className={inputCls(errors.linkedinUrl)}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field
              label="Extra-Curricular Activities (ECA)"
              error={errors.eca}
              hint={`Optional — max 100 words (${form.eca.trim() ? form.eca.trim().split(/\s+/).filter(Boolean).length : 0}/100)`}
            >
              <textarea
                rows={4}
                placeholder="Briefly describe your extra-curricular activities, club memberships, volunteer work, etc."
                value={form.eca}
                onChange={(e) => {
                  const words = e.target.value
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean);
                  if (
                    words.length <= 100 ||
                    e.target.value.length < form.eca.length
                  ) {
                    set("eca", e.target.value);
                  }
                }}
                className={inputCls(errors.eca) + " resize-none"}
              />
            </Field>
          </div>
        </div>
      </div>

      <div className="mx-8 border-t border-gray-100" />

      {/* ── 4. CV Upload ── */}
      <div className="px-8 py-6">
        <SectionHeader number="4" title="Upload Your CV" />

        {!cvFile ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files[0];
              if (f) handleFileChange(f);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) =>
              e.key === "Enter" && fileInputRef.current?.click()
            }
            className={[
              "flex flex-col items-center justify-center gap-3 border-2 border-dashed cursor-pointer rounded-xl p-10",
              "transition-colors hover:border-[#1877f2] hover:bg-blue-50/30",
              errors.cv
                ? "border-red-400 bg-red-50/30"
                : "border-gray-300 bg-gray-50",
            ].join(" ")}
          >
            <div className="w-14 h-14 rounded-full bg-[#1877f2]/10 flex items-center justify-center">
              <Upload size={24} className="text-[#1877f2]" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-[#0b2630] text-sm">
                Click to upload or drag &amp; drop
              </p>
              <p className="text-gray-400 text-xs mt-1">PDF only · Max 1MB</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50">
            <div className="w-12 h-12 rounded-full bg-[#1877f2]/10 flex items-center justify-center shrink-0">
              {uploading ? (
                <div className="w-5 h-5 rounded-full border-2 border-[#1877f2] border-t-transparent animate-spin" />
              ) : (
                <FileText size={22} className="text-[#1877f2]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#0b2630] truncate">
                {cvFile.name}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                {uploading
                  ? "Uploading…"
                  : cvUrl
                    ? "Uploaded successfully"
                    : "Processing…"}
              </p>
            </div>
            {!uploading && (
              <button
                type="button"
                onClick={() => {
                  setCvFile(null);
                  setCvUrl("");
                  setUploadError("");
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="p-1.5 rounded-full hover:bg-gray-200 transition-colors"
              >
                <X size={16} className="text-gray-400" />
              </button>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
        />

        {(errors.cv || uploadError) && (
          <p className="text-xs text-red-500 mt-2">
            {errors.cv || uploadError}
          </p>
        )}
      </div>

      {/* ── Submit ── */}
      <div className="px-8 pb-8">
        {globalError && (
          <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm font-medium text-red-600">
            {globalError}
          </div>
        )}
        <button
          type="submit"
          disabled={submitting || uploading}
          className="w-full py-4 bg-[#1877f2] hover:bg-[#1456c4] text-white font-bold text-lg rounded-xl transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? "Submitting…" : "Submit"}
        </button>
        <p className="text-center text-xs text-gray-400 mt-4">
          By submitting, you agree to have your CV shared with verified
          recruiters in the BUP Career Club network.
        </p>
      </div>
    </form>
  );
}
