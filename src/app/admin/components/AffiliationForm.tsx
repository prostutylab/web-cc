"use client";

import { useState, useTransition } from "react";
import ImageUpload from "./ImageUpload";
import RichTextEditor from "./RichTextEditor";

interface AffiliationFormProps {
  action: (formData: FormData) => Promise<void>;
  defaultValues?: {
    name?: string;
    slug?: string;
    logoUrl?: string;
    website?: string;
    category?: string;
    tier?: string;
    tags?: string[];
    seoTitle?: string;
    seoDescription?: string;
    /** HTML string from Tiptap */
    content?: string;
  };
  submitLabel?: string;
  // Only shown when the database has the partnership level column
  showTier?: boolean;
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";
const inputClass =
  "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow";
const hintClass = "mt-1 text-xs text-gray-400";

export default function AffiliationForm({
  action,
  defaultValues = {},
  submitLabel = "Save",
  showTier = false,
}: AffiliationFormProps) {
  const [isPending, startTransition] = useTransition();
  const [slugValue, setSlugValue] = useState(defaultValues.slug ?? "");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Auto-fill slug only when creating (no existing slug)
    if (!defaultValues.slug) {
      setSlugValue(toSlug(e.target.value));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => action(formData));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* ── Basic Info ── */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-base font-bold text-gray-800 mb-5">
          Basic Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <label className={labelClass}>Company Name *</label>
            <input
              name="name"
              type="text"
              required
              defaultValue={defaultValues.name}
              onChange={handleNameChange}
              placeholder="e.g. The City Bank"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>URL Slug *</label>
            <input
              name="slug"
              type="text"
              required
              value={slugValue}
              onChange={(e) => setSlugValue(e.target.value)}
              placeholder="e.g. the-city-bank"
              className={inputClass}
            />
            <p className={hintClass}>
              Public URL:{" "}
              <code className="text-blue-600">
                /companies/{slugValue || "…"}
              </code>
            </p>
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <input
              name="category"
              type="text"
              defaultValue={defaultValues.category ?? ""}
              placeholder="e.g. Banking, Telecom, FMCG"
              className={inputClass}
            />
          </div>

          {showTier && (
          <div>
            <label className={labelClass}>Partnership Level</label>
            <select
              name="tier"
              defaultValue={defaultValues.tier || "partner"}
              className={inputClass}
            >
              <option value="title">Title Sponsor</option>
              <option value="signature">Signature Partner</option>
              <option value="partner">Partner Organisation</option>
            </select>
          </div>
          )}

          <div className="sm:col-span-2">
            <label className={labelClass}>Website URL</label>
            <input
              name="website"
              type="url"
              defaultValue={defaultValues.website ?? ""}
              placeholder="https://example.com"
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* ── Logo ── */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-base font-bold text-gray-800 mb-5">
          Company Logo
        </h2>
        <ImageUpload
          name="logoUrl"
          defaultValue={defaultValues.logoUrl}
          folder="/cc-web/affiliations"
          required
          aspectSquare
          hint="Square logos (1:1) look best. Uploaded and auto-converted to WebP."
        />
      </section>

      {/* ── Article Content ── */}
      <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-base font-bold text-gray-800 mb-1">
            Article Content
          </h2>
          <p className="text-sm text-gray-400">
            Write the company profile article. Select text to get the floating
            formatting toolbar, or use the toolbar at the top of the editor.
          </p>
        </div>
        <RichTextEditor
          name="content"
          defaultValue={defaultValues.content ?? ""}
          placeholder="Write an introduction about the company here…&#10;&#10;Use headings, bold, links, lists, and more."
          minHeight={380}
        />
      </section>

      {/* ── Tags ── */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-base font-bold text-gray-800 mb-5">Tags</h2>
        <label className={labelClass}>Tags (comma-separated)</label>
        <input
          name="tags"
          type="text"
          defaultValue={(defaultValues.tags ?? []).join(", ")}
          placeholder="banking, finance, credit card, loan"
          className={inputClass}
        />
        <p className={hintClass}>
          Used for SEO keywords and filtering. Separate with commas.
        </p>
      </section>

      {/* ── SEO ── */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-base font-bold text-gray-800 mb-1">
          SEO Settings
        </h2>
        <p className="text-sm text-gray-400 mb-5">
          Controls how this page appears in Google search results.
        </p>
        <div className="space-y-5">
          <div>
            <label className={labelClass}>SEO Title</label>
            <input
              name="seoTitle"
              type="text"
              defaultValue={defaultValues.seoTitle ?? ""}
              placeholder="Defaults to company name if left blank"
              className={inputClass}
            />
            <p className={hintClass}>Recommended: 50–60 characters.</p>
          </div>
          <div>
            <label className={labelClass}>SEO Description</label>
            <textarea
              name="seoDescription"
              rows={3}
              defaultValue={defaultValues.seoDescription ?? ""}
              placeholder="A short description that appears in Google search results…"
              className={`${inputClass} resize-none`}
            />
            <p className={hintClass}>Recommended: 120–160 characters.</p>
          </div>
        </div>
      </section>

      {/* ── Submit ── */}
      <div className="flex justify-end gap-3">
        <a
          href="/admin/affiliations"
          className="px-5 py-2.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </a>
        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors"
        >
          {isPending ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
