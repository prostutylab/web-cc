import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import AffiliationForm from "@/app/admin/components/AffiliationForm";
import { updateAffiliation } from "../../actions";
import { getAffiliationTiers, getDbFeatures } from "@/lib/optionalColumns";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default async function EditAffiliationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const company = await prisma.affiliatedCompany.findUnique({ where: { id } });
  if (!company) notFound();
  const [tiers, features] = await Promise.all([getAffiliationTiers(), getDbFeatures()]);

  // content is stored as a plain string in the Json field
  const content = typeof company.content === "string" ? company.content : "";

  const action = updateAffiliation.bind(null, id);

  return (
    <div>
      <div className="mb-6">
        <Link
          href="/admin/affiliations"
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors mb-4"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Affiliations
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">
          Edit — {company.name}
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Update this affiliated company profile
        </p>
      </div>

      <AffiliationForm
        action={action}
        submitLabel="Save Changes"
        showTier={features.affiliationTier}
        defaultValues={{
          name: company.name,
          slug: company.slug,
          logoUrl: company.logoUrl,
          website: company.website ?? "",
          category: company.category ?? "",
          tier: tiers.get(id) ?? "partner",
          tags: company.tags,
          seoTitle: company.seoTitle ?? "",
          seoDescription: company.seoDescription ?? "",
          content,
        }}
      />
    </div>
  );
}
