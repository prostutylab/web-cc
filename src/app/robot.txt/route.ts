import { NextResponse } from "next/server";

export async function GET() {
  const robotsContent = `
    User-agent: *
    Disallow: /staging-area/
    Allow: /

    Sitemap: https://bupcareerclub.com/sitemap.xml
  `;
  return new NextResponse(robotsContent, {
    headers: { "Content-Type": "text/plain" },
  });
}
