import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import { CompanyCard } from "./CompanyCard";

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

export const revalidate = 0; // always fresh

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
