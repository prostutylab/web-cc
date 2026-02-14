import prisma from "@/lib/prisma";
import BoardInTable from "../components/BoardInTable";

export default async function BoardInPage() {
  const registrations = await prisma.boardInRegistration.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Board-In Registrations</h1>
      <BoardInTable registrations={registrations} />
    </div>
  );
}
