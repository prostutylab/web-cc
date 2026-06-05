import AffiliationForm from "@/app/admin/components/AffiliationForm";
import { createAffiliation } from "../actions";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function NewAffiliationPage() {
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
        <h1 className="text-3xl font-bold text-gray-900">New Affiliation</h1>
        <p className="text-gray-500 mt-1 text-sm">
          Add a new affiliated company profile
        </p>
      </div>

      <AffiliationForm action={createAffiliation} submitLabel="Create Affiliation" />
    </div>
  );
}
