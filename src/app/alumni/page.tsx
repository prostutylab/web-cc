import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import LinkPagination from "@/components/ui/LinkPagination";
import MemberCard from "@/components/MemberCard";
import Chip from "@/components/ui/Chip";
import Container from "@/components/ui/Container";
import EmptyState from "@/components/ui/EmptyState";
import PageHero from "@/components/ui/PageHero";
import { getAlumni, getAlumniBatches, paginate } from "@/lib/members";

export const revalidate = 300;

const PAGE_SIZE = 12;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export const metadata: Metadata = {
  title: "Our Alumni",
  description:
    "Past members of BUP Career Club, by batch. Some alumni also share where they work now.",
};

function hrefFor(batch: number | undefined, page: number): string {
  const params = new URLSearchParams();
  if (batch !== undefined) params.set("batch", String(batch));
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/alumni?${qs}` : "/alumni";
}

// Rendered on the server. The batch buttons are built from the batches that
// really exist in the data, so a new batch appears as soon as one alumnus is
// added. The batch and page number are in the URL, for example
// /alumni?batch=2021.
export default async function AlumniPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const rawBatch = parseInt(
    (Array.isArray(params.batch) ? params.batch[0] : params.batch) ?? "",
    10
  );
  const rawPage = parseInt(
    (Array.isArray(params.page) ? params.page[0] : params.page) ?? "1",
    10
  );

  const batches = await getAlumniBatches();
  const batch = batches.includes(rawBatch) ? rawBatch : undefined;
  const alumni = await getAlumni(batch);
  const { items, page, totalPages } = paginate(
    alumni,
    Number.isFinite(rawPage) ? rawPage : 1,
    PAGE_SIZE
  );

  return (
    <main>
      <PageHero
        eyebrow="BUP Career Club"
        title="Our Alumni"
        description="Past members of the club. Where an alumnus agreed to share it, you can see where they work now."
      />

      <section className="py-12 sm:py-16">
        <Container>
          {batches.length > 0 && (
            <div
              role="group"
              aria-label="Choose a batch"
              className="mb-10 flex flex-wrap justify-center gap-2"
            >
              <Chip href={hrefFor(undefined, 1)} selected={batch === undefined}>
                All batches
              </Chip>
              {batches.map((b) => (
                <Chip key={b} href={hrefFor(b, 1)} selected={batch === b}>
                  Batch {b}
                </Chip>
              ))}
            </div>
          )}

          {items.length > 0 ? (
            <>
              <h2 className="sr-only">
                {batch === undefined ? "All alumni" : `Alumni of batch ${batch}`}
              </h2>
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                {items.map((member) => (
                  <li key={member.id}>
                    <MemberCard member={member} alumni />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <EmptyState
              icon={<GraduationCap size={24} />}
              title="No alumni listed yet"
              description="Alumni appear here once they are added by the club."
            />
          )}

          <LinkPagination
            page={page}
            totalPages={totalPages}
            hrefFor={(p) => hrefFor(batch, p)}
          />
        </Container>
      </section>
    </main>
  );
}
