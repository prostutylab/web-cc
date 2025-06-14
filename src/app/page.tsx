import Affiliation from "@/sections/home/affiliation";
import EventsSection from "@/sections/home/events";
import HeroSection from "@/sections/home/hero";

// app/page.tsx or app/home/page.tsx

export const metadata = {
  title: "BUP Career Club | Empowering Futures",
  description:
    "Official site of BUP Career Club. Explore events, affiliations, and Activities.",
  keywords: [
    "BUP Career Club",
    "BUPCC",
    "career club",
    "BUP",
    "Bangladesh University Of Professionals",
    "bup",
    "BUP students",
  ],
  openGraph: {
    title: "BUP Career Club",
    description: "Empowering the Future Leaders.",
    url: "https://bupcareerclub.vercel.app",
    siteName: "BUP Career Club",
    images: [
      {
        url: "/logo.png",
        width: 200,
        height: 167,
        alt: "BUP Career Club Banner",
      },
    ],
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <EventsSection />
      <Affiliation />
    </>
  );
}
