import prisma from "@/lib/prisma";
import BoardInTable from "../components/BoardInTable";

export default async function BoardInPage() {
  const registrations = await prisma.boardInRegistration.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="a-title">Board-In Registrations</h1>
      <BoardInTable registrations={registrations} />
    </div>
  );
}
