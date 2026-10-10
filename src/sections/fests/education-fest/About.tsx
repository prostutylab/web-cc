import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/FadeIn";
import { FEST, formatDayLong } from "@/content/educationFest";
import { getEvent, getEventStatus } from "@/lib/events";

// Describes the fest in the right tense for its status, states the dates the
// way they really were (a 17 to 21 May range, with three event days), and
// summarises each day.
export default function AboutSection() {
  const event = getEvent("education-fest");
  const done = getEventStatus(event) === "completed";
  const paragraphs = done ? FEST.about.completed : FEST.about.upcoming;

  return (
    <section
      aria-labelledby="fest-about-title"
      className="on-dark bg-ink py-14 text-white lg:py-20"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <FadeIn direction="up">
            <SectionHeading
              eyebrow="About the fest"
              title={done ? "What the fest was" : "About the fest"}
              id="fest-about-title"
              align="left"
              onDark
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-on-dark)] sm:text-lg">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <Card variant="glass" padding="lg">
              <h3 className="heading-4">Event days</h3>
              <ul className="mt-4 space-y-3">
                {FEST.days.map((day) => (
                  <li key={day.id} className="flex items-baseline gap-3">
                    <Badge variant="on-dark">{day.label}</Badge>
                    <span className="text-[var(--text-on-dark)]">
                      {formatDayLong(day.isoDate)}
                    </span>
                  </li>
                ))}
              </ul>
              <h3 className="heading-4 mt-6">Venues</h3>
              <p className="mt-2 text-on-dark-muted">{FEST.venues.join(", ")}</p>
            </Card>
          </FadeIn>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {FEST.days.map((day, i) => (
            <li key={day.id}>
              <FadeIn direction="up" delay={0.05 + i * 0.08} className="h-full">
                <Card variant="glass" padding="lg" className="h-full">
                  <Badge variant="on-dark">{day.label}</Badge>
                  <h3 className="heading-3 mt-3">{day.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-on-dark-muted sm:text-base">
                    {day.summary}
                  </p>
                </Card>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
