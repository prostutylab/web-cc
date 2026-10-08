import { cn } from "@/lib/cn";

// The standard heading block for a page section: small label, title, intro.
// Pass onDark when the section background is navy or blue.
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  onDark,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  onDark?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        onDark && "on-dark text-white",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-micro font-bold uppercase tracking-[0.2em]",
            onDark ? "text-primary-light" : "text-primary"
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag className="heading-2">{title}</Tag>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            onDark ? "text-[var(--text-on-dark)]" : "text-body"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
