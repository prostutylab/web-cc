"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

// Company logo. If there is no image, or the image fails to load (links to other
// websites can break), it shows the first letter of the company name instead of
// a broken image.
//   variant="avatar": small square (job cards, job pages)
//   variant="box":    wide 3:2 box with padding, the logo fully inside it
//                     (company cards). Nothing is drawn over the logo.
export default function CompanyLogo({
  src,
  name,
  className,
  variant = "avatar",
}: {
  src?: string | null;
  name: string;
  className?: string;
  variant?: "avatar" | "box";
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
  const box = variant === "box";
  const [width, height] = box ? [240, 160] : [48, 48];
  const imgClass = box
    ? "h-full w-full object-contain p-6"
    : "h-full w-full object-contain p-1";

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden bg-white",
        box
          ? "aspect-[3/2] w-full"
          : "h-12 w-12 rounded-lg border border-border",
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
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={imgClass}
        />
      ) : showImage ? (
        // Other formats go through Next's image proxy: the browser only talks
        // to our site (no cookies or tracking from the logo's host), and the
        // result is cached and resized.
        <Image
          ref={imgRef}
          src={src as string}
          alt=""
          width={width}
          height={height}
          onError={() => setFailed(true)}
          className={imgClass}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            "font-bold uppercase text-primary",
            box ? "text-4xl" : "text-lg"
          )}
        >
          {name.trim().charAt(0) || "?"}
        </span>
      )}
    </div>
  );
}
