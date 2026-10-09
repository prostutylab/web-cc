"use client";

import { useId, useState } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { FEST, formatDayLong } from "@/content/educationFest";

// Day-by-day programme. A day with no schedule entries gets no tab, so the page
// never shows an empty day. Tabs follow the ARIA tabs pattern: arrow keys move
// between them.
export default function ScheduleSection() {
  const days = FEST.days.filter((d) => d.schedule.length > 0);
  const [selected, setSelected] = useState(days[0]?.id);
  const baseId = useId();

  if (days.length === 0) return null;
  const current = days.find((d) => d.id === selected) ?? days[0];

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = days[(index + step + days.length) % days.length];
    setSelected(next.id);
    document.getElementById(`${baseId}-tab-${next.id}`)?.focus();
  };

  return (
    <section
      id="schedule"
      aria-labelledby="fest-schedule-title"
      className="scroll-mt-24 bg-surface-muted py-14 lg:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Programme"
          title="Schedule of the event"
          id="fest-schedule-title"
          align="left"
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div role="tablist" aria-label="Event days" className="space-y-3">
              {days.map((day, index) => {
                const active = day.id === current.id;
                return (
                  <button
                    key={day.id}
                    id={`${baseId}-tab-${day.id}`}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setSelected(day.id)}
                    onKeyDown={(e) => onKeyDown(e, index)}
                    className={cn(
                      "flex min-h-14 w-full items-center gap-4 rounded-xl border-l-4 p-4 text-left transition-colors",
                      active
                        ? "border-primary bg-white shadow-lg"
                        : "border-transparent bg-white/70 hover:bg-white"
                    )}
                  >
                    <span
                      className={cn(
                        "rounded-lg p-2.5",
                        active ? "bg-primary/10 text-primary" : "bg-surface-subtle text-muted"
                      )}
                    >
                      <Calendar className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className={cn("block font-bold", active ? "text-primary" : "text-heading")}>
                        {day.label}: {day.title}
                      </span>
                      <span className="block text-sm text-muted">
                        {formatDayLong(day.isoDate)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="on-dark rounded-xl bg-ink p-5 text-white">
              <h3 className="text-sm font-bold uppercase tracking-wider text-primary-light">
                Venues
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-on-dark-muted">
                {FEST.venues.map((venue) => (
                  <li key={venue} className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-primary-light" aria-hidden="true" />
                    {venue}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${current.id}`}
            tabIndex={0}
            className="lg:col-span-8"
          >
            <h3 className="heading-3 mb-5">{formatDayLong(current.isoDate)}</h3>
            <ol className="space-y-3">
              {current.schedule.map((item, i) => (
                <li
                  key={`${item.time}-${i}`}
                  className={cn(
                    "rounded-xl p-4 shadow-sm sm:p-5",
                    item.highlight ? "border-l-4 border-primary bg-white" : "bg-white/70"
                  )}
                >
                  <div className="flex flex-wrap items-start gap-3">
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                        item.highlight ? "bg-primary/10 text-primary" : "bg-surface-subtle text-body"
                      )}
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.time}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-snug text-heading sm:text-base">
                        {item.title}
                      </p>
                      {item.venue && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                          <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {item.venue}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
