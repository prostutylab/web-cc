// All text and images for the MIC 2026 pages (/events/mic and
// /events/mic/register). Prices and the early-bird date are in src/lib/mic.ts.

const IMAGE_BASE = "https://ik.imagekit.io/byifopar1n/utilities";

export const MIC_IMAGES = {
  // Both logo files are 1080x1350 with a lot of empty white margin. The crop
  // boxes (in source pixels) cut that margin away so the logos fill their space.
  akgLogo: {
    src: `${IMAGE_BASE}/AKG.png`,
    crop: { x: 40, y: 155, w: 1000, h: 1040 },
  },
  micLogo: {
    src: `${IMAGE_BASE}/MIC.png`,
    crop: { x: 34, y: 76, w: 1012, h: 1198 },
  },
  prizePool: `${IMAGE_BASE}/prize-pool.jpg`,
  timeline: `${IMAGE_BASE}/rounds-details.jpg`,
} as const;

export const MIC_REGISTRATION_DEADLINE = "21 October 2026";

// Where updates are posted (also linked from the confirmation email)
export const MIC_EVENT_PAGE_URL = "https://www.facebook.com/share/1HeBpXwMSQ";

export const MIC_TAGLINE =
  "In a country where voices have shaped history, what will yours stand for?";

export const MIC_THEME = "Freedom of Speech";

export const MIC_INTRO = [
  "BUP Career Club proudly unveils Make It Count (MIC) 2026, the 4th edition of its flagship national public speaking competition. Bringing together university and college students from across Bangladesh, MIC returns with a stage for bold perspectives, compelling stories, and arguments that give people a reason to think again.",
  "With “Freedom of Speech” as its theme, MIC 2026 celebrates the courage to question, express, and stand behind an idea while engaging with perspectives different from your own. In Bangladesh, where speaking up carries a powerful historical significance, the competition invites students to consider what they want to say and why it matters. Across three progressive stages, participants will demonstrate their ability to think critically, persuade, and connect with an audience.",
];

export const MIC_ROUNDS = [
  {
    round: "Round 1",
    title: "Online video submission",
    date: "23 - 27 October",
    text: "The competition begins with your voice. Participants will submit a short video responding to an assigned topic, giving them the opportunity to showcase their perspective, delivery, and speaking ability.",
  },
  {
    round: "Round 2",
    title: "Heads & Tails",
    date: "30 October",
    text: "Selected participants will present arguments for and against a given motion. The round will test their critical thinking, argumentation, and composure under pressure.",
  },
  {
    round: "Grand Finale",
    title: "The final stage",
    date: "4 November",
    text: "From ideas to arguments to the final stage, it all comes down to this. Top performers from the previous round will take the stage to compete for the title, bringing the competition to a close with a celebration of outstanding public speaking.",
  },
] as const;

export const MIC_TOTAL_PRIZE_POOL = "BDT 240,000";

export const MIC_PRIZES = [
  {
    category: "University Category",
    rows: [
      { place: "MIC Champion", amount: "BDT 60,000" },
      { place: "1st Runner-Up", amount: "BDT 45,000" },
      { place: "2nd Runner-Up", amount: "BDT 30,000" },
    ],
  },
  {
    category: "College Category",
    rows: [
      { place: "MIC Champion", amount: "BDT 50,000" },
      { place: "1st Runner-Up", amount: "BDT 35,000" },
      { place: "2nd Runner-Up", amount: "BDT 20,000" },
    ],
  },
] as const;

export const MIC_ELIGIBILITY =
  "Open to university and college students from across Bangladesh.";
