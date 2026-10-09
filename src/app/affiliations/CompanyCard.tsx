import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Badge from "@/components/ui/Badge";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { shortDescription, type AffiliationRow } from "@/lib/affiliations";

// One partner company. The logo sits whole inside its own padded box (nothing is
// drawn over it), the name is under the logo, and the category and a short
// description follow. Every card has the same parts so a row lines up.
export function CompanyCard({ company }: { company: AffiliationRow }) {
  const description = shortDescription(company);

  return (
    <Link
      href={`/companies/${company.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-[var(--shadow-sm)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
    >
      <CompanyLogo
        src={company.logoUrl}
        name={company.name}
        variant="box"
        className="border-b border-border"
      />

      <div className="flex flex-1 flex-col p-4">
        <h3 className="heading-4 text-base leading-snug line-clamp-2">
          {company.name}
        </h3>
        <div className="mt-2 min-h-6">
          {company.category && <Badge variant="primary">{company.category}</Badge>}
        </div>
        <p className="mt-2 min-h-10 text-sm leading-snug text-body line-clamp-2">
          {description || " "}
        </p>
        <span className="mt-auto inline-flex min-h-11 items-center gap-1 pt-2 text-sm font-semibold text-primary">
          Read more
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
