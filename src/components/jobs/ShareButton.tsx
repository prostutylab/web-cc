"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import Button, { type ButtonVariant } from "@/components/ui/Button";

// Shares the current page. Phones with a share sheet use it; everywhere else the
// link is copied and the button says so.
export default function ShareButton({
  title,
  variant = "outline",
}: {
  title: string;
  variant?: ButtonVariant;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const share = async () => {
    const url = window.location.href;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch (error) {
      // The visitor closing the share sheet is not an error.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  };

  return (
    <>
      <Button type="button" variant={variant} size="sm" onClick={share}>
        {state === "copied" ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Share2 size={16} aria-hidden="true" />
        )}
        Share
      </Button>
      <span role="status" className="sr-only">
        {state === "copied" && "Link copied"}
        {state === "failed" && "Could not copy the link"}
      </span>
      {state !== "idle" && (
        <span aria-hidden="true" className="text-sm font-medium">
          {state === "copied" ? "Link copied" : "Could not copy"}
        </span>
      )}
    </>
  );
}
