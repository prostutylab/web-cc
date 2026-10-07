"use client";

import { useState } from "react";
import { setMicVerified } from "../mic-registrations/actions";

export default function MicVerifyButton({
  id,
  verified,
}: {
  id: string;
  verified: boolean;
}) {
  const [isPending, setIsPending] = useState(false);

  const handleClick = async () => {
    const message = verified
      ? "Mark this registration as pending again?"
      : "Confirm this registration? Make sure the bKash transaction ID and amount match.";
    if (!confirm(message)) return;

    setIsPending(true);
    try {
      await setMicVerified(id, !verified);
    } catch {
      alert("Failed to update registration");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className={`px-3 py-1 text-white rounded disabled:opacity-50 text-xs ${
        verified
          ? "bg-gray-500 hover:bg-gray-600"
          : "bg-green-600 hover:bg-green-700"
      }`}
    >
      {isPending ? "Saving..." : verified ? "Undo" : "Confirm"}
    </button>
  );
}
