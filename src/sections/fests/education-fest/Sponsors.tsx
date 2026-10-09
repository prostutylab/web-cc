import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/FadeIn";
import { FEST } from "@/content/educationFest";
import { getEvent, getEventStatus } from "@/lib/events";

// Sponsors by tier, then every participating organisation once, in a static
// grid. Each logo appears exactly one time in the page markup (the old page
// repeated the sponsors in the hero, in cards, and three times in a marquee).
export default function SponsorsSection() {
  const done = getEventStatus(getEvent("education-fest")) === "completed";

  return (
    <section
      aria-labelledby="fest-sponsors-title"
      className="on-dark bg-ink py-14 text-white lg:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow={done ? "Thank you" : "Our partners"}
          title="Sponsors and participating organisations"
          id="fest-sponsors-title"
          description={
            done
              ? "Thank you to the sponsors and to every organisation that took part."
              : "The sponsors and organisations taking part."
          }
          onDark
        />

        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {FEST.sponsors.map((sponsor, i) => (
            <li key={sponsor.name}>
              <FadeIn direction="up" delay={0.05 + i * 0.08} className="h-full">
                <div className="flex h-full flex-col items-center rounded-2xl bg-white p-6 text-center">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    {sponsor.tier}
                  </p>
                  <div className="my-5 flex h-16 items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sponsor.logo}
                      alt=""
                      width={160}
                      height={64}
                      loading="lazy"
                      className="max-h-16 w-auto max-w-[10rem] object-contain"
                    />
                  </div>
                  <p className="text-sm font-semibold text-heading">{sponsor.name}</p>
                </div>
              </FadeIn>
            </li>
          ))}
        </ul>

        <h3 className="heading-3 mt-14 text-center">Participating organisations</h3>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {FEST.participants.map((org) => (
            <li
              key={org.name}
              className="logo-tile flex h-20 items-center justify-center rounded-xl bg-white p-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={org.logo}
                alt={org.name}
                width={120}
                height={40}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto max-w-[7rem] object-contain"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
