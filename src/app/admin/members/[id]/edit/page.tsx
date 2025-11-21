import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import MemberForm from "@/app/admin/components/MemberForm";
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

  const updateMemberWithId = updateMember.bind(null, id);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Edit Member</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <MemberForm member={member} action={updateMemberWithId} />
      </div>
    </div>
  );
}
