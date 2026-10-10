"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// Number that counts up from 0 the first time it scrolls into view.
// - The real number is in the server HTML, so search engines and visitors
//   without JavaScript see the final value.
// - If the visitor has "reduce motion" on, the number is never animated.
export default function CountUp({
  value,
  suffix = "",
  duration = 1600,
  className,
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(value);

  // After hydration, start from 0 so the count-up has something to animate.
  useEffect(() => {
    if (!reduceMotion) setShown(0);
  }, [reduceMotion]);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let frame = 0;
    let startTime: number | null = null;
    const step = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out
      setShown(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value, duration]);

  return (
    <span ref={ref} className={className}>
      {shown.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
