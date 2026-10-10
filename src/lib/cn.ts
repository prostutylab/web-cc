// Joins class names and skips empty values: cn("a", cond && "b") -> "a b".
// Later classes do not override earlier ones (this is not tailwind-merge), so
// components pass variant classes first and let callers add layout classes only.
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
