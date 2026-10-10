import { Skeleton, SkeletonCard } from "@/components/ui/Skeleton";

// Page-shaped placeholder used by the loading.tsx files. It has a navy band
// where the hero will be (so the floating navbar never sits on white) and a
// body that matches the page layout. It fades in after 150ms, so fast page
// loads never show it. There is no "Loading" text; screen readers get the
// aria-label instead.
export default function PageSkeleton({
  body = "cards",
}: {
  body?: "cards" | "members" | "article";
}) {
  return (
    <div
      // At least one screen tall, so the footer starts below the fold. Without
      // this the footer sat right under the short skeleton and visibly jumped
      // down when the real (taller) page streamed in.
      className="loading-fade min-h-[100svh]"
      role="status"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="bg-secondary pb-14 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-40">
        <div className="container-content flex flex-col items-center gap-4">
          <Skeleton tone="dark" className="h-4 w-24" />
          <Skeleton tone="dark" className="h-10 w-3/4 max-w-lg" />
          <Skeleton tone="dark" className="h-5 w-2/3 max-w-md" />
        </div>
      </div>

      <div className="container-content py-12">
        {body === "cards" && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}
        {body === "members" && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} aria-hidden="true">
                <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-xl)]" />
                <Skeleton className="mt-3 h-4 w-3/4" />
                <Skeleton className="mt-2 h-3 w-1/2" />
              </div>
            ))}
          </div>
        )}
        {body === "article" && (
          <div className="mx-auto max-w-3xl space-y-4" aria-hidden="true">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="mt-6 h-6 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        )}
      </div>
    </div>
  );
}
