// Rules for the affiliations (partner companies) pages: tiers, categories,
// short descriptions and search. Everything is plain functions on already-loaded
// rows, so it can be tested without a database.

export const AFFILIATION_TIERS = ["title", "signature", "partner"] as const;
export type AffiliationTier = (typeof AFFILIATION_TIERS)[number];

// The same three groups the home page uses.
export const TIER_LABELS: Record<AffiliationTier, string> = {
  title: "Title Sponsor",
  signature: "Signature Partners",
  partner: "Partner Organisations",
};

export interface AffiliationRow {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  category: string | null;
  tags: string[];
  seoDescription: string | null;
  content: unknown;
  tier: string | null;
}

// A missing or unknown tier counts as "partner".
export function tierOf(company: { tier: string | null }): AffiliationTier {
  return (AFFILIATION_TIERS as readonly string[]).includes(company.tier ?? "")
    ? (company.tier as AffiliationTier)
    : "partner";
}

// Categories are typed by hand, so "banking", "Banking " and "BANKING" would be
// three buttons. They are grouped ignoring case and extra spaces, and shown
// with the spelling that is used most often.
export function categoryKey(category: string | null | undefined): string {
  return (category ?? "").trim().replace(/\s+/g, " ").toLowerCase();
}

// A spelling that is all lowercase ("banking") gets a capital first letter.
// Mixed or upper case spellings ("FMCG", "eCommerce") are left alone.
function tidyLabel(label: string): string {
  return label === label.toLowerCase()
    ? label.charAt(0).toUpperCase() + label.slice(1)
    : label;
}

export function categoryOptions(
  companies: { category: string | null }[]
): { key: string; label: string; count: number }[] {
  const groups = new Map<string, { spellings: Map<string, number>; count: number }>();
  for (const company of companies) {
    const key = categoryKey(company.category);
    if (!key) continue;
    const spelling = (company.category ?? "").trim().replace(/\s+/g, " ");
    const group = groups.get(key) ?? { spellings: new Map(), count: 0 };
    group.count += 1;
    group.spellings.set(spelling, (group.spellings.get(spelling) ?? 0) + 1);
    groups.set(key, group);
  }
  return [...groups.entries()]
    .map(([key, group]) => ({
      key,
      count: group.count,
      label: tidyLabel([...group.spellings.entries()].sort((a, b) => b[1] - a[1])[0][0]),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

// The company profile is rich text saved as HTML. This turns it into plain text.
function htmlToText(html: string): string {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/(p|div|h[1-6]|li|br)>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

// Short text for a card: the SEO description if there is one, otherwise the
// start of the profile. Returns "" when the company has neither.
export function shortDescription(company: AffiliationRow, max = 140): string {
  const own = company.seoDescription?.trim();
  if (own) return own;
  const profile = typeof company.content === "string" ? htmlToText(company.content) : "";
  if (!profile) return "";
  if (profile.length <= max) return profile;
  const cut = profile.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 60 ? cut.lastIndexOf(" ") : max)}...`;
}

export interface AffiliationQuery {
  q: string;
  category: string; // a categoryKey, or ""
  page: number;
}

type RawParams = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export function parseAffiliationQuery(params: RawParams): AffiliationQuery {
  const page = parseInt(first(params.page), 10);
  return {
    q: first(params.q).trim().slice(0, 80),
    category: categoryKey(first(params.category)).slice(0, 60),
    page: Number.isFinite(page) && page > 0 ? Math.min(page, 1000) : 1,
  };
}

export function affiliationsHref(
  query: AffiliationQuery,
  change: Partial<{ q: string | null; category: string | null; page: number }>
): string {
  const merged = { ...query, ...change };
  if (!("page" in change)) merged.page = 1;
  const params = new URLSearchParams();
  if (merged.q) params.set("q", merged.q);
  if (merged.category) params.set("category", merged.category);
  if (merged.page && merged.page > 1) params.set("page", String(merged.page));
  const qs = params.toString();
  return qs ? `/affiliations?${qs}` : "/affiliations";
}

// Search over name, category, tags and the short description.
export function filterAffiliations<T extends AffiliationRow>(
  companies: T[],
  query: AffiliationQuery
): T[] {
  const q = query.q.toLowerCase();
  return companies.filter((c) => {
    if (query.category && categoryKey(c.category) !== query.category) return false;
    if (!q) return true;
    const haystack = [c.name, c.category ?? "", c.tags.join(" "), shortDescription(c)]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

// Splits companies into the three tier groups, keeping the saved sort order.
export function groupByTier<T extends AffiliationRow>(
  companies: T[]
): Record<AffiliationTier, T[]> {
  const groups: Record<AffiliationTier, T[]> = { title: [], signature: [], partner: [] };
  for (const company of companies) groups[tierOf(company)].push(company);
  return groups;
}
