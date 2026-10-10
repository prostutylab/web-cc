// All content for the BUP Career & Education Fest 2026 page, in one place.
// The page components read from here; they hold no event text of their own.
//
// To reuse this for the next edition, copy this file, change the dates and
// content, and point the page at the new file.
//
// Rules for editing:
// - Write only what happened (or what is confirmed). Leave a field empty and
//   the matching section is hidden.
// - Items marked UNVERIFIED were on the site before this file existed and
//   have no source in the project. The club must confirm or remove them.

export interface FestSession {
  id: string;
  kind: "panel" | "presentation" | "featured";
  dayId: DayId;
  time: string;
  venue: string;
  title: string;
  description: string;
  // Company that sponsored the session
  sponsor?: string;
  // Speakers. Leave empty when the speaker is not recorded: the page then
  // shows the sponsor only, never a "to be announced" placeholder.
  speakers: {
    name: string;
    designation: string;
    org: string;
    note?: string;
    image?: string;
  }[];
  moderator?: { name: string; designation: string; org: string };
  coverImage?: string;
}

export type DayId = "day1" | "day2" | "day3";

export interface FestScheduleItem {
  time: string;
  title: string;
  venue?: string;
  highlight?: boolean;
}

export interface FestDay {
  id: DayId;
  label: string;
  // ISO date (Dhaka) used to build the readable dates below
  isoDate: string;
  // Short name of the day and what happened (past tense)
  title: string;
  summary: string;
  schedule: FestScheduleItem[];
}

export const FEST = {
  edition: "9th edition",
  year: 2026,
  heroImage:
    "https://ik.imagekit.io/byifopar1n/utilities/suit.png?updatedAt=1749867412310",

  // Written for each state of the event so the page never talks about the
  // future after the event is over.
  about: {
    completed: [
      "BUP Career Club held the 9th edition of its flagship event, BUP Career & Education Fest 2026. The fest was a meeting ground for students and employers, with seminars, company booths and a closing ceremony.",
      "It ran from 17 to 21 May 2026, with event days on 17, 18 and 21 May.",
    ],
    upcoming: [
      "BUP Career Club is organising the 9th edition of its flagship event, BUP Career & Education Fest 2026. The fest brings students and employers together through seminars, company booths and a closing ceremony.",
      "It runs from 17 to 21 May 2026, with event days on 17, 18 and 21 May.",
    ],
  },

  venues: ["Shadhinota Auditorium", "Bijoy Auditorium", "BUP Premises"],

  days: [
    {
      id: "day1",
      label: "Day 1",
      isoDate: "2026-05-17",
      title: "Inauguration and seminars",
      summary:
        "The first day opened with the inauguration and a booth visit, followed by a panel discussion and a presentation. Companies ran their booths and CV submission was launched.",
      schedule: [
        { time: "8:30 – 9:30 AM", title: "Arrival of Companies", venue: "BUP Premises" },
        {
          time: "9:30 – 10:15 AM",
          title: "Inauguration and Booth Visit",
          venue: "Shadhinota Auditorium",
          highlight: true,
        },
        {
          time: "10:25 – 10:40 AM",
          title:
            "Opening Ceremony: Introduction, Club Activities Video and GS Speech",
          venue: "Shadhinota Auditorium, 3rd Floor",
        },
        {
          time: "10:45 AM – 1:15 PM",
          title:
            "Panel Discussion: Navigating Uncertainty, Bangladesh's Job Market Amid Global Conflict",
          venue: "Shadhinota Auditorium",
          highlight: true,
        },
        { time: "1:15 – 2:30 PM", title: "Prayer and Lunch Break", venue: "BUP Premises" },
        {
          time: "2:30 – 3:30 PM",
          title: "Presentation 1: Inside the Industry (MetLife Bangladesh)",
          venue: "Shadhinota Auditorium",
          highlight: true,
        },
        { time: "3:30 – 5:15 PM", title: "Booth Visit and Closing", venue: "BUP Premises" },
      ],
    },
    {
      id: "day2",
      label: "Day 2",
      isoDate: "2026-05-18",
      title: "Deep dive sessions",
      summary:
        "The second day had presentations by Robi, Marico Bangladesh and City Bank PLC, and more time at the company booths.",
      schedule: [
        { time: "8:30 – 9:30 AM", title: "Arrival of Companies", venue: "BUP Premises" },
        { time: "9:30 – 10:00 AM", title: "Breakfast and Snacks Break", venue: "Respective Booths" },
        {
          time: "10:00 – 11:00 AM",
          title: "Presentation 2: AI and Relevant Skills in Telecom (Robi)",
          venue: "Shadhinota Auditorium",
          highlight: true,
        },
        {
          time: "12:00 – 1:00 PM",
          title: "Presentation 3: Marico Bangladesh",
          venue: "Bijoy Auditorium",
          highlight: true,
        },
        {
          time: "12:30 – 1:30 PM",
          title: "Lunch Break",
          venue: "Shadhinota Auditorium, 3rd Floor",
        },
        {
          time: "1:30 – 3:30 PM",
          title: "Presentation 4: Meet The CEO (City Bank PLC)",
          venue: "Shadhinota Auditorium",
          highlight: true,
        },
        { time: "3:30 – 5:15 PM", title: "Booth Visit and Closing", venue: "BUP Premises" },
      ],
    },
    {
      id: "day3",
      label: "Day 3",
      isoDate: "2026-05-21",
      title: "Closing ceremony",
      summary:
        "The last day was the closing ceremony. The Vice Chancellor attended as chief guest, and crests were handed to the participating companies.",
      schedule: [
        { time: "10:45 – 11:00 AM", title: "Guest Arrival", venue: "Shadhinota Auditorium" },
        {
          time: "11:00 AM",
          title: "Chief Guest Arrival: Honorable Vice Chancellor",
          venue: "Shadhinota Auditorium",
          highlight: true,
        },
        { time: "11:00 – 11:05 AM", title: "Introduction by Hosts" },
        { time: "11:05 – 11:10 AM", title: "Introductory Video: BUP Career Club and Career Fest" },
        { time: "11:10 – 11:15 AM", title: "Speech by Club President" },
        { time: "11:15 – 11:20 AM", title: "Speech by Club Moderator" },
        { time: "11:20 – 11:30 AM", title: "Speech by Club Advisor (Chairman)" },
        {
          time: "11:30 – 11:40 AM",
          title: "Speech by Chief Guest: Honorable Vice Chancellor",
          highlight: true,
        },
        {
          time: "11:40 AM – 12:25 PM",
          title: "Crest Handover to Participating Companies",
          highlight: true,
        },
        { time: "12:25 – 12:30 PM", title: "Photoshoot" },
        { time: "12:45 – 2:00 PM", title: "Official Guest Lunch", venue: "Bijoy Auditorium" },
      ],
    },
  ] satisfies FestDay[],

  // Times follow the day schedule above. The old seminar cards listed
  // different times for four of these sessions (see the Phase 4 notes); the
  // schedule was used because it is the detailed programme.
  sessions: [
    {
      id: "panel",
      kind: "panel",
      dayId: "day1",
      time: "10:45 AM – 1:15 PM",
      venue: "Shadhinota Auditorium",
      title:
        "Navigating Uncertainty: Bangladesh's Job Market Amid Global Conflict",
      description:
        "Industry leaders from banking, automotive, FMCG and academia discussed how careers in Bangladesh are changing, how to deal with uncertainty, and which skills will matter for the future workforce.",
      coverImage: "/events/panel-discussion/panel-discussion.png",
      speakers: [
        {
          name: "Mahia Juned",
          designation: "Additional Managing Director, COO & CAMLCO",
          org: "City Bank PLC",
          note: "18+ years at City Bank",
          image: "/events/panel-discussion/mahia-juned.png",
        },
        {
          name: "Dr. Md. Hasib Uddin",
          designation: "Director",
          org: "Audi Bangladesh",
          note: "Director, Brand BGMEA",
          image: "/events/panel-discussion/hasib-uddin.png",
        },
        {
          name: "Mohammad Towfique Hasan",
          designation: "Chief Business Development Officer",
          org: "Akij Resource",
          note: "Former Head, Robi Axiata New Business",
          image: "/events/panel-discussion/towfique-hasan.png",
        },
        {
          name: "Nadia Newaz Rimi",
          designation: "Professor",
          org: "Dhaka University",
          note: "PhD in Sustainable Management, USM Malaysia",
          image: "/events/panel-discussion/nadia-newaz.png",
        },
      ],
      moderator: {
        name: "Sadman Kabir",
        designation: "Assistant Professor of Finance",
        org: "Department of Business Administration - General, BUP",
      },
    },
    {
      id: "metlife",
      kind: "presentation",
      dayId: "day1",
      time: "2:30 – 3:30 PM",
      venue: "Shadhinota Auditorium",
      sponsor: "MetLife Bangladesh",
      title:
        "Inside the Industry: Decoding Modern Careers Through Evolving Roles, Skills & Financial Realities",
      description:
        "A look at how careers in Bangladesh are changing: how roles are evolving, which skills employers value, and the financial side of starting a professional journey.",
      speakers: [
        {
          name: "Tauhidul Alam",
          designation: "Assistant Managing Director & CHRO",
          org: "MetLife Bangladesh",
          note: "Top 100 Most Influential Global HR Professional, CHRO Asia 2016",
          image: "/events/presentation/tauhidul-alam.png",
        },
      ],
    },
    {
      id: "robi",
      kind: "presentation",
      dayId: "day2",
      time: "10:00 – 11:00 AM",
      venue: "Shadhinota Auditorium",
      sponsor: "Robi",
      title: "AI and Relevant Skills in the Booming Industry of Telecom",
      description:
        "A session on how artificial intelligence is changing the telecommunications industry and which skills students need to stay relevant in it.",
      // Speaker was never recorded in the project. Add a speaker here if known.
      speakers: [],
    },
    {
      id: "marico",
      kind: "presentation",
      dayId: "day2",
      time: "12:00 – 1:00 PM",
      venue: "Bijoy Auditorium",
      sponsor: "Marico Bangladesh",
      title: "Presentation by Marico Bangladesh",
      description:
        "A session by Marico Bangladesh on career opportunities, trends in the FMCG industry, and building a career in a multinational company.",
      speakers: [],
    },
    {
      id: "ceo",
      kind: "featured",
      dayId: "day2",
      time: "1:30 – 3:30 PM",
      venue: "Shadhinota Auditorium",
      sponsor: "City Bank PLC",
      title: "Meet The CEO",
      description:
        "A session with the Managing Director and CEO of City Bank PLC on leadership, banking and building a career with purpose.",
      speakers: [
        {
          name: "Mashrur Arefin",
          designation: "Managing Director & CEO",
          org: "City Bank PLC",
          note: "CEO of the Year, Bangladesh C-Suite Awards 2025",
          image: "/events/presentation/marshrur-arefin.png",
        },
      ],
    },
  ] satisfies FestSession[],

  sponsors: [
    {
      tier: "Title Sponsor",
      name: "The City Bank PLC",
      logo: "/affiliations/signature/city-bank.svg",
    },
    {
      tier: "Power Sponsor",
      name: "Trust Bank PLC",
      logo: "/affiliations/signature/trust-bank.png",
    },
    {
      tier: "Co-Powered By",
      name: "BMTF",
      logo: "/affiliations/signature/bmtf.png",
    },
  ],

  // Organisations listed for the fest, each once. The three sponsors above are
  // not repeated here. Order is as listed on the old page.
  participants: [
    { name: "Robi", logo: "/affiliations/robi.svg" },
    { name: "The Business Standard", logo: "/affiliations/tbs.png" },
    { name: "Aarong", logo: "/affiliations/aarong.svg" },
    { name: "Marico", logo: "/affiliations/marico.svg" },
    { name: "bKash", logo: "/affiliations/bkash.svg" },
    { name: "Pathao", logo: "/affiliations/pathao.svg" },
    { name: "Nagad", logo: "/affiliations/nagad.svg" },
    { name: "BRAC NGO", logo: "/affiliations/brac.svg" },
    { name: "IDLC", logo: "/affiliations/idlc.svg" },
    { name: "IPDC", logo: "/affiliations/ipdc.svg" },
    { name: "MetLife", logo: "/affiliations/metlife.svg" },
    { name: "Chevron Bangladesh", logo: "/affiliations/chevron.svg" },
    { name: "Singer Bangladesh", logo: "/affiliations/singer.png" },
    { name: "Avery Dennison", logo: "/affiliations/avery-dennison.png" },
    { name: "Guardian Life Insurance", logo: "/affiliations/guardian-life.png" },
    { name: "Ispahani Tea", logo: "/affiliations/ispahani.png" },
    { name: "PRAN", logo: "/affiliations/pran.png" },
    { name: "Akij Resource", logo: "/affiliations/akij-resource.jpg" },
    { name: "Panjeree", logo: "/affiliations/panjeree.png" },
    { name: "BRAC Bank", logo: "/affiliations/brac-bank.svg" },
    { name: "ACI Limited", logo: "/affiliations/aci.png" },
    { name: "NextJobz", logo: "/affiliations/nextjobz.png" },
    { name: "CarryBee Express", logo: "/affiliations/carrybee.png" },
    { name: "Get Levrg", logo: "/affiliations/get-levrg.webp" },
    { name: "Dot Birth Limited", logo: "/affiliations/dot-birth.png" },
    { name: "Banglavision", logo: "/affiliations/banglavision.png" },
    { name: "American & Efird", logo: "/affiliations/american-efird.gif" },
    { name: "Renata Limited", logo: "/affiliations/renata.png" },
    { name: "NCC Bank", logo: "/affiliations/ncc-bank.png" },
    { name: "ACME Laboratories", logo: "/affiliations/acme.png" },
    { name: "Popular Pharma", logo: "/affiliations/popular-pharma.png" },
    { name: "Meghna Bank", logo: "/affiliations/meghna-bank.png" },
    { name: "Foodi", logo: "/affiliations/foodi.png" },
    { name: "UNYSAB", logo: "/affiliations/unysab.png" },
    { name: "Savoy", logo: "/affiliations/savoy.png" },
    { name: "Leads Corp Ltd", logo: "/affiliations/leads-corp.png" },
    {
      name: "New Zealand Dairy",
      logo: "https://ik.imagekit.io/byifopar1n/companies/NZD.png?updatedAt=1750312112767",
    },
    {
      name: "Infogram",
      logo: "https://ik.imagekit.io/byifopar1n/companies/infogram.png?updatedAt=1750312111481",
    },
    {
      name: "Apex",
      logo: "https://ik.imagekit.io/byifopar1n/companies/apex.png?updatedAt=1750366346397",
    },
    {
      name: "Edison Real Estate",
      logo: "https://ik.imagekit.io/byifopar1n/companies/EDISON.png?updatedAt=1750457501037",
    },
    { name: "Marks The Headlines", logo: "/affiliations/marks.png" },
    { name: "Shutter Lens", logo: "/affiliations/shutter-lens.png" },
  ],

  // Recap numbers. Each one is either computed from the data above or flagged.
  // UNVERIFIED figures came from the pre-event page ("40+ organisations",
  // "2000+ students and graduates"). They were targets then. Replace them with
  // the real numbers, or delete them to hide the tile.
  recap: {
    stats: [
      { value: "3", label: "Event days", note: "17, 18 and 21 May" },
      { value: "5", label: "Seminar sessions", note: "1 panel and 4 presentations" },
      // UNVERIFIED
      { value: "40+", label: "Organisations", note: "UNVERIFIED" },
      // UNVERIFIED
      { value: "2000+", label: "Students and graduates", note: "UNVERIFIED" },
    ],
  },

  // Event photos. Empty on purpose: the project has no photos of the event
  // itself. Add files under public/events/education-fest/ and list them here:
  // { src: "/events/education-fest/day1-opening.jpg", alt: "...", caption: "..." }
  gallery: [] as { src: string; alt: string; caption?: string }[],

  // No date for the next edition is recorded anywhere in the project.
  nextEdition: { announced: false } as { announced: boolean; text?: string },
};

// "Sunday, 17 May 2026" and "17 May" from an ISO date, in Dhaka time.
export function formatDayLong(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${isoDate}T12:00:00+06:00`));
}

export function formatDayShort(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
  }).format(new Date(`${isoDate}T12:00:00+06:00`));
}
