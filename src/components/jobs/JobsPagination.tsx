import LinkPagination from "@/components/ui/LinkPagination";
import { jobsHref, type JobsQuery } from "@/lib/jobs";

// Jobs pagination: page links that keep the current filters.
export default function JobsPagination({
  query,
  totalPages,
}: {
  query: JobsQuery;
  totalPages: number;
}) {
  return (
    <LinkPagination
      page={query.page}
      totalPages={totalPages}
      hrefFor={(page) => jobsHref(query, { page })}
    />
  );
}
