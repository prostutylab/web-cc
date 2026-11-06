import Link from "next/link";
import { TrainFront } from "lucide-react";
import {
  BOARDIN_EXPRESS_EDITION,
  BOARDIN_EXPRESS_NAME,
  BOARDIN_EXPRESS_REGISTRATION_OPEN,
} from "@/content/boardInExpress";
import BoardInExpressForm from "./BoardInExpressForm";

// Board-In: Express 2026 application. Blue "night express" train theme:
// three platforms (ticket, route, baggage) and a boarding pass at the end.
export default function BoardInExpressRegisterPage() {
  return (
    <div className="bx-page on-dark relative min-h-screen overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="bx-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-2xl">
        <header className="mb-10 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-light/30 bg-primary/10 px-3.5 py-1.5 text-micro font-semibold uppercase tracking-[0.25em] text-primary-light">
            <span className="bx-led" aria-hidden="true" />
            {BOARDIN_EXPRESS_REGISTRATION_OPEN ? "Platform's open" : "Platform closed"}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,9vw,4.25rem)] font-extrabold leading-[1.02] tracking-tight text-white">
            {BOARDIN_EXPRESS_NAME.split(":")[0]}:
            <span className="block bg-gradient-to-r from-primary-light via-white to-primary-light bg-clip-text text-transparent">
              {BOARDIN_EXPRESS_NAME.split(":")[1]?.trim()}
            </span>
          </h1>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.3em] text-on-dark-muted">
            BUP Career Club · Recruitment {BOARDIN_EXPRESS_EDITION}
          </p>
          <div className="bx-rail mx-auto mt-8 max-w-sm" aria-hidden="true">
            <TrainFront className="bx-rail-train h-6 w-6 text-primary-light" />
          </div>
        </header>

        {BOARDIN_EXPRESS_REGISTRATION_OPEN ? (
          <BoardInExpressForm />
        ) : (
          <section className="bx-panel text-center">
            <h2 className="font-heading text-2xl font-bold text-white">This train has left the station</h2>
            <p className="mx-auto mt-3 max-w-md text-on-dark-muted">
              Registration for {BOARDIN_EXPRESS_NAME} {BOARDIN_EXPRESS_EDITION} has closed. Follow BUP
              Career Club for the next departure.
            </p>
            <Link href="/events" className="bx-btn-primary mt-6">
              See all events
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
