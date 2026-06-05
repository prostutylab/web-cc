import Affiliation from "@/sections/home/affiliation";
import EventsSection from "@/sections/home/events";
import HeroSection from "@/sections/home/hero";
import UpcomingEvent from "@/sections/home/upcomingEvent";
import CvBankPromo from "@/sections/home/cvBankPromo";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CvBankPromo />
      <Affiliation />
      {/* <UpcomingEvent /> */}
      <EventsSection />
    </>
  );
}
