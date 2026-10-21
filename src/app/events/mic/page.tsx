import type { Metadata } from "next";
import { Award, Mic, Target, Trophy, Users } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  MIC_ELIGIBILITY,
  MIC_EVENT_PAGE_URL,
  MIC_INTRO,
  MIC_PRIZES,
  MIC_REGISTRATION_DEADLINE,
  MIC_ROUNDS,
  MIC_TAGLINE,
  MIC_THEME,
  MIC_TOTAL_PRIZE_POOL,
} from "@/content/mic";
import {
  getEvent,
  getEventStatus,
  getMicEarlyBirdLastDay,
  getMicPriceNote,
} from "@/lib/events";
import { MIC_FULL_NAME } from "@/lib/mic";
import { CONTACT } from "@/lib/site";
import { AkgLogo, MicLogo } from "./MicLogos";

const event = getEvent("mic");

export const metadata: Metadata = {
  title: `${MIC_FULL_NAME} ${event.edition}`,
  description: `${MIC_FULL_NAME} ${event.edition} is the 4th edition of BUP Career Club's national public speaking competition. Theme: ${MIC_THEME}. See the rounds, the BDT 240,000 prize pool and how to register.`,
};

// Registration state and price change with the date, so rebuild often.
export const revalidate = 300;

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
    text: "The best speakers in each category take home the title and a prize.",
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
        eyebrow="Abul Khayer Group Presents"
        title={`MIC - Make It Count ${event.edition}`}
        description={MIC_TAGLINE}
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
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-4">
                <AkgLogo className="w-20 shrink-0 sm:w-28" />
                <MicLogo className="w-24 shrink-0 sm:w-36" />
              </div>
              <div>
                <Badge variant={open ? "success" : "neutral"}>
                  {open ? "Registration open" : "Registration closed"}
                </Badge>
                <h2 id="mic-registration-title" className="heading-2 mt-2">
                  {MIC_FULL_NAME} {event.edition}
                </h2>
              </div>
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
                      Registration deadline
                    </dt>
                    <dd className="mt-1 text-heading">
                      {MIC_REGISTRATION_DEADLINE}
                    </dd>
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
                  Registration for MIC {event.edition} has closed. Follow BUP
                  Career Club&apos;s official page for competition updates.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button href={MIC_EVENT_PAGE_URL}>Official event page</Button>
                  <Button
                    href={`mailto:${CONTACT.email}?subject=Question%20about%20MIC`}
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
        <Container size="medium">
          <SectionHeading title="About Make It Count" id="mic-about-title" />
          <div className="mt-10 space-y-5 text-base leading-relaxed text-body sm:text-lg">
            {MIC_INTRO.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Badge variant="neutral">Theme: {MIC_THEME}</Badge>
          </p>
        </Container>
      </section>

      {/* Event overview: rounds */}
      <section
        aria-labelledby="mic-format-title"
        className="bg-surface-muted py-14 sm:py-20"
      >
        <Container>
          <SectionHeading title="Event overview" id="mic-format-title" />
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {MIC_ROUNDS.map(({ round, title, date, text }, index) => (
              <li
                key={round}
                className="overflow-hidden rounded-xl bg-white shadow-lg"
              >
                <div
                  className={`on-dark bg-gradient-to-br ${
                    index === 1
                      ? "from-orange-700 to-orange-800"
                      : "from-primary to-secondary"
                  } p-6 text-white`}
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-xl font-bold">{round}</span>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">
                      {date}
                    </span>
                  </div>
                  <h3 className="heading-4">{title}</h3>
                </div>
                <p className="p-6 leading-relaxed text-body">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Prize pool */}
      <section
        aria-labelledby="mic-prizes-title"
        className="bg-surface py-14 sm:py-20"
      >
        <Container size="medium">
          <SectionHeading title="Prize pool" id="mic-prizes-title" />
          <div className="on-dark mt-10 rounded-xl bg-gradient-to-br from-secondary to-primary p-8 text-center text-white">
            <Trophy className="mx-auto mb-3 h-12 w-12" aria-hidden="true" />
            <p className="text-sm font-semibold uppercase tracking-wide">
              Total prize pool
            </p>
            <p className="heading-1 mt-1">{MIC_TOTAL_PRIZE_POOL}</p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {MIC_PRIZES.map(({ category, rows }) => (
              <Card key={category} padding="lg">
                <h3 className="heading-3 mb-4">{category}</h3>
                <table className="w-full text-left">
                  <caption className="sr-only">{category} prizes</caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Place</th>
                      <th scope="col">Prize</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {rows.map(({ place, amount }) => (
                      <tr key={place}>
                        <th scope="row" className="py-3 font-semibold text-heading">
                          {place}
                        </th>
                        <td className="py-3 text-right font-semibold text-primary">
                          {amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Eligibility and fee */}
      <section
        aria-labelledby="mic-eligibility-title"
        className="bg-surface-muted py-14 sm:py-20"
      >
        <Container size="medium">
          <SectionHeading
            title="Eligibility and registration"
            id="mic-eligibility-title"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Card padding="lg">
              <h3 className="heading-4 mb-2">Eligibility</h3>
              <p className="text-body">{MIC_ELIGIBILITY}</p>
            </Card>
            <Card padding="lg">
              <h3 className="heading-4 mb-2">Registration fee</h3>
              <ul className="space-y-1 text-body">
                <li>Early bird registration: BDT 199</li>
                <li>Regular registration: BDT 299</li>
              </ul>
              <p className="mt-3 text-sm font-semibold text-heading">
                Registration deadline: {MIC_REGISTRATION_DEADLINE}
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* MIC 2022 */}
      <section
        aria-labelledby="mic-2022-title"
        className="bg-surface py-14 sm:py-20"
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
                ? `Register for ${MIC_FULL_NAME} ${event.edition}. ${priceNote}`
                : `Registration for MIC ${event.edition} has closed. Follow BUP Career Club's official page for competition updates.`}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {open && event.registerHref ? (
                <Button href={event.registerHref} variant="light" size="lg">
                  Register now
                </Button>
              ) : (
                <Button href={MIC_EVENT_PAGE_URL} variant="light" size="lg">
                  Official event page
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
