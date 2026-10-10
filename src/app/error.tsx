"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

// Shown when a page fails while loading. Visitors get a plain message and a way
// forward. The technical error is only written to the log (and the short
// reference code lets the club find it), never shown on the page.
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page error:", error);
  }, [error]);

  return (
    <main className="on-dark flex min-h-[70vh] items-center bg-gradient-to-br from-secondary via-secondary-light to-primary py-28 text-white">
      <Container size="narrow" className="text-center">
        <p className="text-micro font-bold uppercase tracking-[0.2em] text-white/80">
          Something went wrong
        </p>
        <h1 className="heading-1 mt-3">We could not load this page</h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-[var(--text-on-dark)] sm:text-lg">
          This is a problem on our side, not yours. Please try again. If it keeps
          happening, email us and mention the code below.
        </p>
        {error.digest && (
          <p className="mt-4 text-sm text-white/80">
            Reference: <span className="font-mono">{error.digest}</span>
          </p>
        )}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button type="button" onClick={reset} variant="light">
            Try again
          </Button>
          <Button href="/" variant="outline-light">
            Go to the home page
          </Button>
        </div>
      </Container>
    </main>
  );
}
