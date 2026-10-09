import CountdownTimer from "@/components/CountdownTimer";

export default function CountdownSection() {
  // Set your event dates here
  const eventStartDate = "2025-06-23T10:00:00"; // Event start date
  const eventEndDate = "2025-06-25T18:00:00"; // Event end date

  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: "#020C2B" }}>
      <div className="container mx-auto px-6">
        <CountdownTimer
          startDate={eventStartDate}
          endDate={eventEndDate}
          eventName="Career Fest 2025"
        />
      </div>
    </section>
  );
}
