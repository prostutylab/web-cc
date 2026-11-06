import { BOARDIN_EXPRESS_FULL_NAME } from "@/content/boardInExpress";
import prisma from "@/lib/prisma";
import { requireAdminPage } from "@/lib/adminAuth";
import { readScores } from "@/lib/boardInExpressScoring";
import BoardInExpressTable, {
  type ExpressRow,
} from "../components/BoardInExpressTable";

export const dynamic = "force-dynamic";

export default async function BoardInExpressAdminPage() {
  await requireAdminPage();
  const rows = await prisma.boardInExpressRegistration.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      fullName: true,
      studentId: true,
      email: true,
      phone: true,
      batch: true,
      department: true,
      scores: true,
      suggestedClusters: true,
      preferredCluster: true,
      cvUrl: true,
      emailSentAt: true,
      createdAt: true,
    },
  });

  const registrations: ExpressRow[] = rows.map((r) => ({
    ...r,
    scores: readScores(r.scores),
    emailSent: Boolean(r.emailSentAt),
    createdAt: r.createdAt.toISOString(),
  }));

  return (
    <div>
      <h1 className="a-title">{BOARDIN_EXPRESS_FULL_NAME}</h1>
      <BoardInExpressTable registrations={registrations} />
    </div>
  );
}
