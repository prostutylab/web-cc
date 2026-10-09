"use client";

import ScrollingRow from "@/components/ScrollingRow";
import FadeIn from "@/components/FadeIn";
import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";

const leftLogos = [
  { name: "Brac", logo: "/affiliations/brac.svg" },
  { name: "Bkash", logo: "/affiliations/bkash.svg" },
  { name: "Perfetti", logo: "/affiliations/perfetti.svg" },
  { name: "Shikho", logo: "/affiliations/shikho.png" },
  { name: "Sailor", logo: "/affiliations/sailor.svg" },
  { name: "SMC", logo: "/affiliations/smc.svg" },
  { name: "Aarong", logo: "/affiliations/aarong.svg" },
  { name: "Robi", logo: "/affiliations/robi.svg" },
  { name: "Marico", logo: "/affiliations/marico.svg" },
  { name: "Trust Bank", logo: "/affiliations/trust.svg" },
  { name: "Upay", logo: "/affiliations/upay.svg" },
  {
    name: "The Financial Express",
    logo: "/affiliations/thefinancialexpress.svg",
  },
  { name: "10 Minute School", logo: "/affiliations/10minuteschool.svg" },
  { name: "OB", logo: "/affiliations/ob.svg" },
  { name: "Interactive Cares", logo: "/affiliations/interactivecares.svg" },
  { name: "Yamaha", logo: "/affiliations/yamaha.svg" },
];

const rightLogos = [
  { name: "IDLC", logo: "/affiliations/idlc.svg" },
  { name: "BAT", logo: "/affiliations/bat.svg" },
  { name: "IPDC", logo: "/affiliations/ipdc.svg" },
  { name: "Yellow", logo: "/affiliations/yellow.svg" },
  { name: "Radio Carnival", logo: "/affiliations/radiocarnival.svg" },
  { name: "Nagad", logo: "/affiliations/nagad.svg" },
  { name: "Daraz", logo: "/affiliations/daraz.svg" },
  { name: "Unilever", logo: "/affiliations/uniliver.svg" },
  { name: "Banglalink", logo: "/affiliations/banglalink.svg" },
  { name: "Grameenphone", logo: "/affiliations/gp.svg" },
  { name: "Dabur", logo: "/affiliations/dabur.svg" },
  { name: "The Daily Star", logo: "/affiliations/thedailystar.svg" },
  { name: "Selise", logo: "/affiliations/selise.svg" },
  { name: "Beximco", logo: "/affiliations/beximco.svg" },
  { name: "Augmedix", logo: "/affiliations/augmedix.svg" },
  { name: "Bikroy.com", logo: "/affiliations/bikroydotcom.svg" },
  { name: "BB", logo: "/affiliations/bb.svg" },
];

/* ─── Signature Partner Card ───────────────────────────────────────────────── */
interface PartnerCardProps {
  src: string;
  alt: string;
  label: string;
  featured?: boolean;
  badge?: string;
}

function PartnerCard({
  src,
  alt,
  label,
  featured = false,
  badge,
}: PartnerCardProps) {
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={`
        relative flex flex-col items-center gap-4 p-8
        select-none overflow-hidden rounded-2xl
        transition-all duration-300 ease-out
        ${featured ? "flex-[1.3] -my-4" : "flex-1"}
      `}
      style={{
        border: featured ? "1px solid transparent" : "1px solid var(--border)",
        background: featured
          ? "linear-gradient(white, white) padding-box, linear-gradient(135deg, #6aa5ff, #3a77ff, #56b0ff) border-box"
          : "white",
        boxShadow: hovered
          ? featured
            ? "0 20px 48px -8px rgba(58,119,255,0.28), 0 4px 16px -4px rgba(58,119,255,0.16)"
            : "0 12px 32px -6px rgba(58,119,255,0.18), 0 2px 8px -2px rgba(0,0,0,0.06)"
          : featured
            ? "0 8px 24px -4px rgba(58,119,255,0.14), 0 2px 8px -2px rgba(0,0,0,0.04)"
            : "0 2px 8px -2px rgba(0,0,0,0.06)",
        transform: hovered
          ? featured
            ? "translateY(-6px) scale(1.01)"
            : "translateY(-4px)"
          : "translateY(0) scale(1)",
      }}
    >
      {/* Radial spotlight on hover */}
      {hovered && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(106,165,255,0.10) 0%, transparent 65%)`,
          }}
        />
      )}

      {/* Badge */}
      {featured && badge && (
        <span
          className="absolute top-4 left-1/2 -translate-x-1/2 text-micro font-bold tracking-widest uppercase px-3 py-1 rounded-full whitespace-nowrap"
          style={{
            background: "var(--primary-muted)",
            color: "var(--primary)",
            border: "1px solid rgba(21, 101, 216, 0.25)",
            letterSpacing: "0.12em",
          }}
        >
          {badge}
        </span>
      )}

      {/* Logo */}
      <div
        className={`
          flex items-center justify-center w-full rounded-xl px-4
          transition-transform duration-300
          ${featured ? "h-52 mt-8" : "h-44"}
          ${hovered ? "scale-105" : "scale-100"}
        `}
        style={{
          background: featured
            ? "linear-gradient(135deg, #f0f6ff, #e8f0ff)"
            : "var(--surface-muted, #f8fafc)",
        }}
      >
        <img src={src} alt={alt} className="object-contain w-full max-h-full" />
      </div>

      <p
        className={`font-semibold text-center leading-snug ${featured ? "text-lg" : "text-sm"}`}
        style={{ color: "var(--text-heading)" }}
      >
        {label}
      </p>

      {/* Bottom accent line for featured */}
      {featured && (
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] rounded-full transition-all duration-500"
          style={{
            width: hovered ? "60%" : "30%",
            background: "linear-gradient(to right, #6aa5ff, #3a77ff)",
          }}
        />
      )}
    </div>
  );
}

/* ─── Section Header ────────────────────────────────────────────────────────── */
function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="text-center mb-10 sm:mb-16">
      {eyebrow && <span className="section-label">{eyebrow}</span>}
      <h2 className="heading-1 mt-3">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-body">
        {subtitle}
      </p>
    </div>
  );
}

/* ─── Partner count pill ────────────────────────────────────────────────────── */
function CountPill({ count, label }: { count: number; label: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
      style={{
        background: "linear-gradient(135deg, #6aa5ff18, #3a77ff18)",
        border: "1px solid #3a77ff28",
        color: "#3a77ff",
      }}
    >
      <span
        className="w-5 h-5 rounded-full flex items-center justify-center text-white text-micro font-bold"
        style={{ background: "linear-gradient(135deg, #6aa5ff, #3a77ff)" }}
      >
        {count}
      </span>
      {label}
    </div>
  );
}

/* ─── Scrolling row with pause-on-hover ─────────────────────────────────────── */
function FadeRow({
  children,
  surfaceColor = "248,250,252",
}: {
  children: React.ReactNode;
  surfaceColor?: string;
}) {
  return (
    <div className="relative group">
      {/* Left fade */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to right, rgb(${surfaceColor}), transparent)`,
        }}
      />
      {children}
      {/* Right fade */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to left, rgb(${surfaceColor}), transparent)`,
        }}
      />
    </div>
  );
}

/* ─── Dot grid background decoration ───────────────────────────────────────── */
function DotGrid() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none opacity-40"
      style={{
        backgroundImage: `radial-gradient(circle, #3a77ff18 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
      }}
    />
  );
}

/* ─── Main Export ────────────────────────────────────────────────────────────── */
export default function Affiliation() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardsInView = useInView(cardsRef, { once: true, margin: "-80px 0px" });
  // Pause button for the moving logo rows (people who cannot hover need it)
  const [logosPaused, setLogosPaused] = useState(false);
  const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

  const cardVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.12, ease: EASE },
    }),
  };

  const partnerCards = [
    { src: "/affiliations/signature/trust-bank.png", alt: "Trust Bank PLC", label: "Trust Bank PLC", featured: false },
    { src: "/affiliations/signature/city-bank.svg", alt: "The City Bank PLC", label: "The City Bank PLC", featured: true, badge: "Title Sponsor" },
    { src: "/affiliations/signature/bmtf.png", alt: "Bangladesh Machine Tools Factory Ltd.", label: "Bangladesh Machine Tools Factory Ltd.", featured: false },
  ];

  return (
    <section className="w-full bg-white">
      {/* ── Signature Partners ── */}
      <div className="relative py-16 sm:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(58,119,255,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="container-content relative">
          <FadeIn direction="up">
            <SectionHeader
              title="Signature Partners"
              subtitle="The organisations that stand with us in shaping careers and futures."
            />
          </FadeIn>

          {/* Shared inView anchor */}
          <div ref={cardsRef} />

          {/* Mobile — vertical stack, featured first */}
          <div className="sm:hidden flex flex-col gap-4 max-w-sm mx-auto w-full">
            {[partnerCards[1], partnerCards[0], partnerCards[2]].map((card, i) => (
              <motion.div
                key={card.alt}
                variants={cardVariants}
                initial="hidden"
                animate={cardsInView ? "visible" : "hidden"}
                custom={i}
                className="rounded-2xl overflow-hidden"
                style={{
                  border: card.featured ? "1px solid transparent" : "1px solid var(--border)",
                  background: card.featured
                    ? "linear-gradient(white, white) padding-box, linear-gradient(135deg, #6aa5ff, #3a77ff, #56b0ff) border-box"
                    : "white",
                  boxShadow: card.featured
                    ? "0 8px 24px -4px rgba(58,119,255,0.14)"
                    : "0 2px 8px -2px rgba(0,0,0,0.06)",
                }}
              >
                {/* Logo */}
                <div
                  className="flex items-center justify-center w-full h-36 px-6"
                  style={{
                    background: card.featured
                      ? "linear-gradient(135deg, #f0f6ff, #e8f0ff)"
                      : "var(--surface-muted, #f8fafc)",
                  }}
                >
                  <img src={card.src} alt={card.alt} className="object-contain max-h-full w-full" />
                </div>

                {/* Text */}
                <div className="px-4 py-3 text-center">
                  <p
                    className="text-sm font-semibold leading-snug"
                    style={{ color: "var(--text-heading)" }}
                  >
                    {card.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop — horizontal row, original design */}
          <div
            className="hidden sm:flex flex-row items-stretch justify-center gap-6 max-w-4xl mx-auto"
          >
            {partnerCards.map((card, i) => (
              <motion.div
                key={card.alt}
                className="flex-1"
                variants={cardVariants}
                initial="hidden"
                animate={cardsInView ? "visible" : "hidden"}
                custom={i}
              >
                <PartnerCard {...card} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Partner Organisations ── */}
      <div
        className="relative py-16 sm:py-28 overflow-hidden"
        style={{ background: "var(--surface-muted)" }}
      >
        <div className="container-content relative text-center mb-10 sm:mb-14">
          <FadeIn direction="up">
            <SectionHeader
              eyebrow="Our Network"
              title="Partner Organisations"
              subtitle="A growing family of companies investing in the next generation of professionals."
            />
          </FadeIn>
        </div>

        <FadeIn direction="up" delay={0.1}>
          <div className="space-y-6">
            <FadeRow surfaceColor="248,250,252">
              <ScrollingRow
                logos={leftLogos}
                direction="left"
                paused={logosPaused}
              />
            </FadeRow>
            <FadeRow surfaceColor="248,250,252">
              <ScrollingRow
                logos={rightLogos}
                direction="right"
                paused={logosPaused}
              />
            </FadeRow>
          </div>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setLogosPaused((v) => !v)}
              aria-pressed={logosPaused}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-white px-5 text-sm font-medium text-body transition-colors hover:border-primary hover:text-primary"
            >
              {logosPaused ? (
                <Play size={16} aria-hidden="true" />
              ) : (
                <Pause size={16} aria-hidden="true" />
              )}
              {logosPaused ? "Play logo scrolling" : "Pause logo scrolling"}
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
