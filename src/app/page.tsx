import prisma from "@/lib/prisma";
import { activeJobWhere } from "@/lib/jobs";
import { getClosedJobIds, withDeadlines } from "@/lib/optionalColumns";
import Affiliation from "@/sections/home/affiliation";
import CvBankPromo from "@/sections/home/cvBankPromo";
import EventsSection from "@/sections/home/events";
import FeaturedEvent from "@/sections/home/featuredEvent";
import HeroSection from "@/sections/home/hero";
import LatestJobs from "@/sections/home/latestJobs";
import Offers from "@/sections/home/offers";
import PartnerCta from "@/sections/home/partnerCta";

// Rebuilt at most every 5 minutes, so new jobs and the event status stay fresh
// without querying the database on every visit.
export const revalidate = 300;

async function getLatestJobs() {
  try {
    const rows = await prisma.job.findMany({
      where: activeJobWhere(await getClosedJobIds()),
      orderBy: { Timestamp: "desc" },
      take: 3,
      select: {
        id: true,
        company: true,
        position: true,
        location: true,
        type: true,
        workMode: true,
        companyImage: true,
        Timestamp: true,
      },
    });
    return await withDeadlines(rows);
  } catch (error) {
    // The home page must still load if the database is unreachable.
    console.error("Latest jobs query failed:", error);
    return [];
  }
}

export default async function Home() {
  const jobs = await getLatestJobs();

  return (
    <>
      <HeroSection />
      <Offers />
      <FeaturedEvent />
      <CvBankPromo />
      <LatestJobs jobs={jobs} />
      <EventsSection />
      <Affiliation />
      <PartnerCta />
    </>
  );
}
