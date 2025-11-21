// app/admin/members/components/MemberForm.tsx
"use client";

import Link from "next/link";
import { useFormStatus } from "react-dom";

// Define types to avoid importing Prisma in client component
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
};

interface MemberFormProps {
  member?: Member;
  action: (formData: FormData) => Promise<void>;
}

// Define enums directly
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

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
    >
      {pending ? "Saving..." : "Save Member"}
    </button>
  );
}

export default function MemberForm({ member, action }: MemberFormProps) {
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
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Designation
          </label>
          <input
            type="text"
            name="designation"
            defaultValue={member?.designation || ""}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Image URL *
          </label>
          <input
            type="url"
            name="imageUrl"
            defaultValue={member?.imageUrl}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            defaultValue={member?.facebookUrl || ""}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn URL
          </label>
          <input
            type="url"
            name="linkedinUrl"
            defaultValue={member?.linkedinUrl || ""}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <SubmitButton />
        <Link
          href="/admin/members"
          className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
