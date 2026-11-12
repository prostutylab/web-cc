"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BOARDIN_EXPRESS_FULL_NAME } from "@/content/boardInExpress";

const pad = (n: number) => String(n).padStart(2, "0");

// "12:20 AM, 13 November" in Bangladesh time, whatever the visitor's clock zone.
function formatDeadline(iso: string): string {
  const d = new Date(iso);
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
  const day = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
  }).format(d);
  return `${time}, ${day}`;
}

export function ClosedPanel() {
  return (
    <section className="bx-panel text-center">
      <h2 className="font-heading text-2xl font-bold text-white">
        This train has left the station
      </h2>
      <p className="mx-auto mt-3 max-w-md text-on-dark-muted">
        Registration for {BOARDIN_EXPRESS_FULL_NAME} has closed. Follow BUP
        Career Club for the next departure.
      </p>
      <Link href="/events" className="bx-btn-primary mt-6">
        See all events
      </Link>
    </section>
  );
}

// Shows a live countdown to the closing time above the form, and swaps the
// form for the "closed" panel the second time runs out. The server checks
// the same deadline, so a late submission is refused even if this is bypassed.
export default function RegistrationGate({
  closesAt,
  children,
}: {
  closesAt: string;
  children: React.ReactNode;
}) {
  const end = new Date(closesAt).getTime();
  const [left, setLeft] = useState(() => Math.max(0, end - Date.now()));

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [end]);

  if (left <= 0) return <ClosedPanel />;

  const total = Math.floor(left / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const urgent = total < 15 * 60;

  return (
    <>
      <div
        className={`bx-panel mb-6 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left ${
          urgent ? "border-error/60" : ""
        }`}
      >
        <div>
          <p className="text-micro font-semibold uppercase tracking-[0.2em] text-primary-light">
            Last call
          </p>
          <p className="mt-1 text-sm text-white">
            Registration portal closes in
          </p>
        </div>
        <div
          className="flex items-end gap-1.5 font-mono"
          suppressHydrationWarning
        >
          {[
            [h, "Hours"],
            [m, "Min"],
            [s, "Sec"],
          ].map(([value, label], i) => (
            <div key={label as string} className="flex items-end gap-1.5">
              {i > 0 && (
                <span className="pb-5 text-xl font-bold text-primary-light">
                  :
                </span>
              )}
              <div className="flex flex-col items-center">
                <span
                  suppressHydrationWarning
                  className="min-w-[2.75rem] rounded-[var(--radius-md)] border border-primary-light/40 bg-ink/70 px-2 py-1.5 text-2xl font-bold tabular-nums text-white"
                >
                  {pad(value as number)}
                </span>
                <span className="mt-1 text-micro uppercase tracking-wider text-on-dark-muted">
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {urgent ? `Less than ${m + 1} minutes left to register.` : ""}
        </p>
      </div>
      {children}
    </>
  );
}
