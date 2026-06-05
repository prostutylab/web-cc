"use client";

import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";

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

export function CompanyCard({ company }: { company: CompanyCardData }) {
  return (
    <Link
      href={`/companies/${company.slug}`}
      className="group flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {/* ── Full-width image banner ── */}
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: "3/2", background: "#ffffff" }}
      >
        <img
          src={company.logoUrl}
          alt={`${company.name} logo`}
          className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        {/* Dark gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.45) 100%)" }}
        />

        {/* Category pill */}
        {company.category && (
          <span
            className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full pointer-events-none"
            style={{ background: "rgba(24,119,242,0.85)", color: "#fff" }}
          >
            {company.category}
          </span>
        )}

        {/* External link — button so it doesn't nest <a> inside <a> */}
        {company.website && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              window.open(company.website!, "_blank", "noopener,noreferrer");
            }}
            className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
            style={{ background: "rgba(255,255,255,0.92)", color: "#334155", boxShadow: "0 2px 8px rgba(0,0,0,0.18)" }}
            aria-label={`Visit ${company.name} website`}
          >
            <ExternalLink className="w-3 h-3" />
          </button>
        )}

        {/* Company name */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-3 pointer-events-none">
          <p className="text-white font-heading font-bold text-[15px] leading-snug drop-shadow-sm">
            {company.name}
          </p>
        </div>
      </div>

      {/* ── Card body ── */}
      <div className="px-4 pt-3 pb-4 flex flex-col flex-1">
        {company.seoDescription && (
          <p
            className="text-xs leading-relaxed line-clamp-2 mb-3"
            style={{ color: "var(--text-muted)" }}
          >
            {company.seoDescription}
          </p>
        )}

        {company.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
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
          className="flex items-center gap-1 mt-auto text-xs font-semibold group-hover:gap-2 transition-all duration-200"
          style={{ color: "var(--primary)" }}
        >
          Read more
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
}
