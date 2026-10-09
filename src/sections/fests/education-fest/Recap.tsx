import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/FadeIn";
import { FEST } from "@/content/educationFest";
import { getEvent, getEventStatus } from "@/lib/events";

// Replaces the countdown once the fest has finished. The numbers come from
// FEST.recap.stats; remove a stat there to hide its tile. Notes marked
// UNVERIFIED are never shown on the page.
export default function RecapSection() {
  const event = getEvent("education-fest");
  if (getEventStatus(event) !== "completed") return null;

  return (
    <section
      aria-labelledby="fest-recap-title"
      className="on-dark bg-secondary py-14 text-white lg:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Recap"
          title="The fest in numbers"
          id="fest-recap-title"
          description="A short summary of the 9th edition."
          onDark
        />

        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {FEST.recap.stats.map((stat, i) => (
            <li key={stat.label}>
              <FadeIn direction="up" delay={0.05 + i * 0.06} className="h-full">
                <div className="h-full rounded-2xl border border-white/15 bg-white/10 px-4 py-6 text-center">
                  <p className="text-4xl font-extrabold tabular-nums sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-medium sm:text-base">
                    {stat.label}
                  </p>
                  {stat.note && stat.note !== "UNVERIFIED" && (
                    <p className="mt-1 text-xs text-on-dark-muted">{stat.note}</p>
                  )}
                </div>
              </FadeIn>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="#sessions" variant="light">
            See the sessions
          </Button>
          <Button href="#schedule" variant="outline-light">
            See the schedule
          </Button>
        </div>
      </Container>
    </section>
  );
}
