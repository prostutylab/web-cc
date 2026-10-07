// Pricing + payment config for the MIC (Make It Count) 2026 registration.
// Shared by the client form (display) and the API route (authoritative price).

export const MIC_REGULAR_PRICE = 299;
export const MIC_EARLY_BIRD_PRICE = 199;

// Early bird ends 13 Oct 2026, 11:59 PM Bangladesh time (UTC+6).
// Stored as the first instant *after* the window so the comparison is `<`.
export const MIC_EARLY_BIRD_ENDS_AT = new Date("2026-10-14T00:00:00+06:00");

export const MIC_BKASH_NUMBERS = ["01886016959", "01531341624"] as const;

export function getMicBasePrice(now: Date = new Date()): number {
  return now < MIC_EARLY_BIRD_ENDS_AT
    ? MIC_EARLY_BIRD_PRICE
    : MIC_REGULAR_PRICE;
}

export function applyCouponToPrice(
  base: number,
  coupon: { discount: number; type: "percentage" | "amount" } | null
): number {
  if (!coupon) return base;
  const discounted =
    coupon.type === "percentage"
      ? base - base * (coupon.discount / 100)
      : base - coupon.discount;
  return Math.max(0, Math.round(discounted));
}

// Accepts 01XXXXXXXXX, +8801XXXXXXXXX or 8801XXXXXXXXX
export const BD_PHONE_REGEX = /^(?:\+?88)?01[3-9]\d{8}$/;
