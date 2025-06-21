import Affiliation from "@/sections/home/affiliation";
import EventsSection from "@/sections/home/events";
import HeroSection from "@/sections/home/hero";

// app/page.tsx or app/home/page.tsx
export default function Home() {
  return (
    <>
      <HeroSection />
      <EventsSection />
      <Affiliation />
    </>
  );
}
