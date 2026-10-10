import { Mail, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { CONTACT } from "@/lib/site";

// "Partner with us" block for companies. This is where "For Recruiters" in the
// hero lands (id="partner"); /affiliations uses it too ("Become a partner").
// Contact is by email and phone. A web form would need somewhere to store the
// messages (and email to notify the club), so it is not built yet.
export default function PartnerCta({
  title = "Partner with us",
}: {
  title?: string;
}) {
  return (
    <section
      id="partner"
      aria-labelledby="partner-title"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      <Container>
        <div className="on-dark rounded-[var(--radius-2xl)] bg-secondary px-6 py-10 text-center text-white sm:px-12 sm:py-14">
          <p className="mb-3 text-micro font-bold uppercase tracking-[0.2em] text-primary-light">
            For companies
          </p>
          <h2 id="partner-title" className="heading-1">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-on-dark)] sm:text-lg">
            Looking to hire BUP students, sponsor an event or share an
            opportunity with them? Write to us and we will reply.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href={`mailto:${CONTACT.email}?subject=Partnership%20enquiry`}
              size="lg"
              variant="light"
            >
              <Mail size={18} aria-hidden="true" />
              Email us
            </Button>
            <Button
              href={CONTACT.phones[0].href}
              size="lg"
              variant="outline-light"
            >
              <Phone size={18} aria-hidden="true" />
              {CONTACT.phones[0].label}
            </Button>
          </div>
          <p className="mt-5 text-sm text-white/80">{CONTACT.email}</p>
        </div>
      </Container>
    </section>
  );
}
