import { eventOg } from "@/lib/ogEvent";

export const alt = "BUP Career Club event";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return eventOg("education-fest");
}
