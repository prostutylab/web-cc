"use client"; // This directive marks it as a Client Component

import Link from "next/link";
import { useState } from "react";

interface CopyRecruiterEmailProps {
  email: string;
}

export default function CopyRecruiterEmail({ email }: CopyRecruiterEmailProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset "Copied!" message after 2 seconds
    } catch (err) {
      console.error("Failed to copy: ", err);
      alert("Failed to copy email.");
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-md text-sm">
        {email}
      </span>
      <button
        onClick={copyToClipboard}
        className="text-sm px-3 py-1 bg-primary text-white rounded-md hover:bg-blue-700 transition-colors duration-300"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <p>or</p>
      <Link
        href={`mailto:${email}`}
        className="text-sm px-3 py-1 bg-primary text-white rounded-md hover:bg-blue-700 transition-colors duration-300"
      >
        Email Now
      </Link>
    </div>
  );
}
