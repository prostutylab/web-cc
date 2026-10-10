import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import HideOnPaths from "@/components/HideOnPaths";
import JsonLd from "@/components/JsonLd";
import { organizationJsonLd } from "@/lib/jsonLd";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "BUP Career Club | Empowering The Future Leaders",
    template: "BUP Career Club | %s",
  },
  description:
    "Empowering The Future Leaders. The Official site of BUP Career Club. Explore events, affiliations, and Activities.",
  keywords: [
    "BUP Career Club",
    "BUPCC",
    "career club",
    "BUP",
    "Bangladesh University Of Professionals",
    "bup",
    "BUP students",
  ],
  authors: [{ name: "BUP Career Club" }],
  icons: {
    icon: "/favicon.svg",
  },
  verification: {
    google: "O42Q4IX6-ucbCzhsM3yVM9ANxhBN3XzuaZDTD1M_M2g",
  },
  metadataBase: new URL(SITE_URL),

  // Every page's canonical address is its own path. Filters and page numbers in
  // the query string are dropped, so /jobs?type=internship points to /jobs.
  alternates: { canonical: "./" },

  // The share images (1200x630) come from src/app/opengraph-image.tsx and the
  // per-event and per-job opengraph-image files next to their pages.
  // Deliberately no title, description or url here: a share card then uses each
  // page's own <title> and description (and its own canonical address). Setting
  // them here made every page claim to be the home page.
  openGraph: {
    siteName: SITE_TITLE,
    type: "website",
    locale: "en_BD",
  },

  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* First thing a keyboard user reaches: jump past the navigation */}
        <a
          href="#main-content"
          className="sr-only z-[600] rounded-lg bg-white px-4 py-3 font-semibold text-secondary focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationJsonLd()} />
        <MotionProvider>
          <Navbar />
          <div id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </div>
          <HideOnPaths prefixes={["/admin"]}>
            <Footer />
          </HideOnPaths>
        </MotionProvider>
      </body>
    </html>
  );
}
