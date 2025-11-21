'use client'
import { deleteJob } from "../jobs/actions";
import { useState } from "react";

export default function DeleteJobButton({
  id,
  position,
}: {
  id: string;
  position: string;
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (
      !confirm(
        `Are you sure you want to delete the job posting for ${position}?`
      )
    ) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteJob(id);
    } catch  {
      alert("Failed to delete job");
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50 text-sm"
    >
      {isDeleting ? "Deleting..." : "Delete"}
    </button>
  );
}
