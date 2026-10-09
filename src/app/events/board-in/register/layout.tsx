import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Board-In application",
  description: "Apply to join BUP Career Club through the Board-In recruitment event.",
  robots: { index: false, follow: true },
};

export default function BoardInRegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
