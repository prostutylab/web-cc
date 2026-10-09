import { Briefcase, FileText, GraduationCap } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// What a student gets from the club. Every card speaks to students, and each
// button goes to the page that matches its text.
const offers = [
  {
    icon: GraduationCap,
    title: "Skill Development",
    description:
      "Workshops, seminars and training sessions that build practical skills for work.",
    cta: "See events",
    href: "/events",
  },
  {
    icon: FileText,
    title: "Get Noticed by Recruiters",
    description:
      "Submit your CV once to our Talent Hub so recruiters in our network can find you. It is free for every BUP student.",
    cta: "Submit your CV",
    href: "/cv-bank",
  },
  {
    icon: Briefcase,
    title: "Career Placement",
    description:
      "CV workshops, mock interviews and direct connections with employers.",
    cta: "Browse jobs",
    href: "/jobs",
  },
];

// Sits over the bottom edge of the hero so the page flows on without a gap.
export default function Offers() {
  return (
    <section
      aria-label="What the club offers students"
      className="relative z-10 -mt-14 pb-4 sm:-mt-20"
    >
      <div className="container-content">
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {offers.map(({ icon: Icon, title, description, cta, href }) => (
            <Card
              key={title}
              padding="lg"
              className="flex flex-col shadow-[var(--shadow-lg)]"
            >
              <div
                aria-hidden="true"
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary"
              >
                <Icon size={22} />
              </div>
              <h2 className="heading-4">{title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-body sm:text-base">
                {description}
              </p>
              <div className="mt-5">
                <Button href={href} variant="outline" size="sm">
                  {cta}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
