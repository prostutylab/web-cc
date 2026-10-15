"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { confirmMicRegistration } from "../mic-registrations/actions";

type Phase = "confirm" | "saving" | "error";

// Confirming is final: once a registration is confirmed there is no button at
// all. The popup replaces the browser's confirm()/alert().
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
  // The popup is rendered under <body> (not inside the table cell, whose
  // whitespace-nowrap and spacing styles would otherwise leak into it), so it
  // can only be created once we are in the browser.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Escape must not close the popup while the change is being saved.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      if (phase === "saving") e.preventDefault();
    };
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [phase, mounted]);

  if (verified) return null;

  const open = () => {
    setPhase("confirm");
    dialogRef.current?.showModal();
  };
  const close = () => {
    if (phase !== "saving") dialogRef.current?.close();
  };

  const handleConfirm = async () => {
    setPhase("saving");
    try {
      await confirmMicRegistration(id);
      // On success the page refreshes, the row turns confirmed and this
      // component (and its popup) goes away.
    } catch {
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
                  {phase === "saving" ? (
                    <Loader2
                      className="h-7 w-7 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  )}
                </div>
              )}

              <h2
                id={`mic-confirm-title-${id}`}
                className="text-center text-xl font-bold text-gray-900"
              >
                {phase === "error"
                  ? "Could not confirm"
                  : phase === "saving"
                    ? "Confirming..."
                    : "Confirm registration?"}
              </h2>

              {phase === "error" ? (
                <p className="mt-3 text-center text-sm text-gray-600">
                  Something went wrong, so the registration was{" "}
                  <strong>not</strong> confirmed. Please try again.
                </p>
              ) : (
                <>
                  <p className="mt-3 text-center text-sm text-gray-600">
                    Check the payment details below. Confirming cannot be
                    undone.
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
                  disabled={phase === "saving"}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  {phase === "error" ? "Close" : "Cancel"}
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={phase === "saving"}
                  className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60"
                >
                  {phase === "saving"
                    ? "Saving..."
                    : phase === "error"
                      ? "Try again"
                      : "Confirm"}
                </button>
              </div>
            </div>
          </dialog>,
          document.body
        )}
    </>
  );
}
