import { cn } from "@/lib/cn";

// Shown when a list has nothing to display (no jobs match, no events yet).
// Say what is missing and, if possible, what to do next via `action`.
export default function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={cn(
        "mx-auto flex max-w-md flex-col items-center px-4 py-12 text-center",
        className
      )}
    >
      {icon && (
        <div
          aria-hidden="true"
          className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary"
        >
          {icon}
        </div>
      )}
      <h3 className="heading-4">{title}</h3>
      {description && <p className="mt-2 text-body">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
