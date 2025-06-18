import PartnerCard from "@/components/PartnerCard";
import ScrollingRow from "@/components/ScrollingRow";

const partnerLogos = [
  { name: "AKIJ", logo: "/partners/akij.png" },
  { name: "AMA", logo: "/partners/ama.png" },
  { name: "Augmedix", logo: "/partners/augmedix.png" },
  { name: "BAT", logo: "/partners/bat.png" },
  { name: "BRAC Bank", logo: "/partners/bb.png" },
  { name: "City Bank", logo: "/partners/city.png" },
  { name: "Dhaka Bank", logo: "/partners/db.png" },
  { name: "East Coast Group", logo: "/partners/ecg.png" },
  { name: "Futurenation", logo: "/partners/futurenation.png" },
  { name: "IDLC", logo: "/partners/idlc.png" },
  { name: "Infogram", logo: "/partners/infogram.png" },
  { name: "Link3", logo: "/partners/link3.png" },
  { name: "MACES", logo: "/partners/maces.png" },
  { name: "Mentors", logo: "/partners/mentors.png" },
  { name: "Mobil", logo: "/partners/mobil.png" },
  { name: "New Zealand Dairy", logo: "/partners/NZD.png" },
  { name: "Omera", logo: "/partners/omera.png" },
  { name: "Patrika", logo: "/partners/patrika.png" },
  { name: "Rancon", logo: "/partners/rancon.png" },
  { name: "Reckitt", logo: "/partners/reckitt.png" },
  { name: "RFL", logo: "/partners/rfl.png" },
  { name: "StudyIn", logo: "/partners/studyin.png" },
  { name: "Sunquick", logo: "/partners/sunquick.png" },
  { name: "TK Group", logo: "/partners/tk.png" },
  { name: "Zatiq", logo: "/partners/zatiq.png" },
];

const partners = [
  {
    id: 1,
    name: "East Coast Group",
    role: "Official Title Sponsor",
    logo: "/partners/ecg.png",
  },
  {
    id: 2,
    name: "Mentors'",
    role: "Power Sponsor",
    logo: "/partners/mentors.png",
  },
  {
    id: 4,
    name: "AMA Coffee",
    role: "Coffee Partner",
    logo: "/partners/ama.png",
  },

  {
    id: 6,
    name: "Reckitt",
    role: "Event Partner",
    logo: "/partners/reckitt.png",
  },
  {
    id: 9,
    name: "Infogram",
    role: "Digital Media Partner",
    logo: "/partners/infogram.png",
  },
  {
    id: 7,
    name: "TK Group",
    role: "Hydration Partner",
    logo: "/partners/tk.png",
  },
  {
    id: 8,
    name: "Sunquick",
    role: "Beverage Partner",
    logo: "/partners/sunquick.png",
  },
  {
    id: 5,
    name: "City Bank PLC",
    role: "Banking Partner",
    logo: "/partners/city.png",
  },
  {
    id: 3,
    name: "Ajker Patrika",
    role: "Media Partner",
    logo: "/partners/patrika.png",
  },
];

export default function PartnersSection() {
  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: "#020C2B" }}>
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12 lg:mb-16">
          <div className="flex-1 h-1 bg-white"></div>
          <h2 className="text-3xl lg:text-8xl font-bold text-white">
            OUR PARTNERS
          </h2>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {partners.map((partner) => (
            <PartnerCard
              key={partner.id}
              name={partner.name}
              role={partner.role}
              logo={partner.logo}
            />
          ))}
        </div>
        <div className="py-24">
          <h1 className="text-center text-white font-bold text-2xl lg:text-4xl xl:text-6xl">
            Participating organizations
          </h1>
          <div className="py-12 space-y-12">
            <ScrollingRow logos={partnerLogos} direction="left" />
            <ScrollingRow logos={partnerLogos} direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
}
