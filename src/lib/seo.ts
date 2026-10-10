// Site address and text used by metadata, the sitemap, structured data and the
// share images. One place, so a domain or wording change is a one-line edit.

export const SITE_URL = "https://bupcareerclub.com";
export const SITE_TITLE = "BUP Career Club";
export const SITE_DESCRIPTION =
  "BUP Career Club is the official career club of Bangladesh University of Professionals. Find jobs and internships, join events, and submit your CV.";

// "/jobs/abc" -> "https://bupcareerclub.com/jobs/abc"
export function absoluteUrl(path: string = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
