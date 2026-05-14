import ScrollingRow from "@/components/ScrollingRow";
import FadeIn from "@/components/FadeIn";

const row1: { name: string; logo: string }[] = [
  { name: "City Bank PLC",           logo: "/affiliations/signature/city-bank.svg" },
  { name: "Trust Bank PLC",          logo: "/affiliations/signature/trust-bank.png" },
  { name: "BMTF",                    logo: "/affiliations/signature/bmtf.png" },
  { name: "Robi",                    logo: "/affiliations/robi.svg" },
  { name: "The Business Standard",   logo: "/affiliations/tbs.svg" },
  { name: "Aarong",                  logo: "/affiliations/aarong.svg" },
  { name: "Marico",                  logo: "/affiliations/marico.svg" },
  { name: "bKash",                   logo: "/affiliations/bkash.svg" },
  { name: "Pathao",                  logo: "/affiliations/pathao.svg" },
  { name: "Nagad",                   logo: "/affiliations/nagad.svg" },
  { name: "BRAC NGO",                logo: "/affiliations/brac.svg" },
  { name: "IDLC",                    logo: "/affiliations/idlc.svg" },
  { name: "IPDC",                    logo: "/affiliations/ipdc.svg" },
  { name: "MetLife",                 logo: "/affiliations/metlife.svg" },
  { name: "Chevron Bangladesh",      logo: "/affiliations/chevron.svg" },
  { name: "Singer Bangladesh",       logo: "/affiliations/singer.svg" },
  { name: "Avery Dennison",          logo: "/affiliations/avery-dennison.png" },
  { name: "Guardian Life Insurance", logo: "/affiliations/guardian-life.svg" },
  { name: "Ispahani Tea",            logo: "/affiliations/ispahani.png" },
  { name: "PRAN",                    logo: "/affiliations/pran.png" },
  { name: "Akij Resource",           logo: "/affiliations/akij-resource.jpg" },
  { name: "Panjeree",                logo: "/affiliations/panjeree.png" },
];

const row2: { name: string; logo: string }[] = [
  { name: "BRAC Bank",               logo: "/affiliations/brac-bank.svg" },
  { name: "ACI Limited",             logo: "/affiliations/aci.png" },
  { name: "NextJobz",                logo: "/affiliations/nextjobz.png" },
  { name: "CarryBee Express",        logo: "/affiliations/carrybee.png" },
  { name: "Get Levrg",               logo: "/affiliations/get-levrg.webp" },
  { name: "Dot Birth Limited",       logo: "/affiliations/dot-birth.png" },
  { name: "Banglavision",            logo: "/affiliations/banglavision.png" },
  { name: "American & Efird",        logo: "/affiliations/american-efird.gif" },
  { name: "Renata Limited",          logo: "/affiliations/renata.png" },
  { name: "NCC Bank",                logo: "/affiliations/ncc-bank.png" },
  { name: "ACME Laboratories",       logo: "/affiliations/acme.png" },
  { name: "Popular Pharma",          logo: "/affiliations/popular-pharma.png" },
  { name: "Meghna Bank",             logo: "/affiliations/meghna-bank.png" },
  { name: "Foodi",                   logo: "/affiliations/foodi.png" },
  { name: "UNYSAB",                  logo: "/affiliations/unysab.png" },
  { name: "Savoy",                   logo: "/affiliations/savoy.png" },
  { name: "Leads Corp Ltd",          logo: "/affiliations/leads-corp.png" },
  { name: "New Zealand Dairy",       logo: "https://ik.imagekit.io/byifopar1n/companies/NZD.png?updatedAt=1750312112767" },
  { name: "Infogram",                logo: "https://ik.imagekit.io/byifopar1n/companies/infogram.png?updatedAt=1750312111481" },
  { name: "Apex",                    logo: "https://ik.imagekit.io/byifopar1n/companies/apex.png?updatedAt=1750366346397" },
  { name: "Edison Real Estate",      logo: "https://ik.imagekit.io/byifopar1n/companies/EDISON.png?updatedAt=1750457501037" },
  { name: "Marks The Headlines",     logo: "/affiliations/marks.png" },
  { name: "Shutter Lens",            logo: "/affiliations/shutter-lens.png" },
  { name: "CPC",                     logo: "/affiliations/cpc.png" },
];

const sponsors = [
  {
    role: "Title Sponsor",
    name: "The City Bank PLC",
    logo: "/affiliations/signature/city-bank.svg",
    // Colored logo — show on white card
    dark: false,
  },
  {
    role: "Power Sponsor",
    name: "Trust Bank PLC",
    logo: "/affiliations/signature/trust-bank.png",
    dark: false,
  },
  {
    role: "Co-Powered By",
    name: "BMTF",
    logo: "/affiliations/signature/bmtf.png",
    // BMTF logo is light/white — must sit on a dark card
    dark: false,
  },
];

export default function ParticipantsSection() {
  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: "#020C2B" }}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">

        {/* ── Section header — centred ─────────────────────────────── */}
        <FadeIn direction="up" className="text-center mb-12 lg:mb-16">
          <span className="section-label mb-4 block text-center">
            Est. Participants
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white font-heading mb-4">
            PARTICIPATING{" "}
            <span className="text-blue-400">ORGANIZATIONS</span>
          </h2>
          <p className="text-gray-400 text-base lg:text-lg max-w-2xl mx-auto">
            40+ leading corporate and multinational organizations joining BUP
            Career &amp; Education Fest 2026 — spanning banking, telecom, FMCG,
            pharma, fintech, NGO, and more.
          </p>
        </FadeIn>

        {/* ── Sponsors ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
          {sponsors.map((s, i) => (
            <FadeIn key={i} direction="up" delay={0.1 + i * 0.1}>
            <div
              className={`rounded-2xl p-6 border flex flex-col items-center text-center transition-colors hover:border-blue-500/50 ${
                s.dark
                  ? "bg-white/5 border-white/10"
                  : "bg-white border-gray-100"
              }`}
            >
              <span
                className={`text-xs font-bold uppercase tracking-widest mb-5 ${
                  s.dark ? "text-blue-400" : "text-primary"
                }`}
              >
                {s.role}
              </span>
              <div className="h-14 flex items-center justify-center mb-4">
                <img
                  src={s.logo}
                  alt={s.name}
                  className="max-h-full max-w-[160px] object-contain"
                />
              </div>
              <p
                className={`font-semibold text-sm ${
                  s.dark ? "text-white" : "text-gray-800"
                }`}
              >
                {s.name}
              </p>
            </div>
            </FadeIn>
          ))}
        </div>

        {/* ── Divider ──────────────────────────────────────────────── */}
        <div className="h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent mb-14" />

        {/* ── Scrolling rows ───────────────────────────────────────── */}
        <div className="space-y-8">
          <ScrollingRow logos={row1} direction="left" />
          <ScrollingRow logos={row2} direction="right" />
        </div>

      </div>
    </section>
  );
}
