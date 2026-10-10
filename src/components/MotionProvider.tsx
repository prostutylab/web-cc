"use client";

import { MotionConfig } from "framer-motion";

// Tells every Framer Motion animation on the site to follow the visitor's
// "reduce motion" setting. With reducedMotion="user", movement (x, y, scale)
// is skipped and only opacity changes remain. No new dependency: framer-motion
// is already used by FadeIn and the home page sections.
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
