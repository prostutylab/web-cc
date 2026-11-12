// Everything the Board-In: Express 2026 application form shows to applicants.
// Safe for the browser: it holds NO points. Points live only on the server in
// src/lib/boardInExpressScoring.ts, so an applicant cannot read their score
// from the page source.

// Official title: "KDS Group Presents BOARD-IN 2026: EXPRESS".
// BOARDIN_EXPRESS_NAME already holds the year; do not append the edition to it.
export const BOARDIN_EXPRESS_SPONSOR = "KDS Group";
export const BOARDIN_EXPRESS_EDITION = "2026";
export const BOARDIN_EXPRESS_NAME = `BOARD-IN ${BOARDIN_EXPRESS_EDITION}: EXPRESS`;
export const BOARDIN_EXPRESS_FULL_NAME = `${BOARDIN_EXPRESS_SPONSOR} Presents ${BOARDIN_EXPRESS_NAME}`;

// Flip to false to close the form (the page and the API both read this).
export const BOARDIN_EXPRESS_REGISTRATION_OPEN = true;

// Registration closes by itself at this moment: 12:20 AM, 13 November 2026,
// Bangladesh time. The page, the API and the home page all use it.
export const BOARDIN_EXPRESS_CLOSES_AT = "2026-11-13T00:20:00+06:00";

export function isBoardInExpressOpen(now: Date = new Date()): boolean {
  return BOARDIN_EXPRESS_REGISTRATION_OPEN && now < new Date(BOARDIN_EXPRESS_CLOSES_AT);
}

// "Type the word EXPRESS here": the attention check at the end of the form.
export const BOARDIN_EXPRESS_PASSWORD = "EXPRESS";

export const CV_MAX_BYTES = 1024 * 1024; // "PDF less than 1 MB"

export const BOARDIN_EXPRESS_BATCHES = ["2025", "2026"] as const;

export const BOARDIN_EXPRESS_DEPARTMENTS = [
  "Accounting & Information Systems",
  "Business Administration (General)",
  "Computer Science and Engineering",
  "Data Science",
  "Development Studies",
  "Disaster Management & Resilience",
  "Economics",
  "English",
  "Environmental Science",
  "Finance & Banking",
  "Information and Communication Technology",
  "International Relations",
  "Islamic Studies",
  "Law",
  "Management Studies",
  "Marketing",
  "Mass Communication and Journalism",
  "Peace, Conflict and Human Rights",
  "Pharmacy",
  "Public Administration",
  "Public Health & Informatics",
  "Sociology",
] as const;

export const BOARDIN_EXPRESS_CLUSTERS = [
  {
    id: "admin",
    name: "Administration, Corporate Affairs, and Communications",
    short: "Admin & Comms",
  },
  {
    id: "logistics",
    name: "Logistics, Operations, Hospitality, and Event Management",
    short: "Logistics & Ops",
  },
  {
    id: "academics",
    name: "Academics, Content, and Public Relations",
    short: "Content & PR",
  },
  {
    id: "creative",
    name: "Creative and Graphics, Digital Media, Documentation, and Technical Affairs",
    short: "Creative & Tech",
  },
] as const;

export type ClusterId = (typeof BOARDIN_EXPRESS_CLUSTERS)[number]["id"];

export function clusterName(id: string): string {
  return BOARDIN_EXPRESS_CLUSTERS.find((c) => c.id === id)?.name ?? id;
}

export const BOARDIN_EXPRESS_SKILLS = [
  "Adobe Photoshop",
  "Wordpress",
  "Web Development",
  "Adobe Premiere Pro",
  "Adobe Illustrator",
  "Adobe After Effects",
  "DaVinci Resolve",
  "Blender",
  "Capcut",
  "Canva",
  "MS Excel",
  "Power BI",
  "SQL",
  "Python",
  "Figma",
  "N/A",
  "Other",
] as const;

export type Swipe = "left" | "right";

// One swipe card. `right`/`left` are set only for "A vs B" cards: they name
// the choice on each side. Plain statements use "This is me" / "Not me".
// Ids are neutral on purpose (they do not reveal the cluster).
export interface SwipeCard {
  id: string;
  text: string;
  right?: string;
  left?: string;
}

export const SWIPE_CARDS: SwipeCard[] = [
  // Administration, Corporate Affairs, and Communications
  {
    id: "q01",
    text: "If a senior asks, I'd follow the instruction even if it breaks a club rule.",
  },
  {
    id: "q02",
    text: "I stay calm when everyone around me is stressed (4 or 5 out of 5).",
  },
  {
    id: "q03",
    text: "Which sounds more like you?",
    right: "Strict but fair",
    left: "Friendly but flexible",
  },
  {
    id: "q04",
    text: "My sponsorship email opens with what's in it for the company.",
  },
  {
    id: "q05",
    text: "Which would you rather do?",
    right: "Send 5 perfect emails",
    left: "Send 20 and hope for 2 replies",
  },
  {
    id: "q06",
    text: "'Invitation' is a perfectly good subject line for a professor.",
  },
  {
    id: "q07",
    text: "'Attendance is mandatory or else' is how you make people love a club.",
  },
  { id: "q08", text: "A meeting notice should be one line: day, time, room." },
  {
    id: "q09",
    text: "When two departments disagree, I just post whichever message came first.",
  },
  // Logistics, Operations, Hospitality, and Event Management
  {
    id: "q10",
    text: "I'd compare 2 to 3 print shops on price and turnaround.",
  },
  {
    id: "q11",
    text: "If a vendor delivers half the order, I call them, get a timeline, and arrange a backup.",
  },
  {
    id: "q12",
    text: "With 5 volunteers wanting the easy job, I'd rotate it and assign by strength.",
  },
  {
    id: "q13",
    text: "I know what I'd have fixed at the messiest event I've attended.",
  },
  { id: "q14", text: "I make a plan and stick to it (4 or 5 out of 5)." },
  { id: "q15", text: "I sort urgent vs. later by deadline and impact." },
  // Academics, Content, and Public Relations
  {
    id: "q16",
    text: "If someone doesn't care about an event, ten reminders will change their mind.",
  },
  {
    id: "q17",
    text: "Which would you rather host?",
    right: "Workshop",
    left: "Quiz competition",
  },
  {
    id: "q18",
    text: "I've bored my friends by going on and on about a show or book.",
  },
  {
    id: "q19",
    text: "I'm legitimately good at two or more of: shooting, editing, ideas, being on camera.",
  },
  { id: "q20", text: "I can name an overused reel trend we should skip." },
  {
    id: "q21",
    text: "I can write a funny one-line caption for members sprinting to catch a train.",
  },
  { id: "q22", text: "I can criticize a reel of this event." },
  // Creative and Graphics, Digital Media, Documentation, and Technical Affairs
  { id: "q23", text: "I use Canva, Figma, Photoshop, or Premiere." },
  {
    id: "q24",
    text: "I can describe our club's vibe in 3 colors and explain why.",
  },
  {
    id: "q25",
    text: "I've looked at a ticket or a canteen menu and thought, 'I could redesign this.'",
  },
  {
    id: "q26",
    text: "How fast can you make a decent poster?",
    right: "In 30 minutes",
    left: "I need a full day",
  },
  { id: "q27", text: "I shoot with a DSLR or mirrorless." },
  {
    id: "q28",
    text: "In bad hall lighting, I'd shoot RAW, use a fast lens or higher ISO, and bounce light.",
  },
  {
    id: "q29",
    text: "How soon can you deliver edited photos?",
    right: "Within 24 hours",
    left: "Within a week",
  },
  {
    id: "q30",
    text: "Which sounds more like you?",
    right: "Build it slow and get it right",
    left: "Build fast, fix later",
  },
  { id: "q31", text: "I'd automate half my life if I could." },
  {
    id: "q32",
    text: "I know a free tool every club should have downloaded yesterday.",
  },
];

export const SWIPE_DISCLAIMER =
  "When you agree, swipe right. When you disagree, swipe left. Not every right swipe means you are right, and not every left swipe means you are wrong.";
