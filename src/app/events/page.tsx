"use client";

import EventCard from "@/components/EventCard";
import FadeIn from "@/components/FadeIn";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const events = [
  {
    title: "Career & Education Fest",
    description: `This is the largest job fest of Bangladesh University Of Professionals`,
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/career-fest.jpg?updatedAt=1750449400021",
    href: "/events/education-fest",
  },
  {
    title: "Career Edge",
    description:
      "Let's give you an edge in your career path. Put you ahead from the rest of the world.",
    image: "/edge-banner.jpeg",
    href: "/events/career-edge",
  },
  {
    title: "Board In",
    description:
      "Every successful career begins with a choice — a decision to take the first step...",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/boardin.png?updatedAt=1749780723468",
    href: "/events/board-in",
  },
  {
    title: "MIC- Make It Count",
    description: `MIC – Make It Count is one of the country's most prestigious public speaking contests hosted by BUP Career Club`,
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/mic.png?updatedAt=1749865132899",
    href: "/events/mic",
  },
];

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

const Events = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-80px 0px" });

  return (
    <>
      <section
        ref={heroRef}
        className="relative py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6"
            initial={{ opacity: 0, y: 28 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
          >
            Our Signature Events
          </motion.h1>

          <motion.div
            className="inline-flex items-center justify-center mb-6"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={heroInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          >
            <span className="block w-20 h-1 rounded-full bg-white/60"></span>
          </motion.div>

          <motion.p
            className="text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed text-white/90"
            initial={{ opacity: 0, y: 18 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
          >
            These are the moments that define us, shape our vision, and set us
            apart. Discover what makes our journey truly exceptional.
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={gridRef}
            className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10"
          >
            {events.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 36 }}
                animate={gridInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE }}
              >
                <EventCard
                  src={event.image}
                  href={event.href}
                  description={event.description}
                  title={event.title}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Events;
