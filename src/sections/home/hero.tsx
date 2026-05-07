"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Skill Development",
    description:
      "Curated workshops, seminars, and hands-on training sessions built to sharpen professional skills for the real world.",
    cta: "Book Seminar",
    href: "/events",
  },
  {
    title: "Get Noticed by Recruiters",
    description:
      "Submit your CV once to our Talent Hub and let verified recruiters from top companies find you — completely free for every BUP student.",
    cta: "Join Talent Hub",
    href: "/cv-bank",
  },
  {
    title: "Career Placement",
    description:
      "CV workshops, mock interviews, and direct employer connections — everything you need to land the right role.",
    cta: "Hire for a Role",
    href: "/jobs",
  },
];

// Two fixed lines — guaranteed layout regardless of screen size
const LINE1 = "Empowering The";
const LINE2 = "Future Leaders";

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

// Stagger all characters across both lines sequentially
const line1Chars = LINE1.replace(/ /g, "").length;
const line2Chars = LINE2.replace(/ /g, "").length;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.1,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 22, rotateX: -40 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.38, ease: EASE },
  },
};

// Content delay based on total character count across both lines
const totalCharCount = line1Chars + line2Chars;
const contentDelay = 0.1 + totalCharCount * 0.045 + 0.2;

const contentVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: contentDelay + delay, ease: EASE },
  }),
};

const cardContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: contentDelay + 0.35,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE },
  },
};

export default function HeroSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const handleScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.offsetWidth);
    setActiveCard(index);
  };

  return (
    <section
      className="hero-section relative h-screen min-h-[640px] overflow-hidden flex flex-col"
      style={{ backgroundColor: "#0d2040", color: "white" }}
    >
      {/* ── Dot-grid overlay ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(74,158,255,0.13) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Background photo — subtle zoom on load ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.img
          src="/homepage/cc-image.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 0.61, 0.36, 1] }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,22,40,0.1) 0%, rgba(10,22,40,0.25) 70%, rgba(10,22,40,0.55) 100%)",
          }}
        />
      </div>

      {/* ── All content ── */}
      <div className="relative z-10 flex flex-col flex-1 items-center justify-center text-center px-4 sm:px-8 lg:px-12 pt-12 pb-6 sm:pb-8">
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center">

          {/* Event badge */}
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.06] backdrop-blur-sm px-4 py-1.5 mb-5 sm:mb-6"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <span
              className="w-[7px] h-[7px] rounded-full shrink-0 animate-pulse"
              style={{ backgroundColor: "#4a9eff" }}
            />
            <span className="text-white/70 text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase">
              One of the largest Career clubs in Bangladesh
            </span>
          </motion.div>
          

          {/* ── Letter-by-letter heading ── */}
          <motion.h1
            className="font-extrabold uppercase tracking-tight leading-[1.1] mb-4 sm:mb-5 text-white text-center text-[9.5vw] sm:text-[clamp(1rem,5.8vw,5rem)]"
            style={{ perspective: "600px" }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            aria-label={`${LINE1} ${LINE2}`}
          >
            {/* Line 1 — never wraps */}
            <div aria-hidden="true" className="block whitespace-nowrap">
              {LINE1.split("").map((char, i) =>
                char === " " ? (
                  <span key={i}>&nbsp;</span>
                ) : (
                  <motion.span key={i} variants={letterVariants} style={{ display: "inline-block" }}>
                    {char}
                  </motion.span>
                )
              )}
            </div>
            {/* Line 2 — never wraps */}
            <div aria-hidden="true" className="block whitespace-nowrap">
              {LINE2.split("").map((char, i) =>
                char === " " ? (
                  <span key={i}>&nbsp;</span>
                ) : (
                  <motion.span key={i} variants={letterVariants} style={{ display: "inline-block" }}>
                    {char}
                  </motion.span>
                )
              )}
            </div>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-white/90 text-sm sm:text-[15px] leading-relaxed max-w-lg mb-7 sm:mb-8"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            BUP Career Club bridges academia and industry — empowering students
            with the skills, networks, and opportunities to lead tomorrow&apos;s
            workforce.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-white text-sm font-semibold px-7 py-[10px] rounded-full mb-10 sm:mb-12 transition-all duration-200 hover:brightness-110 active:scale-95"
              style={{ backgroundColor: "#1e5fe0" }}
            >
              Learn About Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* ── Feature cards ── */}

          {/* Mobile swiper */}
          <motion.div
            className="w-full sm:hidden"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            <div
              ref={sliderRef}
              onScroll={handleScroll}
              className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1 -mx-4 px-4"
              style={{
                scrollbarWidth: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {cards.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col text-left rounded-2xl p-5 border backdrop-blur-xl transition-all duration-300 shrink-0 snap-center"
                  style={{
                    width: "78vw",
                    backgroundColor: "rgba(30,95,224,0.12)",
                    borderColor: "rgba(74,158,255,0.25)",
                  }}
                >
                  <h3 className="text-white font-bold text-sm mb-2">
                    {card.title}
                  </h3>
                  <p className="text-white/80 text-[12px] leading-relaxed flex-1">
                    {card.description}
                  </p>
                  <Link
                    href={card.href}
                    className="mt-4 self-start text-[12px] font-semibold px-4 py-1.5 rounded-full border transition-all duration-200 hover:bg-[#4a9eff]/15 active:scale-95"
                    style={{
                      color: "#4a9eff",
                      borderColor: "rgba(74,158,255,0.4)",
                    }}
                  >
                    {card.cta}
                  </Link>
                </div>
              ))}
            </div>

            {/* Dot indicators */}
            <div className="flex justify-center gap-2 mt-3">
              {cards.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to card ${i + 1}`}
                  onClick={() => {
                    const el = sliderRef.current;
                    if (!el) return;
                    el.scrollTo({
                      left: i * el.offsetWidth,
                      behavior: "smooth",
                    });
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    activeCard === i
                      ? "w-5 h-1.5 bg-[#4a9eff]"
                      : "w-1.5 h-1.5 bg-white/25"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Desktop grid — staggered cards */}
          <motion.div
            className="hidden sm:grid grid-cols-3 gap-4 w-full"
            variants={cardContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {cards.map((card) => (
              <motion.div
                key={card.title}
                variants={cardVariants}
                className="flex flex-col text-left rounded-2xl p-5 sm:p-6 border backdrop-blur-xl transition-all duration-300 hover:border-[#4a9eff]/50"
                style={{
                  backgroundColor: "rgba(30,95,224,0.12)",
                  borderColor: "rgba(74,158,255,0.25)",
                }}
              >
                <h3 className="text-white font-bold text-sm mb-2">
                  {card.title}
                </h3>
                <p className="text-white/60 text-[12px] sm:text-[13px] leading-relaxed flex-1">
                  {card.description}
                </p>
                <Link
                  href={card.href}
                  className="mt-4 self-start text-[12px] font-semibold px-4 py-1.5 rounded-full border transition-all duration-200 hover:bg-[#4a9eff]/15 active:scale-95"
                  style={{
                    color: "#4a9eff",
                    borderColor: "rgba(74,158,255,0.4)",
                  }}
                >
                  {card.cta}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
