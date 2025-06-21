
import PartnerCard from "@/components/PartnerCard";
import ScrollingRow from "@/components/ScrollingRow";

const leftPartners = [
  {
    id: 1,
    name: "Mobil",
    logo: "https://ik.imagekit.io/byifopar1n/companies/mobil.png",
  },
  {
    id: 2,
    name: "Link3",
    logo: "https://ik.imagekit.io/byifopar1n/companies/link3.png",
  },
  {
    id: 3,
    name: "Infogram",
    logo: "https://ik.imagekit.io/byifopar1n/companies/infogram.png",
  },
  {
    id: 4,
    name: "Dhaka Bank PLC.",
    logo: "https://ik.imagekit.io/byifopar1n/companies/db.png",
  },
  {
    id: 5,
    name: "AKIJ Resource",
    logo: "https://ik.imagekit.io/byifopar1n/companies/akij.png",
  },
  {
    id: 8734,
    name: "TBS",
    logo: "https://ik.imagekit.io/byifopar1n/companies/TBS.png",
  },
  {
    id: 5678,
    name: "Shanta Asset Management",
    logo: "https://ik.imagekit.io/byifopar1n/companies/shanta%20asset%20management.png?updatedAt=1750457503131",
  },
  {
    id: 1230,
    name: "TBS Graduate",
    logo: "https://ik.imagekit.io/byifopar1n/companies/TBS%20Graduate.png?updatedAt=1750458293805",
  },
  {
    id: 4567,
    name: "Shanta Life",
    logo: "https://ik.imagekit.io/byifopar1n/companies/Shanta%20life.png?updatedAt=1750457503081",
  },
  {
    id: 3456,
    name: "ACNABIN",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ACNABIN.png",
  },
  {
    id: 2345,
    name: "Marico",
    logo: "https://ik.imagekit.io/byifopar1n/companies/Marico.png",
  },
  {
    id: 78912,
    name: "The Financial Xpress",
    logo: "https://ik.imagekit.io/byifopar1n/companies/thefinexpress?updatedAt=1750462314716",
  },
  {
    id: 67890,
    name: "ACE Advisory",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ACE%20Advisory.png?updatedAt=1750428625938",
  },
  {
    id: 89012,
    name: "Zatiq",
    logo: "https://ik.imagekit.io/byifopar1n/companies/zatiq.png",
  },
  {
    id: 1234,
    name: "Sunquick",
    logo: "https://ik.imagekit.io/byifopar1n/companies/sunquick.png",
  },
  {
    id: 98765,
    name: "Patrika",
    logo: "https://ik.imagekit.io/byifopar1n/companies/patrika.png",
  },
  {
    id: 44556,
    name: "East Coast Group",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ecg.png",
  },
  {
    id: 22334,
    name: "IDLC",
    logo: "https://ik.imagekit.io/byifopar1n/companies/idlc.png",
  },
  {
    id: 33445,
    name: "AMA",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ama.png",
  },
];

const rightPartners = [
  {
    id: 2109,
    name: "Shwarma Damasco",
    logo: "https://ik.imagekit.io/byifopar1n/companies/shwarma%20damasco.png?updatedAt=1750457503292",
  },
  {
    id: 9876,
    name: "Pathao",
    logo: "https://ik.imagekit.io/byifopar1n/companies/Pathao.png",
  },
  {
    id: 6789,
    name: "Ecolery",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ecolery.png",
  },
  {
    id: 9012,
    name: "Edison",
    logo: "https://ik.imagekit.io/byifopar1n/companies/EDISON.png",
  },
  {
    id: 5679,
    name: "Hasan Mohin",
    logo: "https://ik.imagekit.io/byifopar1n/companies/HASAN%20MOHIN.png?updatedAt=1750457500548",
  },
  {
    id: 34567,
    name: "Eastern Bank",
    logo: "https://ik.imagekit.io/byifopar1n/companies/EASTERN%20bank.png?updatedAt=1750457500487",
  },
  {
    id: 90123,
    name: "AKIJ Telcom",
    logo: "https://ik.imagekit.io/byifopar1n/companies/akij%20telcom.png?updatedAt=1750457500273",
  },
  {
    id: 12345,
    name: "IECC",
    logo: "https://ik.imagekit.io/byifopar1n/companies/iecc.png",
  },
  {
    id: 23456,
    name: "APEX",
    logo: "https://ik.imagekit.io/byifopar1n/companies/apex.png",
  },
  {
    id: 45678,
    name: "TK",
    logo: "https://ik.imagekit.io/byifopar1n/companies/tk.png",
  },
  {
    id: 56789,
    name: "StudyIn",
    logo: "https://ik.imagekit.io/byifopar1n/companies/studyin.png",
  },
  {
    id: 21098,
    name: "RFL",
    logo: "https://ik.imagekit.io/byifopar1n/companies/rfl.png",
  },
  {
    id: 12345,
    name: "Maces",
    logo: "https://ik.imagekit.io/byifopar1n/companies/maces.png",
  },
  {
    id: 67890,
    name: "Mentors",
    logo: "https://ik.imagekit.io/byifopar1n/companies/mentors.png",
  },
  {
    id: 23456,
    name: "Reckitt",
    logo: "https://ik.imagekit.io/byifopar1n/companies/reckitt.png",
  },
  {
    id: 89012,
    name: "Omera",
    logo: "https://ik.imagekit.io/byifopar1n/companies/omera.png",
  },
  {
    id: 34567,
    name: "NZD",
    logo: "https://ik.imagekit.io/byifopar1n/companies/NZD.png",
  },
  {
    id: 1234,
    name: "Rancon",
    logo: "https://ik.imagekit.io/byifopar1n/companies/rancon.png",
  },
  {
    id: 77889,
    name: "Augmedix",
    logo: "https://ik.imagekit.io/byifopar1n/companies/augmedix.png",
  },
  {
    id: 55667,
    name: "BB",
    logo: "https://ik.imagekit.io/byifopar1n/companies/bb.png",
  },
  {
    id: 88990,
    name: "City",
    logo: "https://ik.imagekit.io/byifopar1n/companies/city.png",
  },
  {
    id: 66778,
    name: "Futurenation",
    logo: "https://ik.imagekit.io/byifopar1n/companies/futurenation.png",
  },
  {
    id: 99001,
    name: "BAT",
    logo: "https://ik.imagekit.io/byifopar1n/companies/bat.png",
  },
];



const partners = [
  {
    id: 1,
    name: "East Coast Group",
    role: "Official Title Sponsor",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ecg.png?updatedAt=1750312107915",
  },
  {
    id: 2,
    name: "Mentors'",
    role: "Power Sponsor",
    logo: "https://ik.imagekit.io/byifopar1n/companies/mentors.png?updatedAt=1750312112777",
  },
  {
    id: 4,
    name: "AMA Coffee",
    role: "Coffee Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ama.png?updatedAt=1750312107847",
  },

  {
    id: 6,
    name: "Reckitt",
    role: "Event Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/reckitt.png?updatedAt=1750312112811",
  },
  {
    id: 9,
    name: "Infogram",
    role: "Digital Media Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/infogram.png?updatedAt=1750312111481",
  },
  {
    id: 7,
    name: "TK Group",
    role: "Hydration Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/tk.png?updatedAt=1750312116848",
  },
  {
    id: 8,
    name: "Sunquick",
    role: "Beverage Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/sunquick.png?updatedAt=1750312116755",
  },
  {
    id: 5,
    name: "City Bank PLC",
    role: "Banking Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/city.png?updatedAt=1750312107888",
  },
  {
    id: 3,
    name: "The Business Standard",
    role: "Print Media Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/TBS.png?updatedAt=1750457503357",
  },
  {
    id: 10,
    name: "Ajker Patrika",
    role: "Print Media Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/patrika.png?updatedAt=1750312112866",
  },
  {
    id: 12,
    name: "The Financial Express",
    role: "Print Media Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/thefinexpress?updatedAt=1750462314716",
  },
  {
    id: 11,
    name: "TBS Graduate",
    role: "Youth Engagement Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/TBS%20Graduate.png?updatedAt=1750458293805",
  },
  {
    id: 14,
    name: "Futurenation",
    role: "Upskilling Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/futurenation.png?updatedAt=1750312107743",
  },
  {
    id: 13,
    name: "Ecolery",
    role: "Sustainability Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ecolery.png?updatedAt=1750457501083",
  },
  {
    id: 15,
    name: "Shwarma Damasco",
    role: "Food Partner",
    logo: "https://ik.imagekit.io/byifopar1n/companies/shwarma%20damasco.png?updatedAt=1750457503292",
  },

  //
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-8">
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
            <ScrollingRow logos={leftPartners} direction="left" />
            <ScrollingRow logos={rightPartners} direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
}
