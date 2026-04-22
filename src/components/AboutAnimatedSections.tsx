"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Eye, Heart } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

const cards = [
  {
    icon: Target,
    title: "Mission",
    gradient: "from-[#1877f2] to-[#0b2630]",
    body: "To act as the placement centre for the students as well as the official liaison between the corporate entities and the students of Bangladesh University of Professionals.",
  },
  {
    icon: Eye,
    title: "Vision",
    gradient: "from-[#0b2630] to-[#1877f2]",
    body: "To play a major role in shaping up the careers of all the students of Bangladesh University Professionals and inspiring them to become the future leaders.",
  },
  {
    icon: Heart,
    title: "Our Values",
    gradient: "from-gray-700 to-[#0b2630]",
    values: ["Excellence", "Innovation", "Integrity", "Collaboration"],
    colSpan: true,
  },
];

export default function AboutAnimatedSections() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            className={`group ${card.colSpan ? "md:col-span-2 lg:col-span-1" : ""}`}
            initial={{ opacity: 0, y: 36 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            transition={{ duration: 0.55, delay: i * 0.13, ease: EASE }}
          >
            <div
              className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-8 text-white h-full transform transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl`}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold">{card.title}</h3>
              </div>

              {card.body && (
                <p className="text-white/90 leading-relaxed text-center">
                  {card.body}
                </p>
              )}

              {card.values && (
                <div className="space-y-3">
                  {card.values.map((v) => (
                    <div key={v} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full shrink-0" />
                      <span className="text-white/90">{v}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
