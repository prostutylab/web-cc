import EventCard from "@/components/EventCard";
import {
  formatEventDates,
  getEventStatus,
  STATUS_LABELS,
  STATUS_VARIANTS,
  type ClubEvent,
} from "@/lib/events";

// Grid of event cards. Used by the home page and the /events page so both show
// the same cards: same image shape, same two-line text, status badge and dates
// only where real data exists (see lib/events.ts).
export default function EventGrid({
  events,
  columns = "lg:grid-cols-4",
}: {
  events: ClubEvent[];
  columns?: string;
}) {
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${columns}`}>
      {events.map((event) => {
        const status = getEventStatus(event);
        return (
          <li key={event.slug}>
            <EventCard
              src={event.image}
              href={event.href}
              title={event.name}
              description={event.description}
              dates={formatEventDates(event)}
              statusLabel={status ? STATUS_LABELS[status] : undefined}
              statusVariant={status ? STATUS_VARIANTS[status] : undefined}
            />
          </li>
        );
      })}
    </ul>
  );
}
