"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

// Countdown for an event that has not finished. Before the start it counts
// down to the start; during the event it counts down to the end. After the end
// it renders nothing: the event page shows a recap instead (see the fest page).
export default function CountdownTimer({
  startDate,
  endDate,
  eventName,
}: {
  startDate: string;
  endDate: string;
  eventName: string;
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Not mounted yet: render nothing so server and client HTML match.
  if (now === null) return null;

  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  if (now > end) return null;

  const ongoing = now >= start;
  const target = ongoing ? end : start;
  const total = Math.max(0, Math.floor((target - now) / 1000));
  const units = [
    { label: "Days", value: Math.floor(total / 86400) },
    { label: "Hours", value: Math.floor((total % 86400) / 3600) },
    { label: "Mins", value: Math.floor((total % 3600) / 60) },
    { label: "Secs", value: total % 60 },
  ];

  return (
    <div
      className={cn(
        "on-dark mx-auto max-w-4xl rounded-2xl p-6 text-center text-white shadow-2xl sm:p-10",
        ongoing
          ? "bg-success"
          : "bg-gradient-to-br from-primary via-primary to-secondary-light"
      )}
    >
      <h2 className="heading-2">
        {ongoing ? `${eventName} is happening now` : `${eventName} starts in`}
      </h2>
      {ongoing && (
        <p className="mt-2 text-white/90">Time left in the event:</p>
      )}
      <div
        className="mt-6 grid grid-cols-4 gap-2 sm:gap-4"
        role="timer"
        aria-label={`${units[0].value} days ${units[1].value} hours ${units[2].value} minutes left`}
      >
        {units.map((unit) => (
          <div key={unit.label}>
            <div className="rounded-xl bg-black/25 px-1 py-4 text-3xl font-bold tabular-nums sm:px-4 sm:py-6 sm:text-5xl lg:text-6xl">
              {String(unit.value).padStart(2, "0")}
            </div>
            <div className="mt-2 text-xs font-medium text-white/90 sm:text-base">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
