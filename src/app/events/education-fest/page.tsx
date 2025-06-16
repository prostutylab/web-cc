import BoothSection from "@/sections/fests/career-fest/Booth";
import CountdownSection from "@/sections/fests/career-fest/Countdown";
import HeroSection from "@/sections/fests/career-fest/Hero";
import PartnersSection from "@/sections/fests/career-fest/Partners";
import ScheduleSection from "@/sections/fests/career-fest/Schedulesection";
import SpeakersSection from "@/sections/fests/career-fest/Panelists";

const CareerFest = () => {
  return (
    <>
      <HeroSection />
      <CountdownSection />
      <SpeakersSection />
      <ScheduleSection />
      <BoothSection />
      <PartnersSection />
    </>
  );
};

export default CareerFest;
