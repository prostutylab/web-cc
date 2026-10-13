import { MIC_IMAGES } from "@/content/mic";

// The logo files are 1080x1350 with big white margins. Show only the cropped
// box (see MIC_IMAGES) by sizing the image larger than its frame and shifting it.
const SOURCE_WIDTH = 1080;

function CroppedLogo({
  logo,
  alt,
  className = "",
}: {
  logo: { src: string; crop: { x: number; y: number; w: number; h: number } };
  alt: string;
  className?: string;
}) {
  const { x, y, w, h } = logo.crop;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      <img
        src={logo.src}
        alt={alt}
        width={SOURCE_WIDTH}
        className="absolute max-w-none"
        style={{
          width: `${(SOURCE_WIDTH / w) * 100}%`,
          left: `${(-x / w) * 100}%`,
          top: `${(-y / h) * 100}%`,
        }}
      />
    </div>
  );
}

export function AkgLogo({ className }: { className?: string }) {
  return (
    <CroppedLogo
      logo={MIC_IMAGES.akgLogo}
      alt="Abul Khayer Group logo"
      className={className}
    />
  );
}

export function MicLogo({ className }: { className?: string }) {
  return (
    <CroppedLogo
      logo={MIC_IMAGES.micLogo}
      alt="MIC 2026 logo"
      className={className}
    />
  );
}
