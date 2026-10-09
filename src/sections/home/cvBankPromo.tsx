import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import CountUp from "@/components/ui/CountUp";
import FadeIn from "@/components/FadeIn";
import { DEPARTMENT_COUNT } from "@/lib/departments";

// Talent Hub promo with three stat tiles.
// - "Free" is a fact about the form.
// - The department number comes from the same list the CV form uses.
// - "2000+ students placed" is NOT backed by any data in the project. It was
//   on the site before and is kept as it was, but it needs the club to confirm
//   it. See the Phase 3 notes.
const stats = [
  { value: null, text: "Free", label: "For every BUP student" },
  { value: DEPARTMENT_COUNT, suffix: "", label: "Departments welcome" },
  { value: 2000, suffix: "+", label: "Students placed" },
] as const;

export default function CvBankPromo() {
  return (
    <section
      aria-labelledby="talent-hub-title"
      className="container-content py-12 sm:py-16"
    >
      <FadeIn>
        <div className="on-dark relative overflow-hidden rounded-[var(--radius-2xl)] bg-gradient-to-br from-secondary via-secondary-light to-primary px-6 py-10 text-white sm:px-12 sm:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div className="text-center lg:text-left">
              <p className="mb-3 text-micro font-bold uppercase tracking-[0.2em] text-white/80">
                Talent Hub
              </p>
              <h2 id="talent-hub-title" className="heading-1">
                Get noticed by recruiters
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[var(--text-on-dark)] sm:text-lg lg:mx-0">
                Submit your CV once to the Talent Hub. You do not need to send
                it again for every application.
              </p>
              <div className="mt-8 flex justify-center lg:justify-start">
                <Button href="/cv-bank" variant="light" size="lg">
                  Submit your CV
                  <ArrowRight size={18} aria-hidden="true" />
                </Button>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {stats.map((stat) => (
                <li
                  key={stat.label}
                  className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 sm:flex-col sm:justify-center sm:gap-1 sm:py-6 sm:text-center lg:flex-row lg:justify-start lg:py-4 lg:text-left"
                >
                  <span className="text-4xl font-extrabold leading-none tabular-nums sm:text-5xl">
                    {stat.value === null ? (
                      stat.text
                    ) : (
                      <CountUp value={stat.value} suffix={stat.suffix} />
                    )}
                  </span>
                  <span className="text-sm leading-snug text-[var(--text-on-dark)]">
                    {stat.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
