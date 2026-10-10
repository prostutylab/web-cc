import type { Metadata } from "next";
import { Search, SearchX } from "lucide-react";
import Chip from "@/components/ui/Chip";
import Container from "@/components/ui/Container";
import EmptyState from "@/components/ui/EmptyState";
import LinkPagination from "@/components/ui/LinkPagination";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import PartnerCta from "@/sections/home/partnerCta";
import prisma from "@/lib/prisma";
import { getAffiliationTiers } from "@/lib/optionalColumns";
import {
  affiliationsHref,
  AFFILIATION_TIERS,
  categoryOptions,
  filterAffiliations,
  groupByTier,
  parseAffiliationQuery,
  TIER_LABELS,
} from "@/lib/affiliations";
import { paginate } from "@/lib/members";
import { CompanyCard } from "./CompanyCard";

export const metadata: Metadata = {
  title: "Affiliations",
  description:
    "The companies and organisations that partner with BUP Career Club, grouped by partnership level. Search by name or filter by category.",
};

// Partner organisations per page. Title and signature partners are few and are
// always shown in full.
const PAGE_SIZE = 24;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function AffiliationsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = parseAffiliationQuery(await searchParams);

  const [rows, tiers] = await Promise.all([
    prisma.affiliatedCompany.findMany({
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      logoUrl: true,
      category: true,
      tags: true,
      seoDescription: true,
      content: true,
    },
  }),
    // Title / Signature / Partner level: only if the database has the column
    getAffiliationTiers(),
  ]);
  const all = rows.map((c) => ({ ...c, tier: tiers.get(c.id) ?? null }));

  const categories = categoryOptions(all);
  const matches = filterAffiliations(all, query);
  const groups = groupByTier(matches);
  const partners = paginate(groups.partner, query.page, PAGE_SIZE);
  const filtered = Boolean(query.q || query.category);

  return (
    <main>
      <PageHero
        eyebrow="Our network"
        title="Affiliated Companies"
        description="The companies and organisations that partner with BUP Career Club."
      />

      {/* Search and category filter */}
      <div className="border-b border-border bg-surface">
        <Container className="space-y-4 py-5">
          <form action="/affiliations" method="get" role="search" className="flex max-w-xl gap-2">
            {query.category && <input type="hidden" name="category" value={query.category} />}
            <label htmlFor="affiliations-search" className="sr-only">
              Search companies
            </label>
            <input
              id="affiliations-search"
              type="search"
              name="q"
              defaultValue={query.q}
              maxLength={80}
              placeholder="Search by company name, category or tag"
              className="min-h-11 w-full min-w-0 rounded-xl border border-border bg-white px-4 text-base text-heading placeholder:text-subtle"
            />
            <button
              type="submit"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-primary px-4 font-semibold text-white transition-colors hover:bg-primary-hover sm:px-5"
            >
              <Search size={18} aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <span className="sr-only sm:hidden">Search</span>
            </button>
          </form>

          {categories.length > 0 && (
            <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
              <Chip href={affiliationsHref(query, { category: null })} selected={!query.category}>
                All categories
              </Chip>
              {categories.map((c) => (
                <Chip
                  key={c.key}
                  href={affiliationsHref(query, { category: query.category === c.key ? null : c.key })}
                  selected={query.category === c.key}
                >
                  {c.label}
                </Chip>
              ))}
            </div>
          )}

          {filtered && (
            <p className="text-sm text-muted" aria-live="polite">
              <span className="font-bold text-heading">{matches.length}</span>{" "}
              {matches.length === 1 ? "company" : "companies"} found.{" "}
              <a href="/affiliations" className="font-semibold text-primary underline-offset-4 hover:underline">
                Clear filters
              </a>
            </p>
          )}
        </Container>
      </div>

      <Container className="space-y-14 py-12 sm:py-16">
        {matches.length === 0 ? (
          filtered ? (
            <EmptyState
              icon={<SearchX size={24} />}
              title="No companies match"
              description="Try a different search or category."
            />
          ) : (
            <EmptyState
              title="No companies listed yet"
              description="Our partners will appear here soon."
            />
          )
        ) : (
          AFFILIATION_TIERS.map((tier) => {
            const list = tier === "partner" ? partners.items : groups[tier];
            if (list.length === 0) return null;
            return (
              <section key={tier} aria-labelledby={`tier-${tier}`}>
                <SectionHeading
                  title={TIER_LABELS[tier]}
                  id={`tier-${tier}`}
                  align="left"
                  className="mb-8"
                />
                {/* Title sponsors are shown larger and centred, one per row on phones */}
                <ul
                  className={
                    tier === "title"
                      ? "mx-auto grid max-w-sm gap-5"
                      : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  }
                >
                  {list.map((company) => (
                    <li key={company.id}>
                      <CompanyCard company={company} />
                    </li>
                  ))}
                </ul>
                {tier === "partner" && (
                  <LinkPagination
                    page={partners.page}
                    totalPages={partners.totalPages}
                    hrefFor={(page) => affiliationsHref(query, { page })}
                  />
                )}
              </section>
            );
          })
        )}
      </Container>

      <PartnerCta title="Become a partner" />
    </main>
  );
}
