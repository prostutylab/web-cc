"use client";

import ScrollingRow from "@/components/ScrollingRow";

const leftAffiliations = [
  { name: "Brac", logo: "/affiliations/brac.svg" },
  { name: "Telenor", logo: "/affiliations/gp.png" },
  { name: "Bkash", logo: "/affiliations/bkash.svg" },
  { name: "Perfetti", logo: "/affiliations/perfetti.svg" },
  { name: "Shikho", logo: "/affiliations/shikho.png" },
  { name: "Sailor", logo: "/affiliations/sailor.svg" },
  { name: "SMC", logo: "/affiliations/smc.svg" },
  { name: "Aarong", logo: "/affiliations/aarong.svg" },
  { name: "Robi", logo: "/affiliations/robi.svg" },
  { name: "Marico", logo: "/affiliations/marico.svg" },
  { name: "TB", logo: "/affiliations/trust.svg" },
  { name: "Upay", logo: "/affiliations/upay.svg" },
  {
    name: "The Financial Express",
    logo: "/affiliations/thefinancialexpress.svg",
  },
  { name: "10 Minute School", logo: "/affiliations/10minuteschool.svg" },
  { name: "OB", logo: "/affiliations/ob.svg" },
  { name: "Interactive Cares", logo: "/affiliations/interactivecares.svg" },
  { name: "Yamaha", logo: "/affiliations/yamaha.svg" },
];

const rightAffiliations = [
  { name: "IDLC", logo: "/affiliations/idlc.svg" },
  { name: "BAT", logo: "/affiliations/bat.svg" },
  { name: "IPDC", logo: "/affiliations/ipdc.svg" },
  { name: "Yellow", logo: "/affiliations/yellow.svg" },
  { name: "Radio Carnival", logo: "/affiliations/radiocarnival.svg" },
  { name: "Nagad", logo: "/affiliations/nagad.svg" },
  { name: "Daraz", logo: "/affiliations/daraz.svg" },
  { name: "Uniliver", logo: "/affiliations/uniliver.svg" },
  { name: "Banglalink", logo: "/affiliations/banglalink.svg" },
  { name: "Grameenphone", logo: "/affiliations/gp.svg" },
  { name: "Dabur", logo: "/affiliations/dabur.svg" },
  { name: "The Daily Star", logo: "/affiliations/thedailystar.svg" },
  { name: "Selise", logo: "/affiliations/selise.svg" },
  { name: "Beximco", logo: "/affiliations/beximco.svg" },
  { name: "Augmedix", logo: "/affiliations/augmedix.svg" },
  { name: "Bikroy.com", logo: "/affiliations/bikroydotcom.svg" },
  { name: "Bb", logo: "/affiliations/bb.svg" },
];

export default function Affiliation() {
  return (
    <>
      <section className="w-full py-20 bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300">
        <div className="container mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-center uppercase bg-gradient-to-r from-[#6aa5ff] via-[#3a77ff] to-[#56b0ff] text-transparent bg-clip-text">
              Affiliations
            </h2>
          </div>

          {/* Logo Rows */}
          <div className="space-y-12">
            {/* First Row - Scrolling Left */}
            <ScrollingRow logos={leftAffiliations} direction="left" />

            {/* Second Row - Scrolling Right */}
            <ScrollingRow logos={rightAffiliations} direction="right" />
          </div>
        </div>
      </section>
    </>
  );
}
