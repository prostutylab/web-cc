"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Copy, Check, ExternalLink } from "lucide-react";

interface CopyRecruiterEmailProps {
  email: string;
}

export default function CopyRecruiterEmail({
  email,
}: CopyRecruiterEmailProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Could not copy. Please copy manually: " + email);
    }
  };

  return (
    <div className="space-y-3 w-full">
      {/* Email display row */}
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl border"
        style={{
          background: "var(--surface-subtle)",
          borderColor: "var(--border)",
        }}
      >
        <Mail size={15} className="text-muted flex-shrink-0" />
        <span className="text-body text-sm font-medium flex-1 min-w-0 truncate">
          {email}
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={copyToClipboard}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-primary text-primary text-sm font-semibold hover:bg-primary hover:text-white transition-all duration-200"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied!" : "Copy Email"}
        </button>

        <Link
          href={`mailto:${email}`}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors duration-200"
        >
          <ExternalLink size={14} />
          Open Mail App
        </Link>
      </div>
    </div>
  );
}
