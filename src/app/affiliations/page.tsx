import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Affiliations",
  description:
    "Explore BUP Career Club's affiliated companies and partners across banking, telecom, FMCG, and more.",
  openGraph: {
    title: "Affiliations | BUP Career Club",
    description:
      "Explore BUP Career Club's affiliated companies and partners.",
    url: "https://bupcareerclub.com/affiliations",
  },
};

export const revalidate = 3600; // revalidate every hour

export default async function AffiliationsPage() {
  const companies = await prisma.affiliatedCompany.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      logoUrl: true,
      category: true,
      tags: true,
      seoDescription: true,
      website: true,
    },
  });

  // Group by category
  const categories = Array.from(
    new Set(companies.map((c) => c.category).filter(Boolean))
  ) as string[];

  return (
    <main
      className="min-h-screen"
      style={{ background: "var(--background)" }}
    >
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden pt-36 pb-20"
        style={{
          background:
            "linear-gradient(135deg, var(--secondary) 0%, #0f2040 60%, #0a1628 100%)",
        }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(74,158,255,0.12) 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div className="container-content relative z-10 text-center">
          <span className="section-label" style={{ color: "#4a9eff" }}>
            Our Network
          </span>
          <h1
            className="font-heading mt-3 text-[clamp(2rem,5vw,3.5rem)] font-bold text-white leading-tight"
          >
            Affiliated Companies
          </h1>
          <p className="mt-4 text-white/60 max-w-xl mx-auto text-base leading-relaxed">
            BUP Career Club partners with leading organisations across industries
            to create career opportunities for our members.
          </p>
        </div>
      </section>

      {/* ── Filter pills ── */}
      {categories.length > 0 && (
        <div
          className="sticky top-[72px] z-30 border-b"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          <div className="container-content py-3 flex gap-2 flex-wrap">
            <a
              href="#all"
              className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors"
              style={{
                borderColor: "var(--primary)",
                color: "var(--primary)",
                background: "var(--primary-muted)",
              }}
            >
              All
            </a>
            {categories.map((cat) => (
              <a
                key={cat}
                href={`#${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                  background: "var(--surface-muted)",
                }}
              >
                {cat}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* ── Content ── */}
      <div className="container-content section" id="all">
        {companies.length === 0 ? (
          <div className="text-center py-24">
            <p style={{ color: "var(--text-muted)" }} className="text-base">
              No affiliated companies listed yet. Check back soon!
            </p>
          </div>
        ) : categories.length > 0 ? (
          /* Grouped by category */
          <div className="space-y-16">
            {categories.map((cat) => {
              const group = companies.filter((c) => c.category === cat);
              return (
                <div
                  key={cat}
                  id={cat.toLowerCase().replace(/\s+/g, "-")}
                >
                  <h2
                    className="font-heading text-xl font-bold mb-6"
                    style={{ color: "var(--text-heading)" }}
                  >
                    {cat}
                  </h2>
                  <CompanyGrid companies={group} />
                </div>
              );
            })}
            {/* Uncategorised */}
            {companies.filter((c) => !c.category).length > 0 && (
              <div>
                <h2
                  className="font-heading text-xl font-bold mb-6"
                  style={{ color: "var(--text-heading)" }}
                >
                  Other Partners
                </h2>
                <CompanyGrid
                  companies={companies.filter((c) => !c.category)}
                />
              </div>
            )}
          </div>
        ) : (
          /* No categories — flat grid */
          <CompanyGrid companies={companies} />
        )}
      </div>
    </main>
  );
}

type CompanyCardData = {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  category: string | null;
  tags: string[];
  seoDescription: string | null;
  website: string | null;
};

function CompanyGrid({ companies }: { companies: CompanyCardData[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {companies.map((company) => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </div>
  );
}

function CompanyCard({ company }: { company: CompanyCardData }) {
  return (
    <div
      className="group relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {/* Full-card link overlay */}
      <Link
        href={`/companies/${company.slug}`}
        className="absolute inset-0 z-0"
        aria-label={`View ${company.name}`}
      />

      {/* ── Full-width image banner ── */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9", background: "var(--surface-muted)" }}>
        <img
          src={company.logoUrl}
          alt={`${company.name} logo`}
          className="w-full h-full object-contain p-8 transition-transform duration-500 group-hover:scale-105"
        />
        {/* Subtle bottom fade so image blends into card body */}
        <div
          className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, var(--surface-muted))" }}
        />
        {/* Category pill — top left */}
        {company.category && (
          <span
            className="absolute top-3 left-3 z-10 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
            style={{
              background: "rgba(24,119,242,0.12)",
              color: "var(--primary)",
              border: "1px solid rgba(24,119,242,0.2)",
              backdropFilter: "blur(8px)",
            }}
          >
            {company.category}
          </span>
        )}
        {/* External link — top right */}
        {company.website && (
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 right-3 z-10 w-7 h-7 flex items-center justify-center rounded-full transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
            style={{
              background: "rgba(255,255,255,0.9)",
              color: "var(--text-muted)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            }}
          >
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      {/* ── Card body ── */}
      <div className="relative z-10 p-4 flex flex-col flex-1">
        <h3
          className="font-heading font-bold text-[15px] leading-snug mb-1.5"
          style={{ color: "var(--text-heading)" }}
        >
          {company.name}
        </h3>

        {company.seoDescription && (
          <p
            className="text-xs leading-relaxed line-clamp-2"
            style={{ color: "var(--text-muted)" }}
          >
            {company.seoDescription}
          </p>
        )}

        {company.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {company.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{ background: "var(--primary-muted)", color: "var(--primary)" }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div
          className="flex items-center gap-1 mt-auto pt-3 text-xs font-semibold group-hover:gap-2 transition-all duration-200"
          style={{ color: "var(--primary)" }}
        >
          Learn more
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
}
