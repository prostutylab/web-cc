import Image from "next/image";
import Badge from "@/components/ui/Badge";
import Container from "@/components/ui/Container";
import { FEST } from "@/content/educationFest";
import {
  formatEventDates,
  getEvent,
  getEventStatus,
  STATUS_LABELS,
} from "@/lib/events";

// Top of the fest page: photo, name, dates and status. Sponsor logos are not
// shown here; they appear once, with their tier, in the sponsors section.
export default function HeroSection() {
  const event = getEvent("education-fest");
  const status = getEventStatus(event);
  const dates = formatEventDates(event);

  return (
    <section
      aria-labelledby="fest-title"
      className="on-dark relative bg-ink text-white"
    >
      <div className="relative h-[28rem] sm:h-[34rem] lg:h-[40rem]">
        <Image
          src={FEST.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-ink" />

        <div className="absolute inset-x-0 bottom-0 pb-10 sm:pb-14">
          <Container>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="on-dark">
                {FEST.edition}
                {dates ? ` · ${dates}` : ""}
              </Badge>
              {status && (
                <Badge variant="neutral" className="bg-white">
                  {STATUS_LABELS[status]}
                </Badge>
              )}
            </div>
            <h1 id="fest-title" className="heading-display mt-4 max-w-4xl">
              {event.name} {event.edition}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[var(--text-on-dark)] sm:text-lg">
              {FEST.sponsors
                .map((s) => `${s.tier}: ${s.name}`)
                .join(" · ")}
            </p>
          </Container>
        </div>
      </div>
    </section>
  );
}
