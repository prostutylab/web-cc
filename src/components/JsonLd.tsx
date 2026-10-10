// Puts structured data in the page as a JSON-LD script. "<" is escaped so that
// text from the database (job descriptions, company names) can never close the
// script tag and inject markup.
export default function JsonLd({ data }: { data: Record<string, unknown> | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
