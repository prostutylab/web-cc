import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import MemberForm from "@/app/admin/components/MemberForm";
import { getDbFeatures, getMemberWork } from "@/lib/optionalColumns";
import { updateMember } from "../../actions";

export default async function EditMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const member = await prisma.member.findUnique({
    where: { id },
  });

  if (!member) {
    notFound();
  }
  const [work, features] = await Promise.all([getMemberWork([id]), getDbFeatures()]);

  const updateMemberWithId = updateMember.bind(null, id);

  return (
    <div>
      <h1 className="a-title">Edit Member</h1>
      <div className="a-card p-6">
        <MemberForm
          member={{
            ...member,
            currentCompany: work.get(id)?.company ?? null,
            currentRole: work.get(id)?.role ?? null,
          }}
          action={updateMemberWithId}
          showWork={features.memberWork}
        />
      </div>
    </div>
  );
}
