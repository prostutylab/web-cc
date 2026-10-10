import { getEventStatus, type ClubEvent } from "@/lib/events";
import { parseJsonField } from "@/lib/jobs";
import { absoluteUrl, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/seo";
import { CONTACT, SOCIAL_LINKS } from "@/lib/site";

// Structured data (JSON-LD) that tells search engines what a page is about.
// Only facts that exist in the project go in here; an event with no date gets
// no Event data, because Google requires a date and one must not be invented.

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_TITLE,
    url: SITE_URL,
    logo: absoluteUrl("/logo.png"),
    description: SITE_DESCRIPTION,
    email: CONTACT.email,
    telephone: CONTACT.phones.map((p) => p.href.replace("tel:", "")),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bangladesh University of Professionals, Mirpur Cantonment",
      addressLocality: "Dhaka",
      postalCode: "1216",
      addressCountry: "BD",
    },
    sameAs: SOCIAL_LINKS.map((s) => s.href),
  };
}

const EVENT_STATUS_URL = {
  upcoming: "https://schema.org/EventScheduled",
  ongoing: "https://schema.org/EventScheduled",
  completed: "https://schema.org/EventScheduled",
} as const;

// Event data, only for events that have real start and end dates.
export function eventJsonLd(event: ClubEvent, venue?: string) {
  if (!event.startDate || !event.endDate) return null;
  const status = getEventStatus(event);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.edition ? `${event.name} ${event.edition}` : event.name,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus:
      status && status in EVENT_STATUS_URL
        ? EVENT_STATUS_URL[status as keyof typeof EVENT_STATUS_URL]
        : EVENT_STATUS_URL.upcoming,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: venue ?? "Bangladesh University of Professionals",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
    },
    image: absoluteUrl(event.image.startsWith("http") ? "/opengraph-image" : event.image),
    url: absoluteUrl(event.href),
    organizer: { "@id": `${SITE_URL}/#organization` },
  };
}

const EMPLOYMENT_TYPE: Record<string, string> = {
  full_time: "FULL_TIME",
  part_time: "PART_TIME",
  internship: "INTERN",
  contract: "CONTRACTOR",
};

function asList(value: string | string[] | null): string[] {
  return Array.isArray(value) ? value : parseJsonField(value);
}

interface JobForJsonLd {
  id: string;
  position: string;
  company: string;
  description: string;
  // Stored text (JSON array string) or an already parsed list
  responsibilities: string | string[] | null;
  requirements: string | string[] | null;
  location: string | null;
  type: string;
  workMode: string | null;
  salary: string | null;
  companyImage: string;
  Timestamp: Date;
  deadline: Date | null;
}

// JobPosting data for an open job. A closed job gets none, so it is not offered
// as a vacancy.
export function jobPostingJsonLd(job: JobForJsonLd) {
  const parts = [
    job.description,
    ...asList(job.responsibilities).map((r) => `- ${r}`),
    ...asList(job.requirements).map((r) => `- ${r}`),
  ];
  const remote = job.workMode === "remote";
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.position,
    description: parts.join("\n"),
    datePosted: job.Timestamp.toISOString(),
    // Omitted when no deadline is known; the page does not guess one
    ...(job.deadline ? { validThrough: job.deadline.toISOString() } : {}),
    employmentType: EMPLOYMENT_TYPE[job.type] ?? "OTHER",
    hiringOrganization: {
      "@type": "Organization",
      name: job.company,
      ...(job.companyImage.startsWith("http") ? { logo: job.companyImage } : {}),
    },
    ...(remote
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: { "@type": "Country", name: "Bangladesh" },
        }
      : {
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: job.location || "Dhaka",
              addressCountry: "BD",
            },
          },
        }),
    url: absoluteUrl(`/jobs/${job.id}`),
  };
}
