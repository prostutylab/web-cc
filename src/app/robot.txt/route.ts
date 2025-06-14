export async function GET() {
  const body = `User-agent: *
Allow: /

Sitemap: https://bupcareerclub.vercel.app/sitemap.xml`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
