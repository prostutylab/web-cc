import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Edge registration",
  description: "Registration for BUP Career Edge.",
  robots: { index: false, follow: true },
};

export default function CareerEdgeRegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
