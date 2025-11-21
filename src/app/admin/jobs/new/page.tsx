import JobForm from "../../components/JobForm";
import { createJob } from "../actions";

export default function NewJobPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Add New Job</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <JobForm action={createJob} />
      </div>
    </div>
  );
}
