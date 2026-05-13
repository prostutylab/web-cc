import HeroSection from "@/sections/fests/education-fest/Hero";
import CountdownSection from "@/sections/fests/education-fest/Countdown";
import SeminarsSection from "@/sections/fests/education-fest/Seminars";
import ScheduleSection from "@/sections/fests/education-fest/Schedule";
import TalentHubSection from "@/sections/fests/education-fest/TalentHub";
import ParticipantsSection from "@/sections/fests/education-fest/Participants";

const EducationFest = () => {
  return (
    <>
      <HeroSection />
      <CountdownSection />
      <TalentHubSection />
      <SeminarsSection />
      <ScheduleSection />
      <ParticipantsSection />
    </>
  );
};

export default EducationFest;
