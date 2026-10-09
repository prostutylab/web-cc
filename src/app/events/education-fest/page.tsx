import type { Metadata } from "next";
import HeroSection from "@/sections/fests/education-fest/Hero";
import AboutSection from "@/sections/fests/education-fest/About";
import CountdownSection from "@/sections/fests/education-fest/Countdown";
import RecapSection from "@/sections/fests/education-fest/Recap";
import SessionsSection from "@/sections/fests/education-fest/Sessions";
import ScheduleSection from "@/sections/fests/education-fest/Schedule";
import GallerySection from "@/sections/fests/education-fest/Gallery";
import SponsorsSection from "@/sections/fests/education-fest/Sponsors";
import NextEditionSection from "@/sections/fests/education-fest/NextEdition";
import { formatEventDates, getEvent } from "@/lib/events";

const event = getEvent("education-fest");

export const metadata: Metadata = {
  title: `${event.name} ${event.edition}`,
  description: `${event.name} ${event.edition}, held ${formatEventDates(event) ?? ""} at Bangladesh University of Professionals: sessions, schedule, sponsors and participating organisations.`,
};

// The status (upcoming, ongoing, completed) comes from the dates in
// src/lib/events.ts, so the page switches from countdown to recap by itself.
// Rebuilt hourly so that switch happens without a redeploy.
export const revalidate = 3600;

export default function EducationFest() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <CountdownSection />
      <RecapSection />
      <SessionsSection />
      <ScheduleSection />
      <GallerySection />
      <SponsorsSection />
      <NextEditionSection />
    </main>
  );
}
