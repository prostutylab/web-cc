import { formatEventDates, getEvent } from "@/lib/events";
import { renderOg } from "@/lib/ogImage";

// Share image for one event, from the same data the event pages use.
export async function eventOg(slug: string) {
  const event = getEvent(slug);
  const dates = formatEventDates(event);
  return renderOg({
    eyebrow: dates ? `Event · ${dates}` : "Event",
    title: event.edition ? `${event.name} ${event.edition}` : event.name,
    subtitle: event.description,
  });
}
