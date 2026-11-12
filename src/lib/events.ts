import {
  MIC_EARLY_BIRD_ENDS_AT,
  MIC_EARLY_BIRD_PRICE,
  MIC_REGISTRATION_CLOSES_AT,
  MIC_REGULAR_PRICE,
} from "@/lib/mic";
import {
  BOARDIN_EXPRESS_CLOSES_AT,
  BOARDIN_EXPRESS_FULL_NAME,
  BOARDIN_EXPRESS_NAME,
  BOARDIN_EXPRESS_REGISTRATION_OPEN,
} from "@/content/boardInExpress";

// The club's events, in one place, so the home page, the events list, the
// About page and the footer show the same names, text and images.
//
// NAMES: use `name` everywhere an event is named (headings, cards, links,
// page titles). Do not type event names by hand. The canonical names are:
//   "BUP Career & Education Fest", "BUP Career Edge", "Board-In",
//   "MIC: Make It Count" (always "&", never "and").
//
// Only put a date or a registration state here when it is real. A status
// badge is shown only when the data below supports one.

export type EventStatus =
  | "upcoming"
  | "ongoing"
  | "completed"
  | "registration-open"
  | "registration-closed";

export interface ClubEvent {
  slug: string;
  name: string;
  // Edition year shown with the name where it is known, e.g. "2026"
  edition?: string;
  // Full official title of this edition (sponsor included), used instead of
  // "name edition" in the home hero and featured card when set.
  headline?: string;
  // One or two plain sentences. No marketing claims.
  description: string;
  image: string;
  href: string;
  // ISO dates with the Bangladesh offset. Leave out when unknown.
  startDate?: string;
  endDate?: string;
  // Only for events without start/end dates that have a registration page.
  registrationOpen?: boolean;
  // When set, registration counts as closed from this ISO moment on, even if
  // registrationOpen is true.
  registrationClosesAt?: string;
  registerHref?: string;
}

export const EVENTS: ClubEvent[] = [
  {
    slug: "education-fest",
    name: "BUP Career & Education Fest",
    edition: "2026",
    description:
      "Our flagship job fair and seminars for students and companies.",
    image: "/events/fest-banner.webp",
    href: "/events/education-fest",
    // 17 to 21 May 2026, as used by the event page countdown.
    startDate: "2026-05-17T08:30:00+06:00",
    endDate: "2026-05-21T23:59:59+06:00",
  },
  {
    slug: "career-edge",
    name: "BUP Career Edge",
    description:
      "Intensive skill workshops for undergraduate and graduate students.",
    image: "/edge-banner.jpeg",
    href: "/events/career-edge",
    // The registration page is closed in code (registrationClosed = true).
    registrationOpen: false,
  },
  {
    slug: "board-in",
    name: "Board-In",
    edition: "2026",
    headline: BOARDIN_EXPRESS_FULL_NAME,
    description: `The club's annual recruitment event. ${BOARDIN_EXPRESS_NAME} is now boarding: apply to join the club.`,
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/boardin.png?updatedAt=1749780723468",
    href: "/events/board-in",
    // Same flag the registration page and API use.
    registrationOpen: BOARDIN_EXPRESS_REGISTRATION_OPEN,
    registrationClosesAt: BOARDIN_EXPRESS_CLOSES_AT,
    registerHref: "/events/board-in/register",
  },
  {
    slug: "mic",
    name: "MIC: Make It Count",
    edition: "2026",
    registerHref: "/events/mic/register",
    description: "A public speaking competition hosted by BUP Career Club.",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/mic.png?updatedAt=1749865132899",
    href: "/events/mic",
    // The MIC 2026 registration form is live until the deadline below. There is
    // no event date in the code yet, so no date is shown.
    registrationOpen: true,
    registrationClosesAt: MIC_REGISTRATION_CLOSES_AT.toISOString(),
  },
];

export function getEventStatus(
  event: ClubEvent,
  now: Date = new Date()
): EventStatus | null {
  if (event.startDate && event.endDate) {
    if (now < new Date(event.startDate)) return "upcoming";
    if (now <= new Date(event.endDate)) return "ongoing";
    return "completed";
  }
  if (event.registrationOpen === true) {
    if (event.registrationClosesAt && now >= new Date(event.registrationClosesAt)) {
      return "registration-closed";
    }
    return "registration-open";
  }
  if (event.registrationOpen === false) return "registration-closed";
  return null;
}

export const STATUS_LABELS: Record<EventStatus, string> = {
  upcoming: "Upcoming",
  ongoing: "Happening now",
  completed: "Completed",
  "registration-open": "Registration open",
  "registration-closed": "Registration closed",
};

// Badge color for each status (see components/ui/Badge).
export const STATUS_VARIANTS: Record<
  EventStatus,
  "primary" | "success" | "neutral" | "warning"
> = {
  upcoming: "primary",
  ongoing: "success",
  completed: "neutral",
  "registration-open": "success",
  "registration-closed": "neutral",
};

// The title to show for an event: its official headline, else "name edition".
export function eventTitle(event: ClubEvent): string {
  if (event.headline) return event.headline;
  return event.edition ? `${event.name} ${event.edition}` : event.name;
}

// "12 to 14 May 2026" style date range from real ISO dates (Dhaka time).
export function formatEventDates(event: ClubEvent): string | null {
  if (!event.startDate || !event.endDate) return null;
  const opts = { timeZone: "Asia/Dhaka" } as const;
  const start = new Date(event.startDate);
  const end = new Date(event.endDate);
  const day = (d: Date) =>
    new Intl.DateTimeFormat("en-GB", { ...opts, day: "numeric" }).format(d);
  const monthYear = (d: Date) =>
    new Intl.DateTimeFormat("en-GB", {
      ...opts,
      month: "long",
      year: "numeric",
    }).format(d);
  if (monthYear(start) === monthYear(end)) {
    return `${day(start)} to ${day(end)} ${monthYear(end)}`;
  }
  return `${day(start)} ${monthYear(start)} to ${day(end)} ${monthYear(end)}`;
}

// Splits the events for the /events page. "Other" holds events with no date or
// registration data, so they are never labelled upcoming or past by guesswork.
export function groupEvents(now: Date = new Date()): {
  upcoming: ClubEvent[];
  past: ClubEvent[];
  other: ClubEvent[];
} {
  const upcoming: ClubEvent[] = [];
  const past: ClubEvent[] = [];
  const other: ClubEvent[] = [];
  for (const event of EVENTS) {
    const status = getEventStatus(event, now);
    if (status === "upcoming" || status === "ongoing" || status === "registration-open") {
      upcoming.push(event);
    } else if (status === "completed" || status === "registration-closed") {
      past.push(event);
    } else {
      other.push(event);
    }
  }
  return { upcoming, past, other };
}

export function getEvent(slug: string): ClubEvent {
  const event = EVENTS.find((e) => e.slug === slug);
  if (!event) throw new Error(`Unknown event: ${slug}`);
  return event;
}

// The event to feature on the home page: the first one that is open for
// registration or has not finished, otherwise the most recent finished one.
export function getFeaturedEvent(now: Date = new Date()): {
  event: ClubEvent;
  status: EventStatus | null;
} | null {
  const live = EVENTS.find((e) => {
    const s = getEventStatus(e, now);
    return s === "ongoing" || s === "upcoming" || s === "registration-open";
  });
  if (live) return { event: live, status: getEventStatus(live, now) };

  const finished = EVENTS.filter(
    (e) => getEventStatus(e, now) === "completed"
  ).sort(
    (a, b) =>
      new Date(b.endDate ?? 0).getTime() - new Date(a.endDate ?? 0).getTime()
  )[0];
  return finished ? { event: finished, status: "completed" } : null;
}

// Last day of the MIC early-bird price, e.g. "14 October 2026". Null once it
// has passed.
export function getMicEarlyBirdLastDay(now: Date = new Date()): string | null {
  if (now >= MIC_EARLY_BIRD_ENDS_AT) return null;
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(MIC_EARLY_BIRD_ENDS_AT.getTime() - 60 * 1000));
}

// Short price line for MIC, from the same constants the register page uses.
export function getMicPriceNote(now: Date = new Date()): string {
  const lastDay = getMicEarlyBirdLastDay(now);
  if (lastDay) {
    return `Early-bird price of BDT ${MIC_EARLY_BIRD_PRICE} until ${lastDay}, then BDT ${MIC_REGULAR_PRICE}.`;
  }
  return `Registration fee: BDT ${MIC_REGULAR_PRICE}.`;
}
