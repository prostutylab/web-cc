import type { Metadata } from "next";
import { BOARDIN_EXPRESS_FULL_NAME, BOARDIN_EXPRESS_NAME } from "@/content/boardInExpress";

export const metadata: Metadata = {
  title: `${BOARDIN_EXPRESS_NAME} registration`,
  description: `Apply to join BUP Career Club through ${BOARDIN_EXPRESS_FULL_NAME}.`,
  robots: { index: false, follow: true },
};

export default function BoardInRegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
