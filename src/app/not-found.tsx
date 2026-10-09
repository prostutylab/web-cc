import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

// Shown for any address that does not exist. It offers the places people most
// often want, so they are not left at a dead end.
export default function NotFound() {
  return (
    <main className="on-dark flex min-h-screen items-center bg-gradient-to-br from-secondary via-secondary-light to-primary py-28 text-white">
      <Container size="narrow" className="text-center">
        <p className="text-micro font-bold uppercase tracking-[0.2em] text-white/80">
          Error 404
        </p>
        <h1 className="heading-display mt-3">Page not found</h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-[var(--text-on-dark)] sm:text-lg">
          The page you are looking for does not exist, or it has moved. Try one
          of these instead.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" variant="light" size="lg">
            Go to the home page
          </Button>
          <Button href="/jobs" variant="outline-light" size="lg">
            Browse jobs
          </Button>
          <Button href="/events" variant="outline-light" size="lg">
            See events
          </Button>
        </div>
      </Container>
    </main>
  );
}
