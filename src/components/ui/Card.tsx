import { cn } from "@/lib/cn";

type CardProps = {
  variant?: "default" | "muted" | "glass";
  padding?: "none" | "sm" | "md" | "lg";
  // Adds the hover lift. Turn it on only for cards that are links.
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "className" | "children">;

const variants = {
  default: "bg-surface border border-border shadow-[var(--shadow-sm)]",
  muted: "bg-surface-muted border border-border",
  // For dark sections only. Text inside must be white.
  glass: "card-glass text-white",
};

const paddings = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export default function Card({
  variant = "default",
  padding = "md",
  interactive,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-xl)]",
        variants[variant],
        paddings[padding],
        interactive &&
          "transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
