"use client";

import Image from "next/image";

const affiliationLogos = [
  { name: "Brac", logo: "/affiliations/brac.svg" },
  { name: "IDLC", logo: "/affiliations/idlc.svg" },
  { name: "Telenor", logo: "/gp.png" },
  { name: "BAT", logo: "/affiliations/bat.svg" },
  { name: "Bkash", logo: "/affiliations/bkash.svg" },
  { name: "IPDC", logo: "/affiliations/ipdc.svg" },
  { name: "Perfetti", logo: "/affiliations/perfetti.svg" },
  { name: "Yellow", logo: "/affiliations/yellow.svg" },
  { name: "Shikho", logo: "/affiliations/shikho.png" },
  { name: "Radio Carnival", logo: "/affiliations/radiocarnival.svg" },
  { name: "Sailor", logo: "/affiliations/sailor.svg" },
  { name: "Nagad", logo: "/affiliations/nagad.svg" },
  { name: "SMC", logo: "/affiliations/smc.svg" },
  { name: "Daraz", logo: "/affiliations/daraz.svg" },
  { name: "Aarong", logo: "/affiliations/aarong.svg" },
  { name: "Uniliver", logo: "/affiliations/uniliver.svg" },
  { name: "Robi", logo: "/affiliations/robi.svg" },
  { name: "Banglalink", logo: "/affiliations/banglalink.svg" },
  { name: "Marico", logo: "/affiliations/marico.svg" },
  { name: "Grameenphone", logo: "/affiliations/gp.svg" },
  { name: "TB", logo: "/affiliations/trust.svg" },
  { name: "Dabur", logo: "/affiliations/dabur.svg" },
  { name: "Upay", logo: "/affiliations/upay.svg" },
  { name: "The Daily Star", logo: "/affiliations/thedailystar.svg" },
  { name: "The Financial Express", logo: "/affiliations/thefinancialexpress.svg" },
  { name: "Selise", logo: "/affiliations/selise.svg" },
  { name: "10 Minute School", logo: "/affiliations/10minuteschool.svg" },
  { name: "Beximco", logo: "/affiliations/beximco.svg" },
  { name: "OB", logo: "/affiliations/ob.svg" },
  { name: "Augmedix", logo: "/affiliations/augmedix.svg" },
  { name: "Interactive Cares", logo: "/affiliations/interactivecares.svg" },
  { name: "Bikroy.com", logo: "/affiliations/bikroydotcom.svg" },
  { name: "Yamaha", logo: "/affiliations/yamaha.svg" },
  { name: "Bb", logo: "/affiliations/bb.svg" },
];

const LogoCard = ({ name, logo }: { name: string; logo: string }) => (
  <div className="flex-shrink-0 w-32 h-32 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-3">
    <Image
      src={logo || "/placeholder.svg"}
      alt={`${name} logo`}
      width={100}
      height={100}
      className="hover:scale-105 transition-all"
    />
  </div>
);

const ScrollingRow = ({
  logos,
  direction = "left",
}: {
  logos: typeof affiliationLogos;
  direction?: "left" | "right";
}) => {
  const animationStyle =
    direction === "left"
      ? { animation: "scroll-left 60s linear infinite" }
      : { animation: "scroll-right 60s linear infinite" };

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div className="inline-flex" style={animationStyle}>
        {/* First set of logos */}
        {logos.map((logo, index) => (
          <LogoCard key={`first-${index}`} name={logo.name} logo={logo.logo} />
        ))}
        {/* Duplicate set for seamless loop */}
        {logos.map((logo, index) => (
          <LogoCard key={`second-${index}`} name={logo.name} logo={logo.logo} />
        ))}
        {/* Third set to ensure smooth transition */}
        {logos.map((logo, index) => (
          <LogoCard key={`third-${index}`} name={logo.name} logo={logo.logo} />
        ))}
      </div>
    </div>
  );
};

export default function Affiliation() {
  return (
    <>
      <section className="w-full mb-40 py-20 bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300">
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
            <ScrollingRow logos={affiliationLogos} direction="left" />

            {/* Second Row - Scrolling Right */}
            <ScrollingRow logos={affiliationLogos} direction="right" />
          </div>
        </div>
      </section>
    </>
  );
}
