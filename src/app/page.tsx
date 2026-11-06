import { getFeaturedEvent } from "@/lib/events";
import Affiliation from "@/sections/home/affiliation";
import CvBankPromo from "@/sections/home/cvBankPromo";
import EventsSection from "@/sections/home/events";
import FeaturedEvent from "@/sections/home/featuredEvent";
import HeroSection from "@/sections/home/hero";
import Offers from "@/sections/home/offers";
import PartnerCta from "@/sections/home/partnerCta";

// Rebuilt at most every 5 minutes so the featured event status stays fresh. The
// home page reads no database data.
export const revalidate = 300;

export default function Home() {
  // The hero links to the featured event only while its registration is open.
  const featured = getFeaturedEvent();
  const announcement =
    featured?.status === "registration-open" && featured.event.registerHref
      ? {
          title: featured.event.edition
            ? `${featured.event.name} ${featured.event.edition}`
            : featured.event.name,
          href: featured.event.registerHref,
        }
      : null;

  return (
    <>
      <HeroSection announcement={announcement} />
      <Offers />
      <FeaturedEvent />
      <CvBankPromo />
      <EventsSection />
      <Affiliation />
      <PartnerCta />
    </>
  );
}
