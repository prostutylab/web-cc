import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BoardIn: Express 2026 registration",
  description:
    "Board the BUP Career Club recruitment express: apply to join the club through BoardIn: Express 2026.",
  robots: { index: false, follow: true },
};

export default function BoardInRegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
