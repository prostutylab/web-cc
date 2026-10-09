import Image from "next/image";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import {
  formatEventDates,
  getFeaturedEvent,
  getMicPriceNote,
  STATUS_LABELS,
  STATUS_VARIANTS,
} from "@/lib/events";

// Highlights one event: the one open for registration or coming up, or else
// the most recent one that finished. Everything shown comes from lib/events.ts
// and lib/mic.ts; nothing here is typed in by hand.
export default function FeaturedEvent() {
  const featured = getFeaturedEvent();
  if (!featured) return null;

  const { event, status } = featured;
  const dates = formatEventDates(event);
  const isCompleted = status === "completed";
  const note = event.slug === "mic" ? getMicPriceNote() : null;
  const title = event.edition ? `${event.name} ${event.edition}` : event.name;

  return (
    <section
      aria-labelledby="featured-event-title"
      className="py-12 sm:py-16"
    >
      <Container>
        <div className="grid overflow-hidden rounded-[var(--radius-2xl)] border border-border bg-surface shadow-[var(--shadow-md)] md:grid-cols-2">
          <div className="relative aspect-[16/9] w-full bg-surface-subtle md:aspect-auto md:min-h-[20rem]">
            <Image
              src={event.image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="mb-3 text-micro font-bold uppercase tracking-[0.2em] text-primary">
              {isCompleted ? "Latest event" : "Upcoming event"}
            </p>
            {status && (
              <div className="mb-3">
                <Badge variant={STATUS_VARIANTS[status]}>
                  {STATUS_LABELS[status]}
                </Badge>
              </div>
            )}
            <h2 id="featured-event-title" className="heading-2">
              {title}
            </h2>
            {dates && (
              <p className="mt-2 font-medium text-muted">{dates}</p>
            )}
            <p className="mt-4 text-base leading-relaxed text-body">
              {event.description}
            </p>
            {note && (
              <p className="mt-3 text-base font-medium text-heading">{note}</p>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {status === "registration-open" && event.registerHref && (
                <Button href={event.registerHref}>Register now</Button>
              )}
              <Button
                href={event.href}
                variant={
                  status === "registration-open" && event.registerHref
                    ? "outline"
                    : "primary"
                }
              >
                {isCompleted ? "See the event" : "Event details"}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
