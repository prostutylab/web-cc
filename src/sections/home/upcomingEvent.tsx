"use client";

import React, { useEffect, useRef, useState } from "react";
import { Building2, Clock, Target, Users } from "lucide-react";
import { motion, useInView, type Variants } from "framer-motion";

// ── Event date constants ──────────────────────────────────────────────────────
const EVENT_START = new Date("2026-05-17T08:30:00");
const EVENT_END   = new Date("2026-05-21T23:59:59");

// ── Types ─────────────────────────────────────────────────────────────────────
type EventStatus = "upcoming" | "ongoing" | "ended";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function getEventStatus(): EventStatus {
  const now = new Date();
  if (now < EVENT_START) return "upcoming";
  if (now <= EVENT_END)  return "ongoing";
  return "ended";
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, EVENT_START.getTime() - Date.now());
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

// ── Stat card data ─────────────────────────────────────────────────────────────
const stats = [
  { icon: Building2, target: 40,   suffix: "+", label: "Companies",     comma: false },
  { icon: Users,     target: 5000, suffix: "",  label: "Students",      comma: true  },
  { icon: Target,    target: 350,  suffix: "+", label: "Opportunities", comma: false },
];

// ── Count-up hook ──────────────────────────────────────────────────────────────
function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return count;
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function UpcomingEvent() {
  const [isMounted, setIsMounted]   = useState(false);
  const [status, setStatus]         = useState<EventStatus>("upcoming");
  const [timeLeft, setTimeLeft]     = useState<TimeLeft>(getTimeLeft());

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px 0px" });

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-60px 0px" });

  const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

  const itemVariant = (delay: number) => ({
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay, ease: EASE } },
  });

  const statVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, delay: i * 0.12, ease: EASE },
    }),
  };

  // Avoid hydration mismatch — only run client-side logic after mount
  useEffect(() => {
    setIsMounted(true);
    setStatus(getEventStatus());
    setTimeLeft(getTimeLeft());

    const interval = setInterval(() => {
      setStatus(getEventStatus());
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-16 md:py-24"
      style={{ backgroundColor: "#EAF2FB" }}
    >
      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center text-center gap-10">
        {/* ── 1. Section label ── */}
        <motion.h2
          className="text-4xl sm:text-6xl md:text-5xl lg:text-6xl font-extrabold text-center uppercase"
          style={{
            background: "linear-gradient(to right, #6aa5ff, #3a77ff, #56b0ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          variants={itemVariant(0)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          Upcoming Event
        </motion.h2>

        {/* ── 2. Logo ── */}
        <motion.img
          src="/events/fest-logo.png"
          alt="BUP Career & Education Fest 2026"
          className="h-52 sm:h-64 md:h-80 object-contain"
          variants={itemVariant(0.1)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        />

        {/* ── 3. Countdown / Status block ── */}
        <motion.div
          variants={itemVariant(0.2)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full flex justify-center"
        >
          {isMounted ? (
            <>
              {status === "upcoming" && <UpcomingBlock timeLeft={timeLeft} />}
              {status === "ongoing" && <OngoingBlock />}
              {status === "ended" && <EndedBlock />}
            </>
          ) : (
            <UpcomingBlock timeLeft={timeLeft} />
          )}
        </motion.div>

        {/* ── 4. Stats ── */}
        <div ref={statsRef} className="w-full">
          <motion.p
            className="text-lg font-semibold uppercase tracking-widest mb-5"
            style={{ color: "var(--text-muted)" }}
            variants={itemVariant(0)}
            initial="hidden"
            animate={statsInView ? "visible" : "hidden"}
          >
            Fest 2025 at a Glance
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat, i) => (
              <StatCard
                key={stat.label}
                {...stat}
                index={i}
                inView={statsInView}
                statVariants={statVariants}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Stat card ─────────────────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  target,
  suffix,
  label,
  comma,
  index,
  inView,
  statVariants,
}: {
  icon: React.ElementType;
  target: number;
  suffix: string;
  label: string;
  comma: boolean;
  index: number;
  inView: boolean;
  statVariants: Variants;
}) {
  const count = useCountUp(target, 1800, inView);
  const display = comma ? count.toLocaleString("en-US") : String(count);

  return (
    <motion.div
      className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-8"
      style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
      variants={statVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={index}
    >
      <Icon className="w-7 h-7" style={{ color: "#2196F3" }} strokeWidth={1.75} />
      <span className="text-3xl md:text-4xl font-extrabold" style={{ color: "#0A2463" }}>
        {display}{suffix}
      </span>
      <span className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
        {label}
      </span>
    </motion.div>
  );
}

// ── State A: Upcoming ─────────────────────────────────────────────────────────
function UpcomingBlock({ timeLeft }: { timeLeft: TimeLeft }) {
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      {/* Heading */}
      <div className="flex items-center gap-1">
        <p
          className="text-lg sm:text-xl md:text-3xl font-bold tracking-tight"
          style={{ color: "#111" }}
        >
          COMING{" "}
          <span style={{ color: "#E53935" }} className="font-extrabold">
            LIVE
          </span>{" "}
          IN
        </p>
        <Clock className="w-6 h-6 text-gray-500 shrink-0" strokeWidth={1.75} />
      </div>

      {/* Countdown pill */}
      <div
        className="flex items-stretch rounded-full overflow-hidden text-white font-bold text-xl sm:text-2xl md:text-3xl select-none"
        style={{
          background: "linear-gradient(to right, #2979FF, #1565C0)",
          boxShadow: "0 6px 24px -4px rgba(41,121,255,0.40)",
        }}
      >
        <PillSegment value={pad(timeLeft.days)} label="D" />
        <PillDivider />
        <PillSegment value={pad(timeLeft.hours)} label="Hr" />
        <PillDivider />
        <PillSegment value={pad(timeLeft.minutes)} label="M" />
        <PillDivider />
        <PillSegment value={pad(timeLeft.seconds)} label="S" />
      </div>
    </div>
  );
}

function PillSegment({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-baseline gap-1 px-5 sm:px-7 py-4">
      <span className="tabular-nums">{value}</span>
      <span className="text-sm sm:text-base font-semibold opacity-80">{label}</span>
    </div>
  );
}

function PillDivider() {
  return <div className="w-px self-stretch" style={{ backgroundColor: "rgba(255,255,255,0.25)" }} />;
}

// ── State B: Ongoing ──────────────────────────────────────────────────────────
function OngoingBlock() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="flex items-center gap-3 px-7 py-4 rounded-full text-white font-bold text-lg sm:text-xl"
        style={{ backgroundColor: "#10B981", boxShadow: "0 6px 24px -4px rgba(16,185,129,0.40)" }}
      >
        <span
          className="w-3 h-3 rounded-full bg-white animate-pulse shrink-0"
          aria-hidden="true"
        />
        EVENT ONGOING
      </div>
      <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
        May 17 – May 21, 2026
      </p>
    </div>
  );
}

// ── State C: Ended ────────────────────────────────────────────────────────────
function EndedBlock() {
  return (
    <div
      className="flex flex-col items-center gap-3 rounded-2xl px-8 py-8 w-full max-w-md"
      style={{
        background:  "#f1f5f9",
        border:      "1px solid var(--border)",
        boxShadow:   "var(--shadow-sm)",
      }}
    >
      <p
        className="text-lg font-bold"
        style={{ color: "var(--text-heading)" }}
      >
        Event Has Ended
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
        Thank you to everyone who participated! Stay tuned for Fest 2027.
      </p>
      <a
        href="#"
        className="mt-2 text-sm font-semibold px-6 py-2 rounded-full transition-all duration-200 hover:brightness-110 active:scale-95"
        style={{ backgroundColor: "#1877f2", color: "white" }}
      >
        View Highlights
      </a>
    </div>
  );
}
