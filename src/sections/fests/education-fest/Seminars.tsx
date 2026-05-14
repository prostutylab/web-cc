import { MapPin, Clock, Calendar, Mic, Star } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const panelDiscussion = {
  day: "Day 1",
  date: "May 17, 2026",
  time: "11:00 AM – 1:30 PM",
  venue: "Shadhinota Auditorium",
  coverImage: "/events/panel-discussion/panel-discussion.png",
  title:
    "Navigating Uncertainty: Bangladesh's Job Market Amid Global Conflict",
  description:
    "Industry leaders from banking, automotive, FMCG, and academia come together to discuss the evolving career landscape in Bangladesh, strategies for navigating uncertainty, and what skills will define the future workforce.",
  speakers: [
    {
      name: "Mahia Juned",
      designation: "Additional Managing Director, COO & CAMLCO",
      org: "City Bank PLC",
      highlight: "18+ years at City Bank",
      image: "/events/panel-discussion/mahia-juned.png",
    },
    {
      name: "Dr. Md. Hasib Uddin",
      designation: "Director",
      org: "Audi Bangladesh",
      highlight: "Director, Brand BGMEA",
      image: "/events/panel-discussion/hasib-uddin.png",
    },
    {
      name: "Mohammad Towfique Hasan",
      designation: "Chief Business Development Officer",
      org: "Akij Resource",
      highlight: "Former Head, Robi Axiata New Business",
      image: "/events/panel-discussion/towfique-hasan.png",
    },
    {
      name: "Nadia Newaz Rimi",
      designation: "Professor",
      org: "Dhaka University",
      highlight: "PhD – Sustainable Management, USM Malaysia",
      image: "/events/panel-discussion/nadia-newaz.png",
    },
  ],
  moderator: {
    name: "Sadman Kabir",
    designation: "Assistant Professor of Finance",
    org: "Department of Business Administration – General, BUP",
  },
};

const presentations = [
  {
    id: 2,
    day: "Day 1",
    date: "May 17, 2026",
    time: "2:30 PM – 4:00 PM",
    venue: "Shadhinota Auditorium",
    sponsor: "MetLife Bangladesh",
    title:
      "Inside the Industry: Decoding Modern Careers Through Evolving Roles, Skills & Financial Realities",
    description:
      "A deep dive into the shifting dynamics of careers in Bangladesh — how roles are evolving, what skills employers actually value, and how to navigate the financial realities of starting your professional journey.",
    speaker: {
      name: "Tauhidul Alam",
      designation: "Assistant Managing Director & CHRO",
      org: "MetLife Bangladesh",
      highlight: "Top 100 Most Influential Global HR Professional – CHRO Asia 2016",
      image: "/events/presentation/tauhidul-alam.png",
    },
  },
  {
    id: 3,
    day: "Day 2",
    date: "May 18, 2026",
    time: "10:00 AM – 11:30 AM",
    venue: "Shadhinota Auditorium",
    sponsor: "Robi",
    title: "AI and Relevant Skills in the Booming Industry of TeleCom",
    description:
      "An expert-led session exploring how artificial intelligence is reshaping the telecommunications industry and what competencies students need to stay relevant in this fast-growing sector.",
    speaker: {
      name: "To Be Announced",
      designation: "MD or Head of Departments",
      org: "Robi Axiata Limited",
      highlight: "Confirmed",
      image: null as string | null,
    },
  },
  {
    id: 4,
    day: "Day 2",
    date: "May 18, 2026",
    time: "12:00 PM – 1:00 PM",
    venue: "Bijoy Auditorium",
    sponsor: "Marico Bangladesh",
    title: "Presentation by Marico Bangladesh",
    description:
      "An insightful session by Marico Bangladesh on career opportunities, FMCG industry trends, and what it takes to build a successful career in a leading multinational organization.",
    speaker: {
      name: "To Be Announced",
      designation: "MD or Head of Departments",
      org: "Marico Bangladesh",
      highlight: "Confirmed",
      image: null as string | null,
    },
  },
];

const meetTheCEO = {
  day: "Day 2",
  date: "May 18, 2026",
  time: "1:30 PM – 3:30 PM",
  venue: "Shadhinota Auditorium",
  sponsor: "City Bank PLC",
  title: "Meet The CEO",
  description:
    "An exclusive, high-impact session with the Managing Director & CEO of City Bank PLC — one of Bangladesh's most influential banking leaders. A rare opportunity to gain firsthand insights on leadership, banking, and building a purpose-driven career.",
  speaker: {
    name: "Mashrur Arefin",
    designation: "Managing Director & CEO",
    org: "City Bank PLC",
    highlight: "CEO of the Year – Bangladesh C-Suite Awards 2025",
    image: "/events/presentation/marshrur-arefin.png",
  },
};

export default function SeminarsSection() {
  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: "#020C2B" }}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">

        {/* Section Header */}
        <FadeIn direction="up" className="mb-14">
          <span className="section-label mb-4 block">Knowledge Sessions</span>
          <div className="flex items-center gap-4">
            <h2 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-white font-heading">
              PANEL DISCUSSION &amp;{" "}
              <span className="text-blue-400">PRESENTATIONS</span>
            </h2>
            <div className="flex-1 h-1 bg-white hidden lg:block" />
          </div>
        </FadeIn>

        {/* ── Panel Discussion ─────────────────────────────────────── */}
        <FadeIn direction="up" delay={0.1} className="mb-12">
          <div className="rounded-2xl border border-purple-500/30 overflow-hidden group hover:border-purple-400/60 transition-all duration-500">

            {/* Cover image with title overlay */}
            <div className="relative h-64 sm:h-80 lg:h-[420px] overflow-hidden">
              <img
                src={panelDiscussion.coverImage}
                alt="Panel Discussion"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020C2B] via-[#020C2B]/40 to-transparent" />

              {/* Overlaid badge + title */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block bg-purple-600/80 text-white text-xs font-bold px-4 py-1.5 rounded-full border border-purple-400/50 mb-3 backdrop-blur-sm">
                  Panel Discussion · Day 1
                </span>
                <h3 className="text-white text-xl sm:text-2xl lg:text-3xl font-bold font-heading leading-tight max-w-2xl">
                  {panelDiscussion.title}
                </h3>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 lg:p-8">
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-3xl">
                {panelDiscussion.description}
              </p>

              {/* Meta row */}
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <span>{panelDiscussion.date}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Clock className="w-4 h-4 text-purple-400" />
                  <span>{panelDiscussion.time}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span>{panelDiscussion.venue}</span>
                </div>
              </div>

              {/* Panelists divider */}
              <div className="flex items-center gap-3 mb-5">
                <Mic className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span className="text-purple-300 text-xs font-bold uppercase tracking-widest">
                  Panelists
                </span>
                <div className="flex-1 h-px bg-purple-500/20" />
              </div>

              {/* Speaker cards with photos */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {panelDiscussion.speakers.map((speaker, i) => (
                  <FadeIn key={i} direction="up" delay={0.05 + i * 0.07}>
                    <div className="bg-white/5 rounded-xl overflow-hidden border border-white/5 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1 group/card">
                      <div className="relative h-36 sm:h-48 overflow-hidden">
                        <img
                          src={speaker.image}
                          alt={speaker.name}
                          className="w-full h-full object-cover object-top group-hover/card:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      </div>
                      <div className="p-3">
                        <p className="text-white font-semibold text-sm mb-0.5 leading-tight">
                          {speaker.name}
                        </p>
                        <p className="text-gray-400 text-xs mb-1 leading-tight">
                          {speaker.designation}
                        </p>
                        <p className="text-purple-400 text-xs font-medium mb-1">
                          {speaker.org}
                        </p>
                        <p className="text-gray-500 text-xs italic leading-tight">
                          {speaker.highlight}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              {/* Moderator */}
              <div className="bg-purple-500/10 rounded-xl p-4 border border-purple-500/20 flex items-center gap-4">
                <div className="p-2 bg-purple-500/20 rounded-lg flex-shrink-0">
                  <Mic className="w-4 h-4 text-purple-300" />
                </div>
                <div>
                  <span className="text-purple-300 text-xs font-bold uppercase tracking-wider block mb-1">
                    Moderator
                  </span>
                  <p className="text-white font-semibold text-sm">
                    {panelDiscussion.moderator.name}
                  </p>
                  <p className="text-gray-400 text-xs">
                    {panelDiscussion.moderator.designation} ·{" "}
                    {panelDiscussion.moderator.org}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ── Presentations label ──────────────────────────────────── */}
        <FadeIn direction="left" delay={0.05} className="mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-blue-500 rounded-full" />
            <h3 className="text-white text-xl font-bold font-heading uppercase tracking-wider">
              Presentations
            </h3>
          </div>
        </FadeIn>

        {/* ── Presentations Grid ───────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {presentations.map((session, i) => (
            <FadeIn key={session.id} direction="up" delay={0.1 + i * 0.1}>
              <div className="rounded-xl border border-white/10 overflow-hidden hover:border-blue-500/40 transition-all duration-300 group h-full flex flex-col">
                {/* Badge row */}
                <div className="bg-white/5 px-4 py-3 flex items-center justify-between flex-shrink-0">
                  <span className="text-xs font-bold px-3 py-1 rounded-full border bg-blue-500/20 text-blue-300 border-blue-500/30">
                    Presentation
                  </span>
                  <span className="text-xs text-gray-500">{session.day}</span>
                </div>

                {/* Speaker visual */}
                <div className="relative h-52 overflow-hidden flex-shrink-0">
                  {session.speaker.image ? (
                    <>
                      <img
                        src={session.speaker.image}
                        alt={session.speaker.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020C2B] via-[#020C2B]/20 to-transparent" />
                      <div className="absolute bottom-3 left-4">
                        <p className="text-white font-bold text-sm">
                          {session.speaker.name}
                        </p>
                        <p className="text-blue-300 text-xs">
                          {session.speaker.org}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full bg-blue-900/20 flex flex-col items-center justify-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-blue-600/30 border border-blue-500/30 flex items-center justify-center">
                        <span className="text-blue-300 font-bold text-2xl">?</span>
                      </div>
                      <span className="text-blue-400 text-xs font-medium">
                        Speaker To Be Announced
                      </span>
                      <span className="text-gray-500 text-xs">
                        {session.speaker.org}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  {session.sponsor && (
                    <span className="text-xs text-gray-500 font-medium mb-2">
                      Sponsored by {session.sponsor}
                    </span>
                  )}
                  <h4 className="text-white font-bold text-sm leading-snug mb-4 group-hover:text-blue-300 transition-colors font-heading flex-1">
                    {session.title}
                  </h4>
                  <div className="space-y-1.5 mt-auto">
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      <span>{session.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <Clock className="w-3.5 h-3.5 text-blue-400" />
                      <span>{session.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-blue-400" />
                      <span>{session.venue}</span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* ── Meet The CEO — Featured ──────────────────────────────── */}
        <FadeIn direction="up" delay={0.15}>
          <div className="rounded-2xl border border-amber-500/30 overflow-hidden hover:border-amber-400/60 transition-all duration-500 group">
            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* Speaker image */}
              <div className="relative h-80 lg:h-auto overflow-hidden">
                <img
                  src={meetTheCEO.speaker.image}
                  alt={meetTheCEO.speaker.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                {/* Gradient: rightward on desktop, upward on mobile */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#020C2B] hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020C2B] to-transparent lg:hidden" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-white font-bold text-lg leading-tight">
                    {meetTheCEO.speaker.name}
                  </p>
                  <p className="text-amber-300 text-sm">{meetTheCEO.speaker.designation}</p>
                  <p className="text-gray-300 text-xs">{meetTheCEO.speaker.org}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full">
                    Featured Session
                  </span>
                  <span className="text-gray-500 text-xs">{meetTheCEO.day}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-amber-300 text-xs font-bold uppercase tracking-widest">
                    {meetTheCEO.sponsor}
                  </span>
                </div>
                <h3 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
                  {meetTheCEO.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {meetTheCEO.description}
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>{meetTheCEO.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>{meetTheCEO.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span>{meetTheCEO.venue}</span>
                  </div>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
                  <p className="text-amber-300 text-xs italic">
                    {meetTheCEO.speaker.highlight}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
