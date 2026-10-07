import type { Metadata } from "next";
import MicRegisterForm from "./MicRegisterForm";

export const metadata: Metadata = {
  title: "MIC Registration | BUP Career Club",
  description: "Register for Make It Count 2026, a public speaking event.",
};

export default function MicRegisterPage() {
  return (
    <div className="min-h-screen bg-background pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="w-full mb-10">
          <img
            src="https://ik.imagekit.io/byifopar1n/utilities/mic.jpg"
            alt="Make It Count 2026"
            className="w-full sm:w-[80%] mx-auto h-auto rounded-xl object-cover"
          />
        </div>
        <MicRegisterForm />
      </div>
    </div>
  );
}
