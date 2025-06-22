import PartnerCard from "@/components/PartnerCard";
import ScrollingRow from "@/components/ScrollingRow";

const leftPartners = [
  {
    id: 9876,
    name: "Shanta Asset Management",
    logo: "https://ik.imagekit.io/byifopar1n/companies/shanta%20asset%20management.png?updatedAt=1750457503131",
  },
  {
    id: 9012,
    name: "Pathao",
    logo: "https://ik.imagekit.io/byifopar1n/companies/Pathao.png?updatedAt=1750457503070",
  },
  {
    id: 5679,
    name: "Shanta Life",
    logo: "https://ik.imagekit.io/byifopar1n/companies/Shanta%20life.png?updatedAt=1750457503081",
  },
  {
    id: 34567,
    name: "Aarong",
    logo: "https://ik.imagekit.io/byifopar1n/companies/Aarong.png?updatedAt=1750457501166",
  },
  {
    id: 90123,
    name: "ACNBIN",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ACNABIN.png?updatedAt=1750457501064",
  },
  {
    id: 12345,
    name: "Edison Real Estate",
    logo: "https://ik.imagekit.io/byifopar1n/companies/EDISON.png?updatedAt=1750457501037",
  },
  {
    id: 23456,
    name: "Marico",
    logo: "https://ik.imagekit.io/byifopar1n/companies/Marico.png?updatedAt=1750457500821",
  },
  {
    id: 12345,
    name: "HASAN MOHIN",
    logo: "https://ik.imagekit.io/byifopar1n/companies/HASAN%20MOHIN.png?updatedAt=1750457500548",
  },
  {
    id: 89012,
    name: "EBL",
    logo: "https://ik.imagekit.io/byifopar1n/companies/EASTERN%20bank.png?updatedAt=1750457500487",
  },
  {
    id: 34567,
    name: "Akij Telcom",
    logo: "https://ik.imagekit.io/byifopar1n/companies/akij%20telcom.png?updatedAt=1750457500273",
  },
  {
    id: 1234,
    name: "iecc",
    logo: "https://ik.imagekit.io/byifopar1n/companies/iecc.png?updatedAt=1750457500008",
  },
  {
    id: 77889,
    name: "Ace Advisory",
    logo: "https://ik.imagekit.io/byifopar1n/companies/ACE%20Advisory.png?updatedAt=1750428625938",
  },
  {
    id: 55667,
    name: "Apex",
    logo: "https://ik.imagekit.io/byifopar1n/companies/apex.png?updatedAt=1750366346397",
  },
  {
    id: 99001,
    name: "Zatiq",
    logo: "https://ik.imagekit.io/byifopar1n/companies/zatiq.png?updatedAt=1750312116915",
  },
  {
    id: 454656,
    name: "RFL",
    logo: "https://ik.imagekit.io/byifopar1n/companies/rfl.png?updatedAt=1750312115764",
  },
];

const rightPartners = [
  {
    id: 9876,
    name: "TK Group",
    logo: "https://ik.imagekit.io/byifopar1n/companies/tk.png?updatedAt=1750312116848",
  },
  {
    id: 9012,
    name: "Sunquick",
    logo: "https://ik.imagekit.io/byifopar1n/companies/sunquick.png?updatedAt=1750312116755",
  },
  {
    id: 5679,
    name: "StudyIn",
    logo: "https://ik.imagekit.io/byifopar1n/companies/studyin.png?updatedAt=1750312115791",
  },
  {
    id: 34567,
    name: "Maces",
    logo: "https://ik.imagekit.io/byifopar1n/companies/maces.png?updatedAt=1750312112782",
  },
  {
    id: 90123,
    name: "Omera",
    logo: "https://ik.imagekit.io/byifopar1n/companies/omera.png?updatedAt=1750312112806",
  },
  {
    id: 12345,
    name: "NZD",
    logo: "https://ik.imagekit.io/byifopar1n/companies/NZD.png?updatedAt=1750312112767",
  },
  {
    id: 23456,
    name: "Rancon",
    logo: "https://ik.imagekit.io/byifopar1n/companies/rancon.png?updatedAt=1750312112686",
  },
  {
    id: 77889,
    name: "Mobil",
    logo: "https://ik.imagekit.io/byifopar1n/companies/mobil.png?updatedAt=1750312112665",
  },
  {
    id: 12345,
    name: "Link3",
    logo: "https://ik.imagekit.io/byifopar1n/companies/link3.png?updatedAt=1750312111567",
  },
  {
    id: 89012,
    name: "DB",
    logo: "https://ik.imagekit.io/byifopar1n/companies/db.png?updatedAt=1750312108089",
  },
  {
    id: 34567,
    name: "Akij Resources",
    logo: "https://ik.imagekit.io/byifopar1n/companies/akij.png?updatedAt=1750312107905",
  },
  {
    id: 1234,
    name: "Augmedix",
    logo: "https://ik.imagekit.io/byifopar1n/companies/augmedix.png?updatedAt=1750312107882",
  },
  {
    id: 77889,
    name: "IDLC",
    logo: "https://ik.imagekit.io/byifopar1n/companies/idlc.png?updatedAt=1750312107885",
  },
  {
    id: 55667,
    name: "BB",
    logo: "https://ik.imagekit.io/byifopar1n/companies/bb.png",
  },
  {
    id: 99001,
    name: "BAT",
    logo: "https://ik.imagekit.io/byifopar1n/companies/bat.png",
  },
  {
    id: 556656,
    name: "bKash",
    logo: "https://ik.imagekit.io/byifopar1n/companies/bkash.png?updatedAt=1750625833727",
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
];

export default function PartnersSection() {
  console.log(partners.length);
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
