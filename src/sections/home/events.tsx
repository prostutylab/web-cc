import { ArrowRight } from "lucide-react";
import EventGrid from "@/components/EventGrid";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { EVENTS } from "@/lib/events";

// All events as equal-height cards. The status badge and dates appear only for
// events that have real data for them (see lib/events.ts).
const EventsSection = () => {
  return (
    <section aria-labelledby="events-title" className="py-12 sm:py-16">
      <Container>
        <div className="mb-8 flex flex-col items-center gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What we run"
            title="Our events"
            align="left"
            id="events-title"
            className="text-center sm:text-left"
          />
          <Button href="/events" variant="outline" size="sm">
            All events
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>

        <EventGrid events={EVENTS} />
      </Container>
    </section>
  );
};

export default EventsSection;
