import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import { CompanyCard } from "./CompanyCard";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

export const revalidate = 0;

const PAGE_SIZE = 20;

interface Props {
  searchParams: Promise<{ page?: string }>;
}

export default async function AffiliationsPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const currentPage = Math.max(1, parseInt(pageParam ?? "1", 10) || 1);

  const [companies, total] = await Promise.all([
    prisma.affiliatedCompany.findMany({
      orderBy: { sortOrder: "asc" },
      skip: (currentPage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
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
    }),
    prisma.affiliatedCompany.count(),
  ]);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <main className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden pt-36 pb-20"
        style={{
          background:
            "linear-gradient(135deg, var(--secondary) 0%, #0f2040 60%, #0a1628 100%)",
        }}
      >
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
          <h1 className="font-heading mt-3 text-[clamp(2rem,5vw,3.5rem)] font-bold text-white leading-tight">
            Affiliated Companies
          </h1>
          <p className="mt-4 text-white/60 max-w-xl mx-auto text-base leading-relaxed">
            BUP Career Club partners with leading organisations across industries
            to create career opportunities for our members.
          </p>
        </div>
      </section>

      {/* ── Grid ── */}
      <div className="container-content section">
        {companies.length === 0 ? (
          <div className="text-center py-24">
            <p style={{ color: "var(--text-muted)" }} className="text-base">
              No affiliated companies listed yet. Check back soon!
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {companies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Page {currentPage} of {totalPages}
                </p>
                <div className="flex items-center gap-2">
                  {currentPage > 1 ? (
                    <Link
                      href={`/affiliations?page=${currentPage - 1}`}
                      className="p-2 rounded-lg border transition-colors hover:bg-gray-50"
                      style={{ borderColor: "var(--border)" }}
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-5 h-5" style={{ color: "var(--text-body)" }} />
                    </Link>
                  ) : (
                    <span
                      className="p-2 rounded-lg border opacity-40 cursor-not-allowed"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <ChevronLeft className="w-5 h-5" style={{ color: "var(--text-body)" }} />
                    </span>
                  )}

                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter((p) => {
                      if (totalPages <= 7) return true;
                      if (p === 1 || p === totalPages) return true;
                      if (Math.abs(p - currentPage) <= 1) return true;
                      return false;
                    })
                    .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                      if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...");
                      acc.push(p);
                      return acc;
                    }, [])
                    .map((item, idx) =>
                      item === "..." ? (
                        <span key={`ellipsis-${idx}`} className="px-2 text-sm" style={{ color: "var(--text-subtle)" }}>
                          …
                        </span>
                      ) : (
                        <Link
                          key={item}
                          href={`/affiliations?page=${item}`}
                          className="min-w-[40px] h-10 flex items-center justify-center rounded-full text-sm font-semibold transition-colors"
                          style={
                            item === currentPage
                              ? { background: "var(--primary)", color: "#fff" }
                              : { background: "rgba(24,119,242,0.1)", color: "var(--primary)" }
                          }
                        >
                          {item}
                        </Link>
                      )
                    )}

                  {currentPage < totalPages ? (
                    <Link
                      href={`/affiliations?page=${currentPage + 1}`}
                      className="p-2 rounded-lg border transition-colors hover:bg-gray-50"
                      style={{ borderColor: "var(--border)" }}
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-5 h-5" style={{ color: "var(--text-body)" }} />
                    </Link>
                  ) : (
                    <span
                      className="p-2 rounded-lg border opacity-40 cursor-not-allowed"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <ChevronRight className="w-5 h-5" style={{ color: "var(--text-body)" }} />
                    </span>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
