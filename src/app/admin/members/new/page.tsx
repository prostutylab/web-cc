import MemberForm from "../../components/MemberForm";
import { createMember } from "../actions";

export default function NewMemberPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Add New Member</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <MemberForm action={createMember} />
      </div>
    </div>
  );
}
