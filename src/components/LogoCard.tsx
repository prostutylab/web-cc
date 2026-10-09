// One partner logo in the scrolling strip. Every tile is the same size and
// every logo is drawn at the same height, so the row looks even. On devices
// with a mouse the logos are grey until hovered (see .logo-tile in globals.css);
// touch screens always show the full colour.
const LogoCard = ({
  name,
  logo,
  decorative = false,
}: {
  name: string;
  logo: string;
  // The strip repeats the logos to loop smoothly. Repeats are hidden from
  // screen readers so each partner is read out once.
  decorative?: boolean;
}) => (
  <div
    aria-hidden={decorative || undefined}
    className="logo-tile mx-3 flex h-24 w-40 shrink-0 items-center justify-center rounded-xl border border-border bg-white p-4 shadow-[var(--shadow-sm)]"
  >
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={logo || "/placeholder.svg"}
      alt={decorative ? "" : `${name} logo`}
      width={120}
      height={40}
      loading="lazy"
      decoding="async"
      className="h-10 w-auto max-w-[7.5rem] object-contain"
    />
  </div>
);

export default LogoCard;
