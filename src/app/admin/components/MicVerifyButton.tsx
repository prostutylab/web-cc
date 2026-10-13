"use client";

import { useState } from "react";
import { confirmMicRegistration } from "../mic-registrations/actions";

// Confirming is final: once a registration is confirmed (and its email sent)
// there is no button at all.
export default function MicVerifyButton({
  id,
  verified,
  email,
}: {
  id: string;
  verified: boolean;
  email: string;
}) {
  const [isPending, setIsPending] = useState(false);

  if (verified) return null;

  const handleClick = async () => {
    const message = `Confirm this registration and email ${email}?\n\nThis cannot be undone. Make sure the bKash transaction ID and amount match.`;
    if (!confirm(message)) return;

    setIsPending(true);
    try {
      const result = await confirmMicRegistration(id);
      if (result.emailError) {
        alert(
          `The email to ${email} could not be sent, so the registration was NOT confirmed:\n\n${result.emailError}\n\nFix the problem and click Confirm again.`
        );
      }
    } catch {
      alert("Failed to confirm registration");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 text-xs"
    >
      {isPending ? "Sending email..." : "Confirm"}
    </button>
  );
}
