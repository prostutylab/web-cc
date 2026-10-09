import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import HideOnPaths from "@/components/HideOnPaths";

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
  metadataBase: new URL("https://bupcareerclub.com"),

  openGraph: {
    title: "BUP Career Club",
    description:
      "Empowering The Future Leaders. The Official site of BUP Career Club. Explore events, affiliations, and Activities.",
    url: "https://bupcareerclub.com",
    siteName: "BUP Career Club",
    images: [
      {
        url: "/logo.png",
        width: 200,
        height: 167,
        alt: "BUP Career Club Banner",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "BUP Career Club",
    description: "Empowering the Future Leaders.",
    images: ["/og-image.jpg"],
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
        <MotionProvider>
          <Navbar />
          {children}
          <HideOnPaths prefixes={["/admin"]}>
            <Footer />
          </HideOnPaths>
        </MotionProvider>
      </body>
    </html>
  );
}
