"use client";

import { Trash2 } from "lucide-react";
import { deleteAffiliation } from "./actions";

export default function DeleteAffiliationButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  const handleDelete = async () => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    await deleteAffiliation(id);
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="text-red-400 hover:text-red-600 transition-colors"
      title="Delete"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
