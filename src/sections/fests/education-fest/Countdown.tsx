import CountdownTimer from "@/components/CountdownTimer";
import Container from "@/components/ui/Container";
import { getEvent, getEventStatus } from "@/lib/events";

// Only shown while the fest is still ahead or running. Once it has finished the
// page shows the recap instead, so there is no "thank you" box to maintain.
export default function CountdownSection() {
  const event = getEvent("education-fest");
  const status = getEventStatus(event);
  if (status === "completed" || !event.startDate || !event.endDate) return null;

  return (
    <section className="bg-ink py-12 lg:py-16">
      <Container>
        <CountdownTimer
          startDate={event.startDate}
          endDate={event.endDate}
          eventName={`${event.name} ${event.edition ?? ""}`.trim()}
        />
      </Container>
    </section>
  );
}
