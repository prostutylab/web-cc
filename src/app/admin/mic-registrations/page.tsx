import prisma from "@/lib/prisma";
import MicRegistrationTable from "../components/MicRegistrationTable";

export const dynamic = "force-dynamic";

export default async function MicRegistrationsPage() {
  const registrations = await prisma.micRegistration.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="a-title">MIC Registrations</h1>
      <MicRegistrationTable registrations={registrations} />
    </div>
  );
}
