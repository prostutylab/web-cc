"use client";

import LogoCard from "./LogoCard";
import { useState } from "react";

// Infinite logo strip. It needs exactly 3 copies of the logos for a seamless
// loop (see CLAUDE.md). It stops while the pointer is over it, while it has
// keyboard focus, and whenever `paused` is true (the Pause button). Under
// "reduce motion" the global CSS stops the animation altogether.
const ScrollingRow = ({
  logos,
  direction = "left",
  paused = false,
}: {
  logos: { name: string; logo: string }[];
  direction?: "left" | "right";
  paused?: boolean;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);

  const animationName = direction === "left" ? "scroll-left" : "scroll-right";

  const animationStyle = {
    animation: `${animationName} 60s linear infinite`,
    animationPlayState: paused || isHovered || hasFocus ? "paused" : "running",
  } as React.CSSProperties;

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div
        className="inline-flex"
        style={animationStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setHasFocus(true)}
        onBlur={() => setHasFocus(false)}
      >
        {logos.map((logo, index) => (
          <LogoCard key={`first-${index}`} name={logo.name} logo={logo.logo} />
        ))}
        {logos.map((logo, index) => (
          <LogoCard
            key={`second-${index}`}
            name={logo.name}
            logo={logo.logo}
            decorative
          />
        ))}
        {logos.map((logo, index) => (
          <LogoCard
            key={`third-${index}`}
            name={logo.name}
            logo={logo.logo}
            decorative
          />
        ))}
      </div>
    </div>
  );
};

export default ScrollingRow;
