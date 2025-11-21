// app/admin/members/components/DeleteMemberButton.tsx
"use client";

import { deleteMember } from "../members/actions";
import { useState } from "react";

export default function DeleteMemberButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteMember(id);
    } catch {
      alert("Failed to delete member");
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="text-red-600 hover:text-red-900 disabled:opacity-50"
    >
      {isDeleting ? "Deleting..." : "Delete"}
    </button>
  );
}
