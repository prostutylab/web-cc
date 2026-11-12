import {
  BOARDIN_EXPRESS_CLOSES_AT,
  BOARDIN_EXPRESS_NAME,
  BOARDIN_EXPRESS_SPONSOR,
  isBoardInExpressOpen,
} from "@/content/boardInExpress";
import BoardInExpressForm from "./BoardInExpressForm";
import RegistrationGate, { ClosedPanel } from "./RegistrationGate";

// Checked on every request, so the page closes on time by itself.
export const dynamic = "force-dynamic";

// Board-In: Express 2026 application. Blue "night express" train theme:
// three platforms (ticket, route, baggage) and a boarding pass at the end.
export default function BoardInExpressRegisterPage() {
  const open = isBoardInExpressOpen();
  return (
    <div className="bx-page on-dark relative min-h-screen overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="bx-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-2xl">
        <header className="mb-10 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-light/30 bg-primary/10 px-3.5 py-1.5 text-micro font-semibold uppercase tracking-[0.25em] text-primary-light">
            <span className="bx-led" aria-hidden="true" />
            {open ? "Platform's open" : "Platform closed"}
          </p>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.25em] text-white/85">
            {BOARDIN_EXPRESS_SPONSOR} Presents
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.4rem,9vw,4.25rem)] font-extrabold leading-[1.02] tracking-tight text-white">
            {BOARDIN_EXPRESS_NAME.split(":")[0]}:
            <span className="block bg-gradient-to-r from-primary-light via-white to-primary-light bg-clip-text text-transparent">
              {BOARDIN_EXPRESS_NAME.split(":")[1]?.trim()}
            </span>
          </h1>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.3em] text-on-dark-muted">
            BUP Career Club · Recruitment drive
          </p>
          <div className="bx-rail mx-auto mt-8 max-w-xl" aria-hidden="true">
            <RailTrain />
          </div>
        </header>

        {open ? (
          <RegistrationGate closesAt={BOARDIN_EXPRESS_CLOSES_AT}>
            <BoardInExpressForm />
          </RegistrationGate>
        ) : (
          <ClosedPanel />
        )}
      </div>
    </div>
  );
}

// Side view of a bullet train facing right: CARRIAGES coaches pulled by a
// locomotive. Wheels sit on the bottom edge so it rides on the .bx-rail track.
const CARRIAGES = 5;
const CAR_W = 42; // carriage body width
const CAR_STEP = CAR_W + 4; // body + coupler gap
const LOCO_X = CARRIAGES * CAR_STEP + 2;
const TRAIN_W = LOCO_X + 54;

function RailTrain() {
  const cars = Array.from({ length: CARRIAGES }, (_, i) => 2 + i * CAR_STEP);
  const body = { fill: "var(--color-primary)", stroke: "var(--color-primary-light)" };
  const glass = "#cfe3ff";
  const wheels = [...cars.flatMap((x) => [x + 8, x + 32]), LOCO_X + 6, LOCO_X + 32];
  return (
    <svg
      className="bx-rail-train"
      viewBox={`0 0 ${TRAIN_W} 30`}
      width={TRAIN_W}
      height="30"
      fill="none"
      style={{ "--bx-train-w": `${TRAIN_W}px` } as React.CSSProperties}
    >
      {cars.map((x) => (
        <g key={x}>
          <rect x={x} y="5" width={CAR_W} height="19" rx="4" {...body} />
          {[8, 18, 28].map((w) => (
            <rect key={w} x={x + w} y="9" width="7" height="5" rx="1.5" fill={glass} />
          ))}
          <path d={`M${x + 2} 18h${CAR_W - 4}`} stroke="var(--color-primary-light)" strokeWidth="1.5" />
          {/* coupler to the next car */}
          <rect x={x + CAR_W} y="17" width="4" height="3" fill="var(--color-primary-light)" />
        </g>
      ))}
      {/* locomotive with a sloped nose */}
      <path
        d={`M${LOCO_X} 9a4 4 0 0 1 4-4h22c12 0 22 8 25 15l1 2a2 2 0 0 1-2 2H${LOCO_X}Z`}
        {...body}
      />
      <rect x={LOCO_X + 6} y="9" width="7" height="5" rx="1.5" fill={glass} />
      <path d={`M${LOCO_X + 18} 9h8c5 0 10 2 13 5h-21Z`} fill={glass} />
      <path d={`M${LOCO_X + 2} 18h46`} stroke="var(--color-primary-light)" strokeWidth="1.5" />
      <circle cx={LOCO_X + 49} cy="20.5" r="1.4" fill="#ffffff" />
      {wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="26" r="3.5" fill="var(--color-ink)" stroke="var(--color-primary-light)" />
          <circle cx={cx} cy="26" r="1" fill="var(--color-primary-light)" />
        </g>
      ))}
    </svg>
  );
}
