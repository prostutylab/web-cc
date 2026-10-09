"use client";

// Last-resort error page. It replaces the whole page (including the layout, the
// navigation and the style sheet), so it carries its own tags and plain styles.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#0b2630",
          color: "#ffffff",
          textAlign: "center",
          padding: "24px",
        }}
      >
        <main>
          <h1 style={{ fontSize: "2rem", margin: "0 0 12px" }}>
            Something went wrong
          </h1>
          <p style={{ margin: "0 0 24px", maxWidth: 480 }}>
            BUP Career Club could not load. Please try again in a moment.
          </p>
          {error.digest && (
            <p style={{ margin: "0 0 24px", opacity: 0.8 }}>
              Reference: {error.digest}
            </p>
          )}
          <button
            type="button"
            onClick={reset}
            style={{
              minHeight: 48,
              padding: "0 28px",
              borderRadius: 9999,
              border: 0,
              background: "#ffffff",
              color: "#0b2630",
              fontWeight: 700,
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
