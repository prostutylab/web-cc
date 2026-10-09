import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { jobsHref, type JobsQuery } from "@/lib/jobs";

// Page numbers as links that keep the current filters. Long lists show the
// first page, the last page and the pages around the current one.
function pageList(current: number, total: number): (number | "gap")[] {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("gap");
    out.push(p);
  });
  return out;
}

const base =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-lg border px-3 text-sm font-medium transition-colors";
const idle =
  "border-border bg-surface text-body hover:border-primary hover:text-primary";

export default function JobsPagination({
  query,
  totalPages,
}: {
  query: JobsQuery;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;
  const current = query.page;

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {current > 1 && (
        <Link
          href={jobsHref(query, { page: current - 1 })}
          className={cn(base, idle)}
        >
          <ChevronLeft size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
          <span className="sr-only sm:hidden">Previous page</span>
        </Link>
      )}

      {pageList(current, totalPages).map((p, i) =>
        p === "gap" ? (
          <span key={`gap-${i}`} aria-hidden="true" className="px-1 text-muted">
            ...
          </span>
        ) : (
          <Link
            key={p}
            href={jobsHref(query, { page: p })}
            aria-current={p === current ? "page" : undefined}
            aria-label={`Page ${p}`}
            className={cn(
              base,
              p === current ? "border-primary bg-primary text-white" : idle
            )}
          >
            {p}
          </Link>
        )
      )}

      {current < totalPages && (
        <Link
          href={jobsHref(query, { page: current + 1 })}
          className={cn(base, idle)}
        >
          <span className="hidden sm:inline">Next</span>
          <span className="sr-only sm:hidden">Next page</span>
          <ChevronRight size={16} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
