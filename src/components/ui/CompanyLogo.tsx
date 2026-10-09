"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

// Company logo in a fixed square box. If there is no image, or the image fails
// to load (the logo links come from other websites and can break), it shows
// the first letter of the company name instead of a broken image.
export default function CompanyLogo({
  src,
  name,
  className,
}: {
  src?: string | null;
  name: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The image can fail before React attaches onError (server-rendered page),
  // so check once after mount whether it already finished with no pixels.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);
  const showImage = Boolean(src) && !failed;
  const isSvg = /\.svg($|\?)/i.test(src ?? "");

  return (
    <div
      className={cn(
        "flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white",
        className
      )}
    >
      {showImage && isSvg ? (
        // Next's image proxy does not serve SVG, so SVGs load directly.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src as string}
          alt=""
          width={48}
          height={48}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1"
        />
      ) : showImage ? (
        // Other formats go through Next's image proxy: the browser only talks
        // to our site (no cookies or tracking from the logo's host), and the
        // result is cached and resized.
        <Image
          ref={imgRef}
          src={src as string}
          alt=""
          width={48}
          height={48}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <span
          aria-hidden="true"
          className="text-lg font-bold uppercase text-primary"
        >
          {name.trim().charAt(0) || "?"}
        </span>
      )}
    </div>
  );
}
