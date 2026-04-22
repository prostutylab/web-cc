import Affiliation from "@/sections/home/affiliation";
import EventsSection from "@/sections/home/events";
import HeroSection from "@/sections/home/hero";
import UpcomingEvent from "@/sections/home/upcomingEvent";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Affiliation />
      <UpcomingEvent />
      <EventsSection />
    </>
  );
}
