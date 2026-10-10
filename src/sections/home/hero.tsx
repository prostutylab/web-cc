"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { SITE_NAME } from "@/lib/site";

// Two fixed lines, so the headline wraps the same way on every screen size
const LINE1 = "Empowering The";
const LINE2 = "Future Leaders";

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

// Stagger all characters across both lines sequentially
const totalCharCount =
  LINE1.replace(/ /g, "").length + LINE2.replace(/ /g, "").length;

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.1 },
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

// Content appears after the headline has finished
const contentDelay = 0.1 + totalCharCount * 0.045 + 0.2;

const contentVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: contentDelay + delay, ease: EASE },
  }),
};

function Line({ text }: { text: string }) {
  return (
    <span aria-hidden="true" className="block whitespace-nowrap">
      {text.split("").map((char, i) =>
        char === " " ? (
          <span key={i}>&nbsp;</span>
        ) : (
          <motion.span
            key={i}
            variants={letterVariants}
            style={{ display: "inline-block" }}
          >
            {char}
          </motion.span>
        ),
      )}
    </span>
  );
}

export default function HeroSection() {
  return (
    <section className="on-dark relative overflow-hidden bg-secondary-light text-white">
      {/* Background photo, darkened so text on top is always readable */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/homepage/cc-image.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary-light/50 via-secondary-light/40 to-secondary-light" />
      </div>

      {/* Height follows the content on phones, so the cards below start
          above the fold. From lg up it fills most of the screen. */}
      <div className="relative z-10 flex items-center justify-center px-4 pb-24 pt-28 text-center sm:px-8 sm:pb-28 sm:pt-32 lg:min-h-[min(46rem,100svh)] lg:pb-40 lg:pt-36">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
          <motion.p
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-micro font-semibold uppercase tracking-widest text-white sm:mb-6"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
          >
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] shrink-0 rounded-full bg-primary-light"
            />
            {SITE_NAME} · Since 2016
          </motion.p>

          <motion.h1
            className="mb-4 text-center text-[9.5vw] font-extrabold uppercase leading-[1.1] tracking-tight text-white sm:mb-5 sm:text-[clamp(1rem,5.8vw,5rem)]"
            style={{ perspective: "600px" }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            aria-label={`${LINE1} ${LINE2}`}
          >
            <Line text={LINE1} />
            <Line text={LINE2} />
          </motion.h1>

          <motion.p
            className="mb-8 max-w-xl text-base leading-relaxed text-[var(--text-on-dark)] sm:text-lg"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            We bridge the gap between academic excellence and industry success
            by connecting students with meaningful opportunities, networks, and
            skills through our events and initiatives.
          </motion.p>

          <motion.div
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <Button href="/cv-bank" size="lg">
              For Students
            </Button>
            <Button href="/events" size="lg" variant="outline-light">
              Browse Events
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
