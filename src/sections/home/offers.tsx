import { Briefcase, FileText, GraduationCap, Users } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// What a student gets from the club. Every card speaks to students, and each
// button goes to the page that matches its text.
const offers = [
  {
    icon: FileText,
    title: "Get Noticed by Recruiters",
    description:
      "Submit your CV once to our Talent Hub so recruiters in our network can find you. It is free for every BUP student.",
    cta: "Submit your CV",
    href: "/cv-bank",
  },
  {
    icon: Users,
    title: "Affiliations",
    description:
      "Our connectivity reaches out to hundreds of industries and organizations to provide opportunities for students to engage with them.",
    cta: "See affiliations",
    href: "/affiliations",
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
          {offers.map(({ icon: Icon, title, description, cta, href }, i) => (
            <FadeIn key={title} delay={0.1 + i * 0.18} className="h-full">
              <Card
                padding="lg"
                className="flex h-full flex-col shadow-[var(--shadow-lg)]"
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
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
