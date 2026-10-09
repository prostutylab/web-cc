import Link from "next/link";
import { Search } from "lucide-react";
import Chip from "@/components/ui/Chip";
import Container from "@/components/ui/Container";
import {
  hasActiveFilters,
  JOB_TYPES,
  jobsHref,
  WORK_MODES,
  type JobsQuery,
} from "@/lib/jobs";
import { formatJobType, formatWorkMode } from "@/utils/jobs";

// Search box for the dark hero. A plain GET form: it works without JavaScript
// and keeps the chip filters that are already selected.
export default function JobsSearch({ query }: { query: JobsQuery }) {
  return (
    <form
      action="/jobs"
      method="get"
      role="search"
      className="mx-auto mt-8 flex max-w-xl gap-2"
    >
      {query.type && <input type="hidden" name="type" value={query.type} />}
      {query.mode && <input type="hidden" name="mode" value={query.mode} />}
      {query.location && (
        <input type="hidden" name="location" value={query.location} />
      )}
      <label htmlFor="jobs-search" className="sr-only">
        Search jobs, companies or skills
      </label>
      <input
        id="jobs-search"
        type="search"
        name="q"
        defaultValue={query.q}
        maxLength={100}
        placeholder="Search jobs, companies or skills"
        className="min-h-12 w-full min-w-0 rounded-xl bg-white px-4 text-base text-heading placeholder:text-subtle shadow-[var(--shadow-lg)]"
      />
      <button
        type="submit"
        className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-primary px-4 font-semibold text-white transition-colors hover:bg-primary-hover sm:px-6"
      >
        <Search size={18} aria-hidden="true" />
        <span className="hidden sm:inline">Search</span>
        <span className="sr-only sm:hidden">Search</span>
      </button>
    </form>
  );
}

// The chip rows under the hero. Everything is a normal link, so every filtered
// view has its own shareable URL (for example /jobs?type=internship&mode=remote).
// Picking a selected chip again switches that filter off.
export function JobsChipBar({
  query,
  locations,
}: {
  query: JobsQuery;
  locations: { label: string; count: number }[];
}) {
  const groups = [
    {
      name: "Job type",
      param: "type" as const,
      options: JOB_TYPES.map((v) => ({
        value: v as string,
        label: formatJobType(v),
      })),
    },
    {
      name: "Work mode",
      param: "mode" as const,
      options: WORK_MODES.map((v) => ({
        value: v as string,
        label: formatWorkMode(v),
      })),
    },
    ...(locations.length > 0
      ? [
          {
            name: "Location",
            param: "location" as const,
            options: locations.map((l) => ({ value: l.label, label: l.label })),
          },
        ]
      : []),
  ];

  return (
    <div className="border-b border-border bg-surface">
      <Container className="space-y-3 py-5">
        {groups.map((group) => (
          <div
            key={group.param}
            role="group"
            aria-label={group.name}
            className="flex flex-col gap-2 sm:flex-row sm:items-center"
          >
            <span className="w-24 shrink-0 text-sm font-semibold text-muted">
              {group.name}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.options.map((option) => {
                const selected = query[group.param] === option.value;
                return (
                  <Chip
                    key={option.value}
                    href={jobsHref(query, {
                      [group.param]: selected ? null : option.value,
                    })}
                    selected={selected}
                  >
                    {option.label}
                  </Chip>
                );
              })}
            </div>
          </div>
        ))}
        {hasActiveFilters(query) && (
          <p>
            <Link
              href="/jobs"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Clear all filters
            </Link>
          </p>
        )}
      </Container>
    </div>
  );
}
