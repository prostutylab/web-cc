import CountdownTimer from "@/components/CountdownTimer";

export default function CountdownSection() {
  const eventStartDate = "2026-05-17T09:30:00";
  const eventEndDate = "2026-05-21T14:00:00";

  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: "#020C2B" }}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <CountdownTimer targetDate={eventStartDate} endDate={eventEndDate} />
      </div>
    </section>
  );
}
