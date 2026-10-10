import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "neutral"
  | "primary"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "on-dark";

// Text and tint pairs are all at least 4.5:1.
const variants: Record<BadgeVariant, string> = {
  neutral: "bg-surface-subtle text-muted",
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent-strong",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  danger: "bg-error/10 text-error",
  "on-dark": "bg-white/15 text-white",
};

export default function Badge({
  variant = "neutral",
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-micro font-semibold uppercase tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
