import Link from "next/link";
import { cn } from "@/lib/cn";

type ChipProps = {
  selected?: boolean;
  className?: string;
  children: React.ReactNode;
} & (
  | ({ href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href">)
  | ({ href?: undefined } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">)
);

// Selectable pill for filters and multi-select lists (career interests, job
// type, batch). As a button it reports its state with aria-pressed; as a link
// it marks the current choice with aria-current.
export default function Chip(props: ChipProps) {
  const { selected, className, children, ...rest } = props;

  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-4 text-sm font-medium",
    "transition-colors duration-150",
    selected
      ? "border-primary bg-primary text-white"
      : "border-border bg-surface text-body hover:border-primary hover:text-primary",
    className
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <Link
        href={href}
        className={classes}
        aria-current={selected ? "true" : undefined}
        {...anchorProps}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      aria-pressed={selected ?? false}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
