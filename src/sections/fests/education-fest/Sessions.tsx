import Image from "next/image";
import { Calendar, Clock, MapPin, Mic } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/FadeIn";
import {
  FEST,
  formatDayLong,
  type FestSession,
} from "@/content/educationFest";

function dayOf(session: FestSession) {
  const day = FEST.days.find((d) => d.id === session.dayId);
  return day ? `${day.label}, ${formatDayLong(day.isoDate)}` : "";
}

function Meta({ session }: { session: FestSession }) {
  return (
    <ul className="space-y-1.5 text-sm text-on-dark-muted">
      <li className="flex items-center gap-2">
        <Calendar className="h-4 w-4 shrink-0 text-primary-light" aria-hidden="true" />
        {dayOf(session)}
      </li>
      <li className="flex items-center gap-2">
        <Clock className="h-4 w-4 shrink-0 text-primary-light" aria-hidden="true" />
        {session.time}
      </li>
      <li className="flex items-center gap-2">
        <MapPin className="h-4 w-4 shrink-0 text-primary-light" aria-hidden="true" />
        {session.venue}
      </li>
    </ul>
  );
}

function PanelCard({ session }: { session: FestSession }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5">
      <div className="grid lg:grid-cols-[minmax(0,26rem)_1fr]">
        {/* The poster is a square image, so it is shown whole, not cropped. */}
        {session.coverImage && (
          <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
            <Image
              src={session.coverImage}
              alt={`Poster: ${session.title}`}
              fill
              sizes="(min-width: 1024px) 26rem, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="p-6 lg:p-8">
          <Badge variant="on-dark">Panel discussion</Badge>
          <h3 className="heading-2 mt-3">{session.title}</h3>
          <p className="mt-3 leading-relaxed text-on-dark-muted">
            {session.description}
          </p>
          <div className="mt-5">
            <Meta session={session} />
          </div>
          {session.moderator && (
            <p className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
              <span className="font-bold uppercase tracking-wider text-primary-light">
                Moderator:{" "}
              </span>
              <span className="font-semibold">{session.moderator.name}</span>
              <span className="text-on-dark-muted">
                , {session.moderator.designation}, {session.moderator.org}
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 p-6 lg:p-8">
        <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary-light">
          <Mic className="h-4 w-4" aria-hidden="true" /> Panelists
        </h4>
        <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {session.speakers.map((speaker) => (
            <li
              key={speaker.name}
              className="overflow-hidden rounded-xl border border-white/10 bg-white/5"
            >
              {speaker.image && (
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={speaker.image}
                    alt={speaker.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              )}
              <div className="p-3">
                <p className="text-sm font-semibold leading-tight">{speaker.name}</p>
                <p className="mt-1 text-xs leading-snug text-on-dark-muted">
                  {speaker.designation}
                </p>
                <p className="mt-1 text-xs font-medium text-primary-light">
                  {speaker.org}
                </p>
                {speaker.note && (
                  <p className="mt-1 text-xs italic leading-snug text-on-dark-muted">
                    {speaker.note}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Presentations and the featured session. With no recorded speaker the card
// shows the sponsor only; there is no "to be announced" placeholder.
function SessionCard({ session }: { session: FestSession }) {
  const speaker = session.speakers[0];
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/5">
      {speaker?.image ? (
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={speaker.image}
            alt={speaker.name}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        </div>
      ) : (
        <div className="flex aspect-[4/3] w-full items-center justify-center bg-white/5 px-6 text-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary-light">
              Presented by
            </p>
            <p className="mt-2 text-2xl font-bold">{session.sponsor}</p>
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2">
          <Badge variant="on-dark">
            {session.kind === "featured" ? "Featured session" : "Presentation"}
          </Badge>
        </div>
        {speaker && (
          <p className="mt-3 text-sm">
            <span className="font-semibold">{speaker.name}</span>
            <span className="text-on-dark-muted">
              , {speaker.designation}, {speaker.org}
            </span>
          </p>
        )}
        <h3 className="heading-4 mt-3">{session.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-on-dark-muted">
          {session.description}
        </p>
        {session.sponsor && speaker && (
          <p className="mt-3 text-xs font-medium text-on-dark-muted">
            Sponsored by {session.sponsor}
          </p>
        )}
        <div className="mt-4">
          <Meta session={session} />
        </div>
      </div>
    </div>
  );
}

export default function SessionsSection() {
  const panel = FEST.sessions.find((s) => s.kind === "panel");
  const others = FEST.sessions.filter((s) => s.kind !== "panel");

  return (
    <section
      id="sessions"
      aria-labelledby="fest-sessions-title"
      className="on-dark scroll-mt-24 bg-ink py-14 text-white lg:py-20"
    >
      <Container>
        <FadeIn direction="up">
          <SectionHeading
            eyebrow="Knowledge sessions"
            title="Panel discussion and presentations"
            id="fest-sessions-title"
            align="left"
            onDark
          />
        </FadeIn>

        {panel && (
          <div className="mt-10">
            <PanelCard session={panel} />
          </div>
        )}

        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {others.map((session, i) => (
            <li key={session.id}>
              <FadeIn direction="up" delay={0.05 + i * 0.07} className="h-full">
                <SessionCard session={session} />
              </FadeIn>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
