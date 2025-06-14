"use client";

import LogoCard from "./LogoCard";
import { useState } from "react";

const ScrollingRow = ({
  logos,
  direction = "left",
}: {
  logos: { name: string; logo: string }[];
  direction?: "left" | "right";
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const animationName = direction === "left" ? "scroll-left" : "scroll-right";

  const animationStyle = {
    animation: `${animationName} 60s linear infinite`,
    animationPlayState: isHovered ? "paused" : "running",
  } as React.CSSProperties;

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div
        className="inline-flex"
        style={animationStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {logos.map((logo, index) => (
          <LogoCard key={`first-${index}`} name={logo.name} logo={logo.logo} />
        ))}
        {logos.map((logo, index) => (
          <LogoCard key={`second-${index}`} name={logo.name} logo={logo.logo} />
        ))}
        {logos.map((logo, index) => (
          <LogoCard key={`third-${index}`} name={logo.name} logo={logo.logo} />
        ))}
      </div>
    </div>
  );
};

export default ScrollingRow;
