import prisma from "@/lib/prisma";
import RegistrationsTable from "../components/RegistrationTable";

export default async function RegistrationsPage() {
  const registrations = await prisma.registration.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Registrations</h1>
      <RegistrationsTable registrations={registrations} />
    </div>
  );
}
