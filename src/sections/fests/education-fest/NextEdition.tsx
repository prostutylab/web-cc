import { Mail } from "lucide-react";
import { FaFacebookF } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { FEST } from "@/content/educationFest";
import { getEvent, getEventStatus } from "@/lib/events";
import { CONTACT, SOCIAL_LINKS } from "@/lib/site";

// After the fest: what happens next. The next edition has no recorded date, so
// the page says so and gives two ways to hear about it (Facebook and email).
// The Talent Hub stays open all year, so it is offered here too.
export default function NextEditionSection() {
  const done = getEventStatus(getEvent("education-fest")) === "completed";
  const facebook = SOCIAL_LINKS.find((s) => s.name === "Facebook");

  return (
    <section
      aria-label="What comes next"
      className="bg-surface py-14 lg:py-20"
    >
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {done && (
            <Card padding="lg">
              <SectionHeading
                eyebrow="Next edition"
                title="The next fest"
                id="fest-next-title"
                align="left"
                as="h2"
              />
              <p className="mt-4 text-body">
                {FEST.nextEdition.announced
                  ? FEST.nextEdition.text
                  : "The next edition has not been announced yet. Follow us on Facebook or email us to hear about it first."}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {facebook && (
                  <Button href={facebook.href} variant="outline">
                    <FaFacebookF size={16} aria-hidden="true" />
                    Follow on Facebook
                  </Button>
                )}
                <Button
                  href={`mailto:${CONTACT.email}?subject=Updates%20about%20the%20next%20Career%20%26%20Education%20Fest`}
                  variant="outline"
                >
                  <Mail size={16} aria-hidden="true" />
                  Email us
                </Button>
              </div>
            </Card>
          )}

          <Card padding="lg" className={done ? "" : "md:col-span-2"}>
            <p className="mb-3 text-micro font-bold uppercase tracking-[0.2em] text-primary">
              Talent Hub
            </p>
            <h2 className="heading-2">Submit your CV any time</h2>
            <p className="mt-4 text-body">
              The Talent Hub is open all year. Submit your CV once so that
              recruiters in our network can find you.
            </p>
            <div className="mt-6">
              <Button href="/cv-bank">Go to the Talent Hub</Button>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
