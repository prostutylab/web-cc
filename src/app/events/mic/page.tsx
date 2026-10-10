import type { Metadata } from "next";
import Image from "next/image";
import {
  Award,
  MessageSquare,
  Mic,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  getEvent,
  getEventStatus,
  getMicEarlyBirdLastDay,
  getMicPriceNote,
} from "@/lib/events";
import { CONTACT } from "@/lib/site";

const event = getEvent("mic");

export const metadata: Metadata = {
  title: `${event.name} ${event.edition}`,
  description:
    "Make It Count is a public speaking competition hosted by BUP Career Club. See the registration fee, the early-bird deadline and how the competition works.",
};

// Registration state and price change with the date, so rebuild often.
export const revalidate = 300;

const offers = [
  {
    icon: Users,
    title: "A competition for students",
    text: "Students from colleges and universities compete in one public speaking competition.",
    tone: "from-primary to-secondary",
  },
  {
    icon: MessageSquare,
    title: "A stage for your ideas",
    text: "Share your ideas and give your opinion in front of an audience.",
    tone: "from-orange-700 to-orange-800",
  },
  {
    icon: Mic,
    title: "Feedback on your speaking",
    text: "Practise public speaking and get feedback on how to improve it.",
    tone: "from-secondary to-primary",
  },
];

const rounds = [
  {
    icon: MessageSquare,
    round: "Round 1",
    title: "Preliminary round",
    text: "Initial screening where participants present their ideas and show their speaking skills. This round filters the most promising speakers.",
    tone: "from-primary to-secondary",
  },
  {
    icon: Users,
    round: "Round 2",
    title: "Semi-final",
    text: "A harder round with more challenging topics and stricter evaluation. Participants face tougher competition and a more detailed assessment.",
    tone: "from-orange-700 to-orange-800",
  },
  {
    icon: Trophy,
    round: "Round 3",
    title: "Grand final",
    text: "The best speakers compete for the championship title.",
    tone: "from-secondary to-primary",
  },
];

const reasons = [
  {
    icon: Mic,
    title: "Improve your speaking",
    text: "Build confidence in public speaking through practice and feedback.",
  },
  {
    icon: Users,
    title: "Meet other students",
    text: "Meet other students who share your interest in speaking.",
  },
  {
    icon: Award,
    title: "Be recognised",
    text: "The best speaker is named champion.",
  },
  {
    icon: Target,
    title: "Grow personally",
    text: "Challenge yourself, face your fear of speaking and build your skills as a communicator.",
  },
];

export default function MICPage() {
  const open = getEventStatus(event) === "registration-open";
  const priceNote = getMicPriceNote();
  const lastDay = getMicEarlyBirdLastDay();

  return (
    <main>
      <PageHero
        eyebrow={`MIC ${event.edition}`}
        title="Make It Count"
        description="A public speaking competition hosted by BUP Career Club."
      >
        {open && event.registerHref && (
          <Button href={event.registerHref} variant="light" size="lg">
            Register now
          </Button>
        )}
        <Button href="#about" variant="outline-light" size="lg">
          About the competition
        </Button>
      </PageHero>

      {/* Registration */}
      <section
        aria-labelledby="mic-registration-title"
        className="bg-surface-muted py-12 sm:py-16"
      >
        <Container size="medium">
          <Card padding="lg">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={open ? "success" : "neutral"}>
                {open ? "Registration open" : "Registration closed"}
              </Badge>
              <h2 id="mic-registration-title" className="heading-2">
                {event.name} {event.edition}
              </h2>
            </div>

            {open ? (
              <>
                <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-sm font-semibold text-muted">Fee</dt>
                    <dd className="mt-1 text-heading">{priceNote}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-muted">Categories</dt>
                    <dd className="mt-1 text-heading">College and University</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-muted">
                      Date and venue
                    </dt>
                    <dd className="mt-1 text-heading">Not announced yet</dd>
                  </div>
                </dl>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  {event.registerHref && (
                    <Button href={event.registerHref} size="lg">
                      Register now
                    </Button>
                  )}
                  {lastDay && (
                    <p className="text-sm font-medium text-heading">
                      Register by {lastDay} for the early-bird price.
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <p className="mt-4 text-body">
                  Registration for this edition has closed. The next edition has
                  not been announced yet. Email us to hear about it first.
                </p>
                <div className="mt-6">
                  <Button
                    href={`mailto:${CONTACT.email}?subject=Updates%20about%20the%20next%20MIC`}
                    variant="outline"
                  >
                    Email us
                  </Button>
                </div>
              </>
            )}
          </Card>
        </Container>
      </section>

      {/* About */}
      <section
        id="about"
        aria-labelledby="mic-about-title"
        className="scroll-mt-24 bg-surface py-14 sm:py-20"
      >
        <Container>
          <SectionHeading title="About Make It Count" id="mic-about-title" />
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl shadow-md">
              <Image
                src={event.image}
                alt="Make It Count poster"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <Card padding="lg">
              <p className="text-base leading-relaxed text-body sm:text-lg">
                Every great change in history began with someone brave enough to
                speak up. MIC gives you a platform to make your voice count and
                your ideas heard.
              </p>
              <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">
                It is a place to practise public speaking and get feedback on
                it. Share your ideas, give your opinion and ask to be heard.
              </p>
            </Card>
          </div>

          <h3 className="heading-2 mb-8 mt-16 text-center">What MIC offers</h3>
          <ul className="grid gap-6 md:grid-cols-3">
            {offers.map(({ icon: Icon, title, text, tone }) => (
              <li
                key={title}
                className={`on-dark rounded-xl bg-gradient-to-br ${tone} p-8 text-center text-white`}
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h4 className="heading-4 mb-3">{title}</h4>
                <p className="text-white/90">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* MIC 2022 */}
      <section
        aria-labelledby="mic-2022-title"
        className="bg-surface-muted py-14 sm:py-20"
      >
        <Container size="medium">
          <div className="on-dark rounded-xl bg-gradient-to-br from-secondary to-primary p-8 text-center text-white lg:p-12">
            <Trophy className="mx-auto mb-4 h-14 w-14 text-white" aria-hidden="true" />
            <h2 id="mic-2022-title" className="heading-2">
              MIC 2022 in brief
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[var(--text-on-dark)]">
              Make It Count 2022 started with over 350 participants from 25
              institutions across the country. After three rounds of
              evaluation, the best speaker was named champion.
            </p>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-[var(--text-on-dark)]">
              BUP Career Club aims to make each edition better than the one
              before.
            </p>
          </div>
        </Container>
      </section>

      {/* Format */}
      <section
        aria-labelledby="mic-format-title"
        className="bg-surface py-14 sm:py-20"
      >
        <Container>
          <SectionHeading title="Competition format" id="mic-format-title" />
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {rounds.map(({ icon: Icon, round, title, text, tone }) => (
              <li
                key={round}
                className="overflow-hidden rounded-xl bg-white shadow-lg"
              >
                <div
                  className={`on-dark bg-gradient-to-br ${tone} p-6 text-white`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="text-xl font-bold">{round}</span>
                  </div>
                  <h3 className="heading-4">{title}</h3>
                </div>
                <p className="p-6 leading-relaxed text-body">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Why participate */}
      <section
        aria-labelledby="mic-why-title"
        className="bg-surface-muted py-14 sm:py-20"
      >
        <Container>
          <SectionHeading title="Why take part in MIC?" id="mic-why-title" />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Card className="h-full text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="heading-4 mb-2">{title}</h3>
                  <p className="text-sm text-body">{text}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Call to action */}
      <section
        aria-labelledby="mic-cta-title"
        className="on-dark bg-gradient-to-br from-secondary to-primary py-14 text-white sm:py-20"
      >
        <Container size="narrow">
          <div className="text-center">
            <h2 id="mic-cta-title" className="heading-1">
              Ready to make it count?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-on-dark)]">
              {open
                ? `Register for Make It Count ${event.edition}. ${priceNote}`
                : "Registration for this edition has closed. Email us to hear about the next one."}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {open && event.registerHref ? (
                <Button href={event.registerHref} variant="light" size="lg">
                  Register now
                </Button>
              ) : (
                <Button
                  href={`mailto:${CONTACT.email}?subject=Updates%20about%20the%20next%20MIC`}
                  variant="light"
                  size="lg"
                >
                  Email us
                </Button>
              )}
              <Button href="/events" variant="outline-light" size="lg">
                View other events
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
