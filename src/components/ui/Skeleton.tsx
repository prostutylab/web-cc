import { cn } from "@/lib/cn";

// Grey placeholder block shown while content loads. Hidden from screen readers;
// put aria-busy on the region that is loading. The pulse stops when the visitor
// has "reduce motion" turned on (see globals.css).
// tone="dark" is for placeholders on a navy or blue background.
export function Skeleton({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-md",
        tone === "dark" ? "bg-white/15" : "bg-surface-subtle",
        className
      )}
    />
  );
}

export function SkeletonText({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)} aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton
          key={i}
          // Last line shorter, like real text
          className={cn("h-4", i === lines - 1 ? "w-2/3" : "w-full")}
        />
      ))}
    </div>
  );
}

// Same outer shape as a standard Card so the page does not jump when real
// cards replace it.
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-[var(--radius-xl)] border border-border bg-surface p-5",
        className
      )}
    >
      <Skeleton className="mb-4 aspect-[16/9] w-full rounded-lg" />
      <Skeleton className="mb-3 h-5 w-3/4" />
      <SkeletonText lines={2} />
    </div>
  );
}
