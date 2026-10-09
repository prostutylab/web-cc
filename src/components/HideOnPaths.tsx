"use client";

import { usePathname } from "next/navigation";

// Renders its children everywhere except under the given path prefixes.
// Lets a server component (the footer) be hidden on /admin without turning
// the whole footer into a client component.
export default function HideOnPaths({
  prefixes,
  children,
}: {
  prefixes: string[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }
  return <>{children}</>;
}
