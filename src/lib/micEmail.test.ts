import { describe, expect, it } from "vitest";
import { buildMicConfirmationEmail } from "@/lib/micEmail";

describe("MIC confirmation email", () => {
  it("has the agreed wording and the event page link in both versions", () => {
    const { subject, text, html } = buildMicConfirmationEmail();
    expect(subject).toContain("MIC");
    for (const body of [text, html]) {
      expect(body).toContain("Dear Participant,");
      expect(body).toContain(
        "Abul Khayer Group Presents MIC - Make It Count 2026"
      );
      expect(body).toContain("https://www.facebook.com/share/1HeBpXwMSQ");
      expect(body).toContain("BUP Career Club");
    }
    expect(html).toContain('<a href="https://www.facebook.com/share/1HeBpXwMSQ">');
  });
});
