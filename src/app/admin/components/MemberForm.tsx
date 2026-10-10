// app/admin/members/components/MemberForm.tsx
"use client";

import Link from "next/link";
import { useFormStatus } from "react-dom";
import ImageUpload from "./ImageUpload";

type Member = {
  id: string;
  name: string;
  designation: string | null;
  facebookUrl: string | null;
  linkedinUrl: string | null;
  imageUrl: string;
  batch: number;
  status: string;
  panel: string;
  currentCompany?: string | null;
  currentRole?: string | null;
};

interface MemberFormProps {
  member?: Member;
  action: (formData: FormData) => Promise<void>;
  // Only shown when the database has the alumni company and role columns
  showWork?: boolean;
}

const Panel = {
  executive: "executive",
  sub_executive: "sub_executive",
  executive_member: "executive_member",
  general_member: "general_member",
  advisory: "advisory",
} as const;

const Status = {
  current: "current",
  alumni: "alumni",
} as const;

const inputClass =
  "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover disabled:opacity-50 text-sm font-semibold transition-colors"
    >
      {pending ? "Saving…" : "Save Member"}
    </button>
  );
}

export default function MemberForm({ member, action, showWork = false }: MemberFormProps) {
  return (
    <form action={action} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Name *
          </label>
          <input
            type="text"
            name="name"
            defaultValue={member?.name}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Designation
          </label>
          <input
            type="text"
            name="designation"
            defaultValue={member?.designation ?? ""}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Batch *
          </label>
          <input
            type="number"
            name="batch"
            defaultValue={member?.batch}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Panel *
          </label>
          <select
            name="panel"
            defaultValue={member?.panel}
            required
            className={inputClass}
          >
            <option value={Panel.executive}>Executive</option>
            <option value={Panel.sub_executive}>Sub Executive</option>
            <option value={Panel.executive_member}>Executive Member</option>
            <option value={Panel.general_member}>General Member</option>
            <option value={Panel.advisory}>Advisory</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status *
          </label>
          <select
            name="status"
            defaultValue={member?.status}
            required
            className={inputClass}
          >
            <option value={Status.current}>Current</option>
            <option value={Status.alumni}>Alumni</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Facebook URL
          </label>
          <input
            type="url"
            name="facebookUrl"
            defaultValue={member?.facebookUrl ?? ""}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn URL
          </label>
          <input
            type="url"
            name="linkedinUrl"
            defaultValue={member?.linkedinUrl ?? ""}
            className={inputClass}
          />
        </div>

        {showWork && (
          <>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Current Company (alumni only)
          </label>
          <input
            type="text"
            name="currentCompany"
            maxLength={120}
            defaultValue={member?.currentCompany ?? ""}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-gray-500">
            Shown on the alumni page. Fill in only if the person agreed to it.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Current Role (alumni only)
          </label>
          <input
            type="text"
            name="currentRole"
            maxLength={120}
            defaultValue={member?.currentRole ?? ""}
            className={inputClass}
          />
        </div>
          </>
        )}
      </div>

      {/* Photo upload — spans full width */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Member Photo *
        </label>
        <ImageUpload
          name="imageUrl"
          defaultValue={member?.imageUrl}
          folder="/cc-web/members"
          required
          hint="Square photos work best (1:1). Auto-converted to WebP."
        />
      </div>

      <div className="flex gap-4 pt-2">
        <SubmitButton />
        <Link
          href="/admin/members"
          className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 text-sm font-medium transition-colors"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
