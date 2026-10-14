"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, Loader2, MailCheck } from "lucide-react";
import { confirmMicRegistration } from "../mic-registrations/actions";

type Phase = "confirm" | "sending" | "error";

// Confirming is final: once a registration is confirmed (and its email sent)
// there is no button at all. The popup replaces the browser's confirm()/alert().
export default function MicVerifyButton({
  id,
  verified,
  name,
  email,
  amount,
  transactionId,
}: {
  id: string;
  verified: boolean;
  name: string;
  email: string;
  amount: number;
  transactionId: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [phase, setPhase] = useState<Phase>("confirm");
  const [errorMessage, setErrorMessage] = useState("");
  // The popup is rendered under <body> (not inside the table cell, whose
  // whitespace-nowrap and spacing styles would otherwise leak into it), so it
  // can only be created once we are in the browser.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Escape must not close the popup while the email is being sent.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      if (phase === "sending") e.preventDefault();
    };
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [phase, mounted]);

  if (verified) return null;

  const open = () => {
    setPhase("confirm");
    setErrorMessage("");
    dialogRef.current?.showModal();
  };
  const close = () => {
    if (phase !== "sending") dialogRef.current?.close();
  };

  const handleConfirm = async () => {
    setPhase("sending");
    try {
      const result = await confirmMicRegistration(id);
      if (result.emailError) {
        setErrorMessage(result.emailError);
        setPhase("error");
      }
      // On success the page refreshes, the row turns confirmed and this
      // component (and its popup) goes away.
    } catch {
      setErrorMessage(
        "Something went wrong while confirming. Please try again.",
      );
      setPhase("error");
    }
  };

  return (
    <>
      <button
        onClick={open}
        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-xs"
      >
        Confirm
      </button>

      {mounted &&
        createPortal(
          <dialog
            ref={dialogRef}
            aria-labelledby={`mic-confirm-title-${id}`}
            onClick={(e) => {
              if (e.target === dialogRef.current) close();
            }}
            className="m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden whitespace-normal rounded-2xl bg-white p-0 text-left text-gray-900 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
          >
            <div className="p-6 sm:p-8">
              {phase === "error" ? (
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <AlertTriangle className="h-7 w-7" aria-hidden="true" />
                </div>
              ) : (
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                  {phase === "sending" ? (
                    <Loader2
                      className="h-7 w-7 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <MailCheck className="h-7 w-7" aria-hidden="true" />
                  )}
                </div>
              )}

              <h2
                id={`mic-confirm-title-${id}`}
                className="text-center text-xl font-bold text-gray-900"
              >
                {phase === "error"
                  ? "Registration not confirmed"
                  : phase === "sending"
                    ? "Sending confirmation..."
                    : "Confirm registration?"}
              </h2>

              {phase === "error" ? (
                <>
                  <p className="mt-3 text-center text-sm text-gray-600">
                    The email to <strong>{email}</strong> could not be sent, so
                    the registration was <strong>not</strong> confirmed. Fix the
                    problem and try again.
                  </p>
                  <p className="mt-4 break-words rounded-lg bg-red-50 p-3 text-xs text-red-800">
                    {errorMessage}
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-3 text-center text-sm text-gray-600">
                    {phase === "sending"
                      ? "Please wait while the confirmation email is sent."
                      : "Check the payment details below. Confirming emails the participant and cannot be undone."}
                  </p>
                  <dl className="mt-5 divide-y divide-gray-100 rounded-xl border border-gray-200 text-sm">
                    <div className="flex justify-between gap-4 px-4 py-2.5">
                      <dt className="text-gray-500">Name</dt>
                      <dd className="text-right font-medium text-gray-900">
                        {name}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-2.5">
                      <dt className="text-gray-500">Email</dt>
                      <dd className="break-all text-right font-medium text-gray-900">
                        {email}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-2.5">
                      <dt className="text-gray-500">Amount</dt>
                      <dd className="text-right font-bold text-gray-900">
                        ৳{amount}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-2.5">
                      <dt className="text-gray-500">bKash TrxID</dt>
                      <dd className="break-all text-right font-mono font-medium text-gray-900">
                        {transactionId}
                      </dd>
                    </div>
                  </dl>
                </>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  onClick={close}
                  disabled={phase === "sending"}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  {phase === "error" ? "Close" : "Cancel"}
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={phase === "sending"}
                  className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60"
                >
                  {phase === "sending"
                    ? "Sending..."
                    : phase === "error"
                      ? "Try again"
                      : "Confirm & send email"}
                </button>
              </div>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
