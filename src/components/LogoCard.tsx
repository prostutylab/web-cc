// One partner logo in the scrolling strip. Every tile is the same size and every
// logo is drawn at the same height, so the row looks even. Logos always show in
// their real colours.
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
    className="logo-tile mx-3 flex h-40 w-72 shrink-0 items-center justify-center rounded-xl border border-border bg-white p-4 shadow-[var(--shadow-sm)]"
  >
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={logo || "/placeholder.svg"}
      alt={decorative ? "" : `${name} logo`}
      width={240}
      height={96}
      loading="lazy"
      decoding="async"
      className="h-28 w-auto max-w-[15rem] object-contain"
    />
  </div>
);

export default LogoCard;
