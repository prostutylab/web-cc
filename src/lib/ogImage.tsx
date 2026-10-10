import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// Share image (1200x630) used when a page is shared on Facebook, LinkedIn,
// WhatsApp and so on. Every page gets one: the site default, plus a specific one
// for each event and each job. They are drawn on request, so a job image always
// shows the current title.

export const OG_SIZE = { width: 1200, height: 630 } as const;

export interface OgContent {
  // Small line above the title, for example "Job" or "Event"
  eyebrow?: string;
  title: string;
  // Line under the title
  subtitle?: string;
}

// Long titles get a smaller font so they fit in the image.
function titleSize(title: string): number {
  if (title.length <= 28) return 84;
  if (title.length <= 50) return 68;
  if (title.length <= 80) return 56;
  return 46;
}

function clip(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}...` : text;
}

export async function renderOg({ eyebrow, title, subtitle }: OgContent) {
  const logo = await readFile(path.join(process.cwd(), "public", "logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const safeTitle = clip(title, 110);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "white",
          background: "linear-gradient(135deg, #0b2630 0%, #0d2040 55%, #1565d8 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={72} height={60} alt="" style={{ objectFit: "contain" }} />
          <div style={{ fontSize: 34, fontWeight: 700 }}>BUP Career Club</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {eyebrow && (
            <div
              style={{
                fontSize: 28,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "#9cc4ff",
              }}
            >
              {eyebrow}
            </div>
          )}
          <div style={{ fontSize: titleSize(safeTitle), fontWeight: 800, lineHeight: 1.1 }}>
            {safeTitle}
          </div>
          {subtitle && (
            <div style={{ fontSize: 34, color: "rgba(255,255,255,0.85)" }}>
              {clip(subtitle, 120)}
            </div>
          )}
        </div>

        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.75)" }}>
          bupcareerclub.com
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
