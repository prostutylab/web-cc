"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, FileText, Users, Building2 } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

const highlights = [
  { icon: FileText, value: "Free", label: "Always free for BUP students" },
  { icon: Users, label: "All 20 departments welcome", value: "20+" },
  { icon: Building2, label: "Students Placement Completed", value: "2000+" },
];

export default function CvBankPromo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section className="my-20 max-w-[1280px] w-[90%] mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 36 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary via-secondary-light to-primary text-white"
      >
        {/* Background radial glow */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 80% at 80% 50%, rgba(24,119,242,0.35) 0%, transparent 70%)",
          }}
        />

        <div className="relative flex flex-col lg:flex-row items-center gap-10 px-8 sm:px-12 py-12 lg:py-16">
          {/* ── Left: Text ── */}
          <div className="flex-1 text-center lg:text-left">
            <motion.p
              className="text-xs font-bold uppercase tracking-widest text-white/50 mb-3"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
            >
              BUP Career Club · Talent Hub
            </motion.p>

            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl text-white font-extrabold uppercase tracking-tight leading-tight mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            >
              Get Noticed by
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(to right, #6aa5ff, #90c6ff, #56b0ff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Top Recruiters
              </span>
            </motion.h2>

            <motion.p
              className="text-white/70 text-base sm:text-lg leading-relaxed mb-8 max-w-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
            >
              Submit your CV once to the BUP Career Club Talent Hub and let
              verified recruiters find you. No repeated applications — one
              submission, endless possibilities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
            >
              <Link
                href="/cv-bank"
                className="inline-flex items-center gap-2 bg-white text-primary font-bold px-7 py-3.5 rounded-full hover:bg-gray-50 transition-colors duration-300 text-sm sm:text-base"
              >
                Submit Your CV
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* ── Right: Highlight pills ── */}
          <div className="flex-shrink-0 flex flex-col gap-4 w-full lg:w-auto lg:min-w-[260px]">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-4 border border-white/10"
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.2 + i * 0.1, ease: EASE }}
              >
                <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <h.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xl font-extrabold leading-none">{h.value}</p>
                  <p className="text-white/60 text-xs mt-0.5">{h.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
