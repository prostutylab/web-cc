import type { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Tag, Clock, Building2, ChevronRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const company = await prisma.affiliatedCompany.findUnique({
    where: { slug },
    select: { name: true, seoTitle: true, seoDescription: true, logoUrl: true, tags: true },
  });
  if (!company) return { title: "Not Found" };

  const title = company.seoTitle || company.name;
  const description =
    company.seoDescription ||
    `Learn about ${company.name}, an affiliated partner of BUP Career Club.`;

  return {
    title,
    description,
    keywords: [...company.tags, company.name, "BUP Career Club", "affiliation", "Bangladesh"],
    openGraph: {
      title: `${title} | BUP Career Club`,
      description,
      url: `https://bupcareerclub.com/companies/${slug}`,
      type: "article",
      images: [{ url: company.logoUrl, alt: `${company.name} logo` }],
    },
    twitter: { card: "summary", title: `${title} | BUP Career Club`, description, images: [company.logoUrl] },
    alternates: { canonical: `https://bupcareerclub.com/companies/${slug}` },
  };
}

export async function generateStaticParams() {
  const companies = await prisma.affiliatedCompany.findMany({ select: { slug: true } });
  return companies.map((c) => ({ slug: c.slug }));
}

export const revalidate = 3600;

function readingTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, " ").trim();
  const words = text ? text.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / 200));
}

export default async function CompanyPage({ params }: Props) {
  const { slug } = await params;

  const [company, related] = await Promise.all([
    prisma.affiliatedCompany.findUnique({ where: { slug } }),
    prisma.affiliatedCompany.findMany({
      where: { slug: { not: slug } },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { name: true, slug: true, logoUrl: true, category: true, seoDescription: true },
    }),
  ]);

  if (!company) notFound();

  const rawContent = typeof company.content === "string" ? company.content : "";
  const isEmpty = !rawContent || rawContent === "<p></p>" || rawContent === "<p><br></p>";
  const minutes = readingTime(rawContent);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: company.website ?? `https://bupcareerclub.com/companies/${slug}`,
    logo: company.logoUrl,
    description: company.seoDescription ?? `${company.name} is an affiliated partner of BUP Career Club.`,
    memberOf: { "@type": "Organization", name: "BUP Career Club", url: "https://bupcareerclub.com" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main style={{ background: "var(--background)" }}>

        {/* ── Hero ── */}
        <section
          className="relative overflow-hidden pt-32 pb-20"
          style={{ background: "linear-gradient(150deg, #060f20 0%, #0b2040 50%, #091830 100%)" }}
        >
          {/* grid pattern */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: "radial-gradient(rgba(74,158,255,0.10) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }} />
          {/* glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
            style={{ background: "radial-gradient(ellipse, rgba(24,119,242,0.18) 0%, transparent 70%)" }} />

          <div className="container-content relative z-10">
            <Link href="/affiliations" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors text-sm mb-10 w-fit">
              <ArrowLeft className="w-3.5 h-3.5" />
              All Affiliations
            </Link>

            <div className="flex flex-col sm:flex-row items-start gap-7">
              {/* Logo card */}
              <div className="shrink-0 w-[88px] h-[88px] rounded-2xl flex items-center justify-center p-3.5 shadow-xl"
                style={{ background: "rgba(255,255,255,0.97)", border: "1px solid rgba(255,255,255,0.15)" }}>
                <img src={company.logoUrl} alt={`${company.name} logo`} className="object-contain w-full h-full" />
              </div>

              <div className="flex-1 min-w-0">
                {company.category && (
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest mb-2.5 px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(74,158,255,0.15)", color: "#7fc4ff", border: "1px solid rgba(74,158,255,0.22)" }}>
                    {company.category}
                  </span>
                )}
                <h1 className="text-white font-heading text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.15] mb-3">
                  {company.name}
                </h1>

                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/40 text-sm">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {minutes} min read
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    Affiliated Partner
                  </span>
                  {company.website && (
                    <a href={company.website} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-[#7fc4ff]/70 hover:text-[#7fc4ff] transition-colors">
                      <ExternalLink className="w-3.5 h-3.5" />
                      {company.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </a>
                  )}
                </div>

                {/* Tags */}
                {company.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 mt-4">
                    <Tag className="w-3 h-3 text-white/20" />
                    {company.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.1)" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom fade into page background */}
          <div className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
            style={{ background: "linear-gradient(to bottom, transparent, var(--background))" }} />
        </section>

        {/* ── Content + Sidebar ── */}
        <div className="container-content py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">

            {/* ── Main article ── */}
            <article className="flex-1 min-w-0">
              {isEmpty ? (
                <div className="flex flex-col items-center justify-center py-20 rounded-2xl border border-dashed"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
                  <Building2 className="w-10 h-10 mb-3 opacity-30" />
                  <p className="text-sm">Company profile coming soon.</p>
                </div>
              ) : (
                <div className="article-prose" dangerouslySetInnerHTML={{ __html: rawContent }} />
              )}

              {/* Bottom back link */}
              <div className="mt-14 pt-8 border-t flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
                <Link href="/affiliations" className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                  style={{ color: "var(--primary)" }}>
                  <ArrowLeft className="w-4 h-4" />
                  All Affiliations
                </Link>
                {company.website && (
                  <a href={company.website} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all hover:brightness-110"
                    style={{ background: "var(--primary)", color: "#fff" }}>
                    Visit Website
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>

            {/* ── Sticky Sidebar ── */}
            <aside className="w-full lg:w-64 xl:w-72 shrink-0 lg:sticky lg:top-24 space-y-4">

              {/* Company card */}
              <div className="rounded-2xl border overflow-hidden" style={{ background: "var(--surface)", borderColor: "var(--border)", boxShadow: "var(--shadow-md)" }}>
                {/* Logo banner */}
                <div className="h-28 flex items-center justify-center p-6 border-b" style={{ background: "var(--surface-muted)", borderColor: "var(--border)" }}>
                  <img src={company.logoUrl} alt={company.name} className="max-h-16 max-w-full object-contain" />
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: "var(--text-subtle)" }}>Company</p>
                    <p className="font-heading font-bold text-[15px] leading-snug" style={{ color: "var(--text-heading)" }}>{company.name}</p>
                  </div>
                  {company.category && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: "var(--text-subtle)" }}>Industry</p>
                      <p className="text-sm font-medium" style={{ color: "var(--text-body)" }}>{company.category}</p>
                    </div>
                  )}
                  {company.website && (
                    <a href={company.website} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-all hover:brightness-110 mt-2"
                      style={{ background: "var(--primary)", color: "#fff" }}>
                      Visit Website
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Tags card */}
              {company.tags.length > 0 && (
                <div className="rounded-2xl border p-4" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                  <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "var(--text-subtle)" }}>Topics</p>
                  <div className="flex flex-wrap gap-1.5">
                    {company.tags.map((tag) => (
                      <span key={tag} className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                        style={{ background: "var(--primary-muted)", color: "var(--primary)" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Partner badge */}
              <div className="rounded-2xl border p-4 text-center"
                style={{ background: "linear-gradient(135deg, #0b2040 0%, #091830 100%)", borderColor: "rgba(74,158,255,0.2)" }}>
                <img src="/logo.png" alt="BUP Career Club" className="w-8 h-8 object-contain mx-auto mb-2 opacity-90" />
                <p className="text-[11px] font-bold text-white/60 uppercase tracking-wider">Official Partner</p>
                <p className="text-white font-semibold text-sm mt-0.5">BUP Career Club</p>
              </div>
            </aside>
          </div>
        </div>

        {/* ── Related affiliations ── */}
        {related.length > 0 && (
          <section className="border-t" style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }}>
            <div className="container-content py-12 lg:py-14">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-heading text-xl font-bold" style={{ color: "var(--text-heading)" }}>
                  More Affiliations
                </h2>
                <Link href="/affiliations" className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                  style={{ color: "var(--primary)" }}>
                  View all
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((rel) => (
                  <Link key={rel.slug} href={`/companies/${rel.slug}`}
                    className="group flex items-center gap-4 rounded-2xl p-4 border transition-all hover:-translate-y-0.5"
                    style={{ background: "var(--surface)", borderColor: "var(--border)", boxShadow: "var(--shadow-sm)" }}>
                    <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center p-2 border"
                      style={{ background: "var(--surface-muted)", borderColor: "var(--border)" }}>
                      <img src={rel.logoUrl} alt={rel.name} className="object-contain w-full h-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-bold text-sm leading-snug truncate" style={{ color: "var(--text-heading)" }}>
                        {rel.name}
                      </p>
                      {rel.category && (
                        <p className="text-[11px] mt-0.5 truncate" style={{ color: "var(--text-muted)" }}>{rel.category}</p>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--primary)" }} />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
