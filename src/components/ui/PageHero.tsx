import { cn } from "@/lib/cn";

// Dark hero used at the top of inner pages. The gradient runs from navy to the
// brand blue, and white text on every part of it is at least 5:1. Top padding
// leaves room for the floating navbar.
export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  // Buttons or links shown under the text
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "on-dark relative overflow-hidden bg-gradient-to-br from-secondary via-secondary-light to-primary text-white",
        "pb-14 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-40",
        className
      )}
    >
      <div className="container-content text-center">
        {eyebrow && (
          <p className="mb-4 text-micro font-bold uppercase tracking-[0.2em] text-white/80">
            {eyebrow}
          </p>
        )}
        <h1 className="heading-1 mx-auto max-w-3xl">{title}</h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-on-dark)] sm:text-lg">
            {description}
          </p>
        )}
        {children && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
