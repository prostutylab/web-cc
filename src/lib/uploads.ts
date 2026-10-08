import { randomUUID } from "crypto";

export type CvKind = "pdf" | "doc" | "docx";

// Detect the real file type from the first bytes. The browser-sent MIME type
// can be set to anything, so it is not trusted.
export function detectCvKind(buffer: Buffer): CvKind | null {
  if (buffer.subarray(0, 5).toString("latin1") === "%PDF-") return "pdf";
  // Legacy .doc is an OLE2 container.
  if (
    buffer.length > 4 &&
    buffer[0] === 0xd0 &&
    buffer[1] === 0xcf &&
    buffer[2] === 0x11 &&
    buffer[3] === 0xe0
  ) {
    return "doc";
  }
  // .docx is a zip archive.
  if (
    buffer.length > 4 &&
    buffer[0] === 0x50 &&
    buffer[1] === 0x4b &&
    buffer[2] === 0x03 &&
    buffer[3] === 0x04
  ) {
    return "docx";
  }
  return null;
}

export const CV_CONTENT_TYPES: Record<CvKind, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

// The server picks the storage name. Only a short sanitized stem of the
// client name is kept, so nothing like "../" can reach the storage path.
export function buildStorageName(clientName: unknown, kind: CvKind): string {
  const raw = typeof clientName === "string" ? clientName : "";
  const stem = raw
    .replace(/\.[^.]*$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 40);
  return `${Date.now()}_${randomUUID().slice(0, 8)}${stem ? `_${stem}` : ""}.${kind}`;
}
