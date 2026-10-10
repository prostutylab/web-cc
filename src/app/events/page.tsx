import type { Metadata } from "next";
import { CalendarX } from "lucide-react";
import { FaFacebookF } from "react-icons/fa6";
import EventGrid from "@/components/EventGrid";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import EmptyState from "@/components/ui/EmptyState";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { groupEvents } from "@/lib/events";
import { SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Events run by BUP Career Club: a job fair, skill workshops, a public speaking competition and the club's annual recruitment event.",
};

// Statuses depend on today's date, so rebuild every 5 minutes.
export const revalidate = 300;

export default function EventsPage() {
  const { upcoming, past, other } = groupEvents();
  const facebook = SOCIAL_LINKS.find((s) => s.name === "Facebook");

  return (
    <main>
      <PageHero
        eyebrow="BUP Career Club"
        title="Events"
        description="The events we run for BUP students: a job fair, workshops, a public speaking competition and our annual recruitment event."
      />

      <section
        aria-labelledby="upcoming-title"
        className="py-12 sm:py-16"
      >
        <Container>
          <SectionHeading
            title="Upcoming events"
            id="upcoming-title"
            align="left"
          />
          <div className="mt-8">
            {upcoming.length > 0 ? (
              <EventGrid events={upcoming} columns="lg:grid-cols-3" />
            ) : (
              <EmptyState
                icon={<CalendarX size={24} />}
                title="No upcoming events right now"
                description="We have no event open for registration at the moment. Follow us to hear about the next one."
                action={
                  facebook && (
                    <Button href={facebook.href} variant="outline" size="sm">
                      <FaFacebookF size={14} aria-hidden="true" />
                      Follow on Facebook
                    </Button>
                  )
                }
              />
            )}
          </div>
        </Container>
      </section>

      {past.length > 0 && (
        <section
          aria-labelledby="past-title"
          className="bg-surface-muted py-12 sm:py-16"
        >
          <Container>
            <SectionHeading title="Past events" id="past-title" align="left" />
            <div className="mt-8">
              <EventGrid events={past} columns="lg:grid-cols-3" />
            </div>
          </Container>
        </section>
      )}

      {other.length > 0 && (
        <section aria-labelledby="more-title" className="py-12 sm:py-16">
          <Container>
            <SectionHeading title="More events" id="more-title" align="left" />
            <div className="mt-8">
              <EventGrid events={other} columns="lg:grid-cols-3" />
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}
