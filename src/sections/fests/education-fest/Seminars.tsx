import { MapPin, Clock, Calendar } from "lucide-react";

const seminarData = [
  {
    id: 1,
    day: "Day 1",
    date: "May 17, 2026",
    time: "11:00 AM – 1:30 PM",
    venue: "Shadhinota Auditorium",
    type: "Seminar",
    title: "Navigating Uncertainty: Bangladesh's Job Market Amid Global Conflict",
    description:
      "Industry leaders from banking, automotive, FMCG, and academia come together to discuss the evolving career landscape in Bangladesh, strategies for navigating uncertainty, and what skills will define the future workforce.",
    speakers: [
      {
        name: "Mahia Juned",
        designation: "Additional Managing Director, COO & CAMLCO",
        org: "City Bank PLC",
        highlight: "18+ years at City Bank",
      },
      {
        name: "Dr. Md. Hasib Uddin",
        designation: "Director",
        org: "Audi Bangladesh (Progress Motors Imports Ltd)",
        highlight: "Director, Brand BGMEA",
      },
      {
        name: "Mohammad Towfique Hasan",
        designation: "Chief Business Development Officer (CBDO)",
        org: "Akij Resource",
        highlight: "Former Head, Robi Axiata New Business",
      },
      {
        name: "Nadia Newaz Rimi",
        designation: "Professor",
        org: "Dhaka University",
        highlight: "PhD – Sustainable Management, USM Malaysia",
      },
    ],
    moderator: {
      name: "Sadman Kabir",
      designation: "Assistant Professor of Finance",
      org: "Department of Business Administration – General, BUP",
    },
  },
  {
    id: 2,
    day: "Day 1",
    date: "May 17, 2026",
    time: "2:30 PM – 4:00 PM",
    venue: "Shadhinota Auditorium",
    type: "Presentation",
    sponsor: "MetLife Bangladesh",
    title:
      "Inside the Industry: Decoding Modern Careers Through Evolving Roles, Skills & Financial Realities",
    description:
      "A deep dive into the shifting dynamics of careers in Bangladesh — how roles are evolving, what skills employers actually value, and how to navigate the financial realities of starting your professional journey.",
    speakers: [
      {
        name: "Tauhidul Alam",
        designation: "Assistant Managing Director & CHRO",
        org: "MetLife Bangladesh",
        highlight:
          "Top 100 Most Influential Global HR Professional – CHRO Asia 2016",
      },
    ],
  },
  {
    id: 3,
    day: "Day 2",
    date: "May 18, 2026",
    time: "10:00 AM – 11:30 AM",
    venue: "Shadhinota Auditorium",
    type: "Presentation",
    sponsor: "Robi",
    title: "AI and Relevant Skills in the Booming Industry of TeleCom",
    description:
      "An expert-led session exploring how artificial intelligence is reshaping the telecommunications industry and what competencies students need to stay relevant in this fast-growing sector.",
    speakers: [
      {
        name: "To Be Announced",
        designation: "MD or Head of Departments",
        org: "Robi Axiata Limited",
        highlight: "Confirmed",
      },
    ],
  },
  {
    id: 4,
    day: "Day 2",
    date: "May 18, 2026",
    time: "12:00 PM – 1:00 PM",
    venue: "Bijoy Auditorium",
    type: "Presentation",
    sponsor: "Marico Bangladesh",
    title: "Presentation by Marico Bangladesh",
    description:
      "An insightful session by Marico Bangladesh on career opportunities, FMCG industry trends, and what it takes to build a successful career in a leading multinational organization.",
    speakers: [
      {
        name: "To Be Announced",
        designation: "MD or Head of Departments",
        org: "Marico Bangladesh",
        highlight: "Confirmed",
      },
    ],
  },
  {
    id: 5,
    day: "Day 2",
    date: "May 18, 2026",
    time: "1:30 PM – 3:30 PM",
    venue: "Shadhinota Auditorium",
    type: "Featured",
    sponsor: "City Bank PLC",
    title: "Meet The CEO",
    description:
      "An exclusive, high-impact session with the Managing Director & CEO of City Bank PLC — one of Bangladesh's most influential banking leaders. A rare opportunity to gain firsthand insights on leadership, banking, and building a purpose-driven career.",
    speakers: [
      {
        name: "Mashrur Arefin",
        designation: "Managing Director & CEO",
        org: "City Bank PLC",
        highlight: "CEO of the Year – Bangladesh C-Suite Awards 2025",
      },
    ],
  },
];

const typeColors: Record<string, string> = {
  Seminar: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Presentation: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Featured: "bg-amber-500/20 text-amber-300 border-amber-500/30",
};

export default function SeminarsSection() {
  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: "#020C2B" }}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="mb-14">
          <span className="section-label mb-4 block">Knowledge Sessions</span>
          <div className="flex items-center gap-4">
            <h2 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-white font-heading">
              SEMINARS &amp;{" "}
              <span className="text-blue-400">PRESENTATIONS</span>
            </h2>
            <div className="flex-1 h-1 bg-white hidden lg:block" />
          </div>
        </div>

        {/* Sessions */}
        <div className="space-y-8">
          {seminarData.map((session) => (
            <div
              key={session.id}
              className="rounded-2xl border border-white/10 overflow-hidden hover:border-blue-500/40 transition-all duration-300 group"
            >
              {/* Top bar */}
              <div className="bg-white/5 px-6 py-4 flex flex-wrap items-center gap-3">
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full border ${typeColors[session.type] ?? typeColors.Presentation}`}
                >
                  {session.type}
                </span>
                {session.sponsor && (
                  <span className="text-xs text-gray-400 font-medium">
                    {session.sponsor}
                  </span>
                )}
                <span className="ml-auto text-xs text-gray-500">
                  {session.day}
                </span>
              </div>

              <div className="p-6 lg:p-8">
                {/* Title */}
                <h3 className="text-white text-lg sm:text-2xl font-bold font-heading mb-3 group-hover:text-blue-300 transition-colors">
                  {session.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-3xl">
                  {session.description}
                </p>

                {/* Meta info */}
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 text-blue-400" />
                    <span>{session.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Clock className="w-4 h-4 text-blue-400" />
                    <span>{session.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    <span>{session.venue}</span>
                  </div>
                </div>

                {/* Speakers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {session.speakers.map((speaker, i) => (
                    <div
                      key={i}
                      className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-blue-500/30 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-600/30 flex items-center justify-center mb-3">
                        <span className="text-blue-300 font-bold text-sm">
                          {speaker.name === "To Be Announced"
                            ? "?"
                            : speaker.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .slice(0, 2)}
                        </span>
                      </div>
                      <p className="text-white font-semibold text-sm mb-1">
                        {speaker.name}
                      </p>
                      <p className="text-gray-400 text-xs mb-1">
                        {speaker.designation}
                      </p>
                      <p className="text-blue-400 text-xs font-medium mb-2">
                        {speaker.org}
                      </p>
                      <p className="text-gray-500 text-xs italic">
                        {speaker.highlight}
                      </p>
                    </div>
                  ))}

                  {/* Moderator if exists */}
                  {session.moderator && (
                    <div className="bg-purple-500/10 rounded-xl p-4 border border-purple-500/20">
                      <span className="text-purple-300 text-xs font-bold uppercase tracking-wider block mb-2">
                        Moderator
                      </span>
                      <p className="text-white font-semibold text-sm mb-1">
                        {session.moderator.name}
                      </p>
                      <p className="text-gray-400 text-xs mb-1">
                        {session.moderator.designation}
                      </p>
                      <p className="text-purple-300 text-xs font-medium">
                        {session.moderator.org}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
