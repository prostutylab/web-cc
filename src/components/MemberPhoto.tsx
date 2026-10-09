"use client";

import Image from "next/image";
import { useState } from "react";

// Member photo in a fixed 4:5 box. Every photo is cropped the same way (fill the
// box, keep the top so faces stay in view). If the photo is missing or fails to
// load, the person's initials are shown instead of a broken image.
export default function MemberPhoto({
  src,
  name,
  sizes,
}: {
  src: string | null;
  name: string;
  sizes: string;
}) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-subtle">
      {src && !failed ? (
        <Image
          src={src}
          alt={name}
          fill
          sizes={sizes}
          onError={() => setFailed(true)}
          className="object-cover object-top"
        />
      ) : (
        <div
          aria-label={name}
          role="img"
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-secondary to-primary text-4xl font-bold text-white"
        >
          {initials || "?"}
        </div>
      )}
    </div>
  );
}
