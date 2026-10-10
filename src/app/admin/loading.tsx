import { Skeleton } from "@/components/ui/Skeleton";

// Admin pages sit inside the admin layout (sidebar), so only the content area
// is replaced by a placeholder.
export default function AdminLoading() {
  return (
    <div
      className="loading-fade space-y-4 p-6"
      role="status"
      aria-busy="true"
      aria-label="Loading admin page"
    >
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  );
}
