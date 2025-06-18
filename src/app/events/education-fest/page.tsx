import BoothSection from "@/sections/fests/career-fest/Booth";
import CountdownSection from "@/sections/fests/career-fest/Countdown";
import HeroSection from "@/sections/fests/career-fest/Hero";
import PartnersSection from "@/sections/fests/career-fest/Partners";
import ScheduleSection from "@/sections/fests/career-fest/Schedulesection";

import PanelistSection from "@/sections/fests/career-fest/Panelists";
import LiveSessionsSection from "@/sections/fests/career-fest/LiveSession";

const CareerFest = () => {
  return (
    <>
      <HeroSection />
      <CountdownSection />
      <LiveSessionsSection />
      <PanelistSection />
      <ScheduleSection />
      <BoothSection />
      <PartnersSection />
    </>
  );
};

export default CareerFest;
