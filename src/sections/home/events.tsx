"use client";

import EventCard from "@/components/EventCard";
import FadeIn from "@/components/FadeIn";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

const events = [
  {
    title: "BUP Career and Education Fest",
    description:
      "The Biggest flagship event where we connect students with top companies and educational institutions.",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/career-fest.jpg?updatedAt=1750449400021",
    href: "/events/career-fest",
  },
  {
    title: "Career Edge",
    description:
      "Let's give you an edge in your career path. Put you ahead from the rest of the world.",
    image:
      "https://ik.imagekit.io/byifopar1n/utilities/careeredge.png?updatedAt=1749861413800",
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

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: EASE },
  }),
};

const EventsSection = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-80px 0px" });

  return (
    <section className="my-20 max-w-[1280px] w-[90%] mx-auto">
      <div className="relative my-16 lg:py-28">
        {/* Decorative Headings */}
        <FadeIn direction="left">
          <h2
            className="text-6xl text-center sm:text-7xl lg:text-9xl lg:absolute z-0 top-0 left-0 font-extrabold uppercase"
            style={{
              background: "linear-gradient(to right, #6aa5ff, #3a77ff, #56b0ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            OUR
          </h2>
        </FadeIn>
        <FadeIn direction="right" delay={0.1}>
          <h2
            className="text-6xl sm:text-7xl lg:text-9xl text-center lg:absolute z-0 bottom-0 right-0 font-extrabold uppercase"
            style={{
              background: "linear-gradient(to right, #6aa5ff, #3a77ff, #56b0ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Events
          </h2>
        </FadeIn>

        <div
          ref={gridRef}
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-10 z-90"
        >
          {events.map((event, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              initial="hidden"
              animate={gridInView ? "visible" : "hidden"}
              custom={idx}
            >
              <EventCard
                src={event.image}
                href={event.href || "/events"}
                description={event.description}
                title={event.title}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
