import type { Metadata } from "next";
import { Users } from "lucide-react";
import LinkPagination from "@/components/ui/LinkPagination";
import MemberCard from "@/components/MemberCard";
import Chip from "@/components/ui/Chip";
import Container from "@/components/ui/Container";
import EmptyState from "@/components/ui/EmptyState";
import PageHero from "@/components/ui/PageHero";
import {
  getCurrentMembers,
  PANEL_LABELS,
  PANELS,
  paginate,
  type PanelValue,
} from "@/lib/members";

export const revalidate = 300;

const PAGE_SIZE = 12;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export const metadata: Metadata = {
  title: "Our Members",
  description:
    "Meet the executive and general members of BUP Career Club who are committed to building a brighter future.",
};

// The tabs, in the order they are shown. "all" is every panel except advisory.
const TABS: { id: "all" | PanelValue; label: string }[] = [
  { id: "advisory", label: PANEL_LABELS.advisory },
  { id: "all", label: "All Members" },
  { id: "executive", label: PANEL_LABELS.executive },
  { id: "sub_executive", label: PANEL_LABELS.sub_executive },
  { id: "executive_member", label: PANEL_LABELS.executive_member },
  { id: "general_member", label: PANEL_LABELS.general_member },
];

function hrefFor(panel: string, page: number): string {
  const params = new URLSearchParams();
  if (panel !== "all") params.set("panel", panel);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/members?${qs}` : "/members";
}

// Rendered on the server, so the members are in the page HTML (search engines
// and people without JavaScript see them). The tab and the page number are in
// the URL, for example /members?panel=executive&page=2.
export default async function MembersPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const rawPanel = Array.isArray(params.panel) ? params.panel[0] : params.panel;
  const panel =
    rawPanel && (PANELS as readonly string[]).includes(rawPanel) ? rawPanel : "all";
  const rawPage = parseInt(
    (Array.isArray(params.page) ? params.page[0] : params.page) ?? "1",
    10
  );

  const all = await getCurrentMembers(panel);
  const { items, page, totalPages } = paginate(
    all,
    Number.isFinite(rawPage) ? rawPage : 1,
    PAGE_SIZE
  );

  return (
    <main>
      <PageHero
        eyebrow="BUP Career Club"
        title="Our Members"
        description="The people who run BUP Career Club and its events."
      />

      <section className="py-12 sm:py-16">
        <Container>
          <div
            role="group"
            aria-label="Choose a panel"
            className="mb-10 flex flex-wrap justify-center gap-2"
          >
            {TABS.map((tab) => (
              <Chip key={tab.id} href={hrefFor(tab.id, 1)} selected={panel === tab.id}>
                {tab.label}
              </Chip>
            ))}
          </div>

          {items.length > 0 ? (
            <>
              <h2 className="sr-only">
                {TABS.find((t) => t.id === panel)?.label ?? "Members"}
              </h2>
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                {items.map((member) => (
                  <li key={member.id}>
                    <MemberCard member={member} />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <EmptyState
              icon={<Users size={24} />}
              title="No members listed in this panel yet"
              description="Choose another panel above."
            />
          )}

          <LinkPagination
            page={page}
            totalPages={totalPages}
            hrefFor={(p) => hrefFor(panel, p)}
          />
        </Container>
      </section>
    </main>
  );
}
