import type { Metadata } from "next";
import {
  MIC_ELIGIBILITY,
  MIC_IMAGES,
  MIC_REGISTRATION_DEADLINE,
  MIC_TAGLINE,
  MIC_THEME,
} from "@/content/mic";
import { MIC_FULL_NAME } from "@/lib/mic";
import { AkgLogo, MicLogo } from "../MicLogos";
import MicDetailsButton from "./MicDetailsButton";
import MicRegisterForm from "./MicRegisterForm";

export const metadata: Metadata = {
  title: "MIC Registration",
  description: `Register for ${MIC_FULL_NAME} 2026, a national public speaking competition.`,
};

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
          <MicRegisterForm />
        </div>
      </div>
    </div>
  );
}
