import MemberForm from "../../components/MemberForm";
import { createMember } from "../actions";
import { getDbFeatures } from "@/lib/optionalColumns";

export default async function NewMemberPage() {
  const features = await getDbFeatures();
  return (
    <div>
      <h1 className="a-title">Add New Member</h1>
      <div className="a-card p-6">
        <MemberForm action={createMember} showWork={features.memberWork} />
      </div>
    </div>
  );
}
