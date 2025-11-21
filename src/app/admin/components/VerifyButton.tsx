// app/admin/registrations/components/VerifyButton.tsx
"use client";

import { verifyRegistration } from "../registrations/actions";
import { useState } from "react";

export default function VerifyButton({ id }: { id: string }) {
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async () => {
    if (!confirm("Are you sure you want to verify this registration?")) {
      return;
    }

    setIsVerifying(true);
    try {
      await verifyRegistration(id);
    } catch  {
      alert("Failed to verify registration");
      setIsVerifying(false);
    }
  };

  return (
    <button
      onClick={handleVerify}
      disabled={isVerifying}
      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 text-xs"
    >
      {isVerifying ? "Verifying..." : "Verify"}
    </button>
  );
}


