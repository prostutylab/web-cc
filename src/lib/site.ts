// Site-wide constants shared by the navbar, footer and (later) contact sections.
// Change contact details or links here and every place updates.

export const SITE_NAME = "BUP Career Club";

// The club was founded on 7 January 2016. Anything that shows "how many years"
// must compute it from this date, never type a number.
export const CLUB_FOUNDED = "2016-01-07";

// Whole years completed since a date (7 Jan 2026 is exactly 10 years).
export function yearsSince(isoDate: string, now: Date = new Date()): number {
  const start = new Date(`${isoDate}T00:00:00+06:00`);
  let years = now.getUTCFullYear() - start.getUTCFullYear();
  const anniversary = new Date(start);
  anniversary.setUTCFullYear(start.getUTCFullYear() + years);
  if (anniversary.getTime() > now.getTime()) years -= 1;
  return Math.max(years, 0);
}

export function formatFounded(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${CLUB_FOUNDED}T12:00:00+06:00`));
}

export const NAV_LINKS = [
  { href: "/", text: "Home" },
  { href: "/about", text: "About Us" },
  { href: "/members", text: "Members" },
  { href: "/alumni", text: "Alumni" },
  { href: "/affiliations", text: "Affiliations" },
  { href: "/events", text: "Events" },
] as const;

// The two main actions. Talent Hub is the primary one (students submit a CV).
export const PRIMARY_ACTION = { href: "/cv-bank", text: "Talent Hub" } as const;
export const SECONDARY_ACTION = { href: "/jobs", text: "Job Portal" } as const;

export const CONTACT = {
  email: "bupcareerclub@gmail.com",
  phones: [
    { label: "+880 1756-972117", href: "tel:+8801756972117" },
    { label: "+880 1713-095147", href: "tel:+8801713095147" },
  ],
  addressLines: [
    "Bangladesh University of Professionals",
    "Mirpur Cantonment, Dhaka-1216, Bangladesh",
  ],
} as const;

export const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://www.facebook.com/bupcareerclub" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/bup-career-club" },
  { name: "Instagram", href: "https://www.instagram.com/bup_career_club" },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCVrSw_V-1wUWFU4HjAqxBGA",
  },
] as const;

// True when `href` is the current page or a parent of it, so /events/mic keeps
// "Events" highlighted. "/" only matches the home page itself.
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
