import type { Metadata } from "next";
import Link from "next/link";
import {
  MIC_ELIGIBILITY,
  MIC_EVENT_PAGE_URL,
  MIC_IMAGES,
  MIC_REGISTRATION_DEADLINE,
  MIC_TAGLINE,
  MIC_THEME,
} from "@/content/mic";
import { isMicRegistrationOpen, MIC_FULL_NAME } from "@/lib/mic";
import { AkgLogo, MicLogo } from "../MicLogos";
import MicDetailsButton from "./MicDetailsButton";
import MicRegisterForm from "./MicRegisterForm";

export const metadata: Metadata = {
  title: "MIC Registration",
  description: `Register for ${MIC_FULL_NAME} 2026, a national public speaking competition.`,
};

// Whether registration is open depends on the current time, so this page is
// built for every visit instead of once.
export const dynamic = "force-dynamic";

const infoImages = [
  {
    href: MIC_IMAGES.prizePool,
    label: "Prize pool",
    alt: "MIC 2026 prize pool: BDT 240,000 in total. University category: champion 60,000, first runner-up 45,000, second runner-up 30,000. College category: champion 50,000, first runner-up 35,000, second runner-up 20,000.",
  },
  {
    href: MIC_IMAGES.timeline,
    label: "Event timeline",
    alt: "MIC 2026 event timeline: registration ends 21 October, Round 1 starts 23 October, Round 2 starts 30 October, Grand Finale on 4 November.",
  },
];

export default function MicRegisterPage() {
  return (
    <div className="min-h-screen bg-background pt-28 pb-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Sponsor, then the event */}
        <header className="flex flex-col items-center text-center">
          <AkgLogo className="w-20 sm:w-24" />
          <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-muted">
            Presents
          </p>
          <MicLogo className="mt-4 w-48 sm:w-64" />
          <h1 className="mt-6 text-2xl sm:text-4xl font-bold text-heading">
            MIC - Make It Count
          </h1>
          <div className="mt-6">
            <MicDetailsButton>
              <p className="text-lg italic text-body">{MIC_TAGLINE}</p>
              <p className="mt-4 text-body leading-relaxed">
                The 4th edition of BUP Career Club&apos;s flagship national
                public speaking competition, themed <strong>{MIC_THEME}</strong>
                . Three stages: an online video round, Heads &amp; Tails, and
                the Grand Finale. {MIC_ELIGIBILITY}
              </p>
              <p className="mt-3 text-sm font-semibold text-heading">
                Registration deadline: {MIC_REGISTRATION_DEADLINE}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {infoImages.map((image) => (
                  <a
                    key={image.href}
                    href={image.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <img
                      src={image.href}
                      alt={image.alt}
                      loading="lazy"
                      className="w-full h-auto rounded-xl border border-border"
                    />
                    <span className="mt-2 block text-center text-sm text-muted group-hover:text-primary">
                      {image.label}: tap to open full size
                    </span>
                  </a>
                ))}
              </div>
            </MicDetailsButton>
          </div>
        </header>

        <div className="mt-6">
          {isMicRegistrationOpen() ? (
            <MicRegisterForm />
          ) : (
            <section
              aria-labelledby="mic-closed-title"
              className="rounded-xl border border-red-200 bg-red-50 p-6 text-center sm:p-8"
            >
              <h2
                id="mic-closed-title"
                className="text-2xl font-bold text-red-800"
              >
                Registration Closed
              </h2>
              <p className="mx-auto mt-3 max-w-md text-red-900">
                Registration for MIC 2026 has closed. Follow BUP Career
                Club&apos;s official page for competition updates.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={MIC_EVENT_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:opacity-90"
                >
                  Official event page
                </a>
                <Link
                  href="/events/mic"
                  className="inline-flex items-center justify-center rounded-lg border-2 border-primary px-6 py-3 font-semibold text-primary hover:bg-primary hover:text-white"
                >
                  About MIC
                </Link>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
