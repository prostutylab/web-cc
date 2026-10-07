import prisma from "@/lib/prisma";
import MicRegistrationTable from "../components/MicRegistrationTable";

export const dynamic = "force-dynamic";

export default async function MicRegistrationsPage() {
  const registrations = await prisma.micRegistration.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">MIC Registrations</h1>
      <MicRegistrationTable registrations={registrations} />
    </div>
  );
}
