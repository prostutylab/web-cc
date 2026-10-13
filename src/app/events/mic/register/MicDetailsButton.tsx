"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

// A "Details" button that opens the event information in a popup. Uses the
// native <dialog>, which gives Escape-to-close and keyboard focus handling.
export default function MicDetailsButton({
  children,
}: {
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Stop the page behind the popup from scrolling while it is open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const unlock = () => {
      document.body.style.overflow = "";
    };
    dialog.addEventListener("close", unlock);
    return () => {
      dialog.removeEventListener("close", unlock);
      unlock();
    };
  }, []);

  const open = () => {
    document.body.style.overflow = "hidden";
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="inline-flex items-center justify-center rounded-lg border-2 border-primary px-8 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-white cursor-pointer"
      >
        Details
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="mic-details-title"
        onClick={(e) => {
          // Clicking the dark backdrop (the dialog element itself) closes it
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto w-[calc(100%-1.5rem)] max-w-4xl rounded-xl bg-surface p-0 text-left backdrop:bg-black/60"
      >
        <div className="max-h-[90vh] overflow-y-auto overscroll-contain p-5 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <h2
              id="mic-details-title"
              className="text-xl sm:text-2xl font-bold text-heading"
            >
              About MIC
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close details"
              className="rounded-md p-2 text-muted hover:bg-surface-subtle hover:text-heading cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
