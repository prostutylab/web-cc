import { renderOg } from "@/lib/ogImage";
import { SITE_TITLE } from "@/lib/seo";

// Default share image for every page that has no image of its own.
export const alt = SITE_TITLE;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderOg({
    title: "Empowering the future leaders",
    subtitle: "Jobs, events and a Talent Hub for BUP students",
  });
}
