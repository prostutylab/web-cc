"use client";

import { Check, Copy } from "lucide-react";
import { InputField } from "./InputField";
import { useEffect, useState } from "react";

interface StepTwoFormProps {
  formData: {
    segment: string;
    paymentMethod: string;
    transactionId?: string;
    paymentNumber?: string;
    coupon?: string;
  };
  errors: Record<string, string>;
  onChange: (field: string, value: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  isLoading?: boolean;
}

export function StepTwoForm({
  formData,
  errors,
  onChange,
  onBack,
  onSubmit,
  isLoading = false,
}: StepTwoFormProps) {
  const BKASH_NUMBER = "01777516396";
  const BKASH_NUMBER2 = "01798515645";
  const BASE_PRICE = 399;
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [discountInfo, setDiscountInfo] = useState<{
    finalAmount: number;
  } | null>(null);

  const [copied1, setCopied1] = useState(false);
  const [copied2, setCopied2] = useState(false);

  const handleCopy = (
    value: string,
    setCopiedFn: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    navigator.clipboard.writeText(value);
    setCopiedFn(true);

    setTimeout(() => setCopiedFn(false), 1500);
  };

  const handleApplyCoupon = async () => {
    if (!formData.coupon?.trim()) return;

    setCouponLoading(true);
    setCouponError("");
    setDiscountInfo(null);

    try {
      const response = await fetch("/api/validate-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: formData.coupon }),
      });

      const data = await response.json();

      if (!response.ok) {
        setCouponError(data.error || "Invalid coupon code");
      } else {
        let finalAmount = BASE_PRICE;
        if (data.type === "percentage") {
          finalAmount = Math.round(
            BASE_PRICE - BASE_PRICE * (data.discount / 100)
          );
        } else {
          finalAmount = Math.round(BASE_PRICE - data.discount);
        }

        setDiscountInfo({ finalAmount });
        setCouponError("");

        // Add this line to update the amount in parent formData
        onChange("amount", finalAmount.toString());
      }
    } catch {
      setCouponError("Failed to validate coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  useEffect(() => {
    // Scroll to top when this step loads
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-foreground">
        Complete Your Registration
      </h2>

      {/* Segment Selection */}
      <div>
        <h3 className="text-lg font-semibold text-foreground">
          Select Your Segment <span className="text-red-500">*</span>
        </h3>
        <h3 className="text-sm font-semibold text-red-600 mb-4">
          NOTE: You are eligible to attend only one segment.
        </h3>
        <div className="grid grid-cols-1 xm:grid-cols-2 gap-3">
          {/* Data Segment */}
          <button
            type="button"
            // onClick={() => onChange("segment", "data")}
            className={`p-4 rounded-lg border-2 opacity-70 transition-all cursor-pointer flex flex-col items-center gap-2
    ${
      formData.segment === "data"
        ? "border-primary bg-primary text-white" // ← text becomes white here
        : "border-gray-400 bg-background text-foreground"
    }`}
          >
            {/* Title */}
            <h4 className="font-semibold text-sm">Data</h4>

            {/* Subtitle */}
            <p className="text-xs opacity-70 -mt-2">Excel & SQL Skills</p>
            <h3 className="text-sm font-semibold text-red-600 mb-4">
              Seats Filled.
            </h3>

            {/* Icons Row */}
            <div className="flex items-center gap-3 my-2">
              <img
                src="/segments/excel.png"
                alt="Excel"
                className="w-12 h-12 object-contain"
              />
              <img
                src="/segments/sql.png"
                alt="SQL"
                className="w-12 h-12 object-contain"
              />
            </div>

            {/* Price */}
            <div className="text-lg font-bold">৳{BASE_PRICE}</div>
          </button>

          {/* Creative Segment */}
          <button
            type="button"
            onClick={() => onChange("segment", "creative")}
            className={`p-4 rounded-lg border-2 transition-all cursor-pointer flex flex-col items-center gap-2
    ${
      formData.segment === "creative"
        ? "border-primary bg-primary text-white" // ← all text becomes white
        : "border-border bg-background text-foreground hover:border-primary"
    }`}
          >
            {/* Title */}
            <h4 className="font-semibold text-sm">Creative</h4>

            {/* Subtitle */}
            <p className="text-xs opacity-70 -mt-2">Canva & CapCut</p>

            {/* Icons Row */}
            <div className="flex items-center gap-3 my-2">
              <img
                src="/segments/canva.png"
                alt="Canva"
                className="w-12 h-12 object-contain"
              />
              <img
                src="/segments/capcut.jpeg"
                alt="CapCut"
                className="w-12 h-12 object-contain"
              />
            </div>

            {/* Price */}
            <div className="text-lg font-bold">৳{BASE_PRICE}</div>
          </button>
        </div>
        {errors.segment && (
          <p className="text-red-500 text-sm mt-2">{errors.segment}</p>
        )}
      </div>

      {/* Payment Method Selection */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Select Payment Method <span className="text-red-500">*</span>
        </h3>
        <div className="grid grid-cols-1 xm:grid-cols-2 gap-3">
          {/* Cash Payment */}
          <button
            type="button"
            onClick={() => onChange("paymentMethod", "Cash")}
            className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
              formData.paymentMethod === "Cash"
                ? "border-primary bg-primary text-white"
                : "border-border bg-background text-foreground hover:border-primary"
            }`}
          >
            <div className="text-center">
              <div className="mb-3 flex justify-center">
                <img className="w-16" src={"/segments/taka.png"} />
              </div>
              <h4 className="font-semibold text-sm">Cash</h4>
              <p className="text-xs opacity-75 mt-1">
                Will be collected at Booth
              </p>
            </div>
          </button>

          {/* Bkash Payment */}
          <button
            type="button"
            onClick={() => onChange("paymentMethod", "Bkash")}
            className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
              formData.paymentMethod === "Bkash"
                ? "border-primary bg-primary text-white"
                : "border-border bg-background text-foreground hover:border-primary"
            }`}
          >
            <div className="text-center">
              <div className="mb-3 flex justify-center">
                <img className="w-24" src={"/segments/bkash.png"} />
              </div>
              <h4 className="font-semibold text-sm">bKash</h4>
              <p className="text-xs opacity-75 mt-1">Online Payment</p>
            </div>
          </button>
        </div>
        {errors.paymentMethod && (
          <p className="text-red-500 text-sm mt-2">{errors.paymentMethod}</p>
        )}
      </div>

      {/* Bkash Payment Details */}
      {formData.paymentMethod === "Bkash" && (
        <div className="bg-blue-50 border border-primary rounded-lg p-4 sm:p-6">
          <div className="mb-4 p-4 bg-white rounded-lg border border-primary">
            <p className="text-xs text-muted-foreground mb-1">Amount to Send</p>
            <div className="flex items-baseline gap-2">
              {discountInfo && (
                <span className="text-xl font-bold text-muted-foreground line-through">
                  ৳{BASE_PRICE}
                </span>
              )}
              <span
                className={`text-3xl font-bold ${
                  discountInfo ? "text-green-600" : "text-primary"
                }`}
              >
                ৳{discountInfo?.finalAmount || BASE_PRICE}
              </span>
            </div>
          </div>

          <h4 className="font-semibold text-foreground mb-3">Bkash Number</h4>
          <div className="bg-background border border-border rounded-lg p-3 mb-4 space-y-2">
            {/* Number 1 */}
            <div className="flex items-center justify-center gap-3">
              <p className="text-xl font-bold text-[#D12053] font-mono">
                {BKASH_NUMBER}
              </p>

              <button
                onClick={() => handleCopy(BKASH_NUMBER, setCopied1)}
                className="p-2 rounded-md hover:bg-gray-100 transition"
              >
                {copied1 ? (
                  <Check className="h-5 w-5 text-green-600" />
                ) : (
                  <Copy className="h-5 w-5" />
                )}
              </button>
            </div>

            <p className="text-center text-gray-700">OR</p>

            {/* Number 2 */}
            <div className="flex items-center justify-center gap-3">
              <p className="text-xl font-bold text-[#D12053] font-mono">
                {BKASH_NUMBER2}
              </p>

              <button
                onClick={() => handleCopy(BKASH_NUMBER2, setCopied2)}
                className="p-2 rounded-md hover:bg-gray-100 transition"
              >
                {copied2 ? (
                  <Check className="h-5 w-5 text-green-600" />
                ) : (
                  <Copy className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="font-semibold text-foreground mb-2">
              Apply Coupon (Optional)
            </h4>
            <div className="flex sm:flex-row flex-col items-start gap-2">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={formData.coupon || ""}
                onChange={(e) => {
                  onChange("coupon", e.target.value.toUpperCase());
                  setDiscountInfo(null);
                  setCouponError("");
                  onChange("amount", BASE_PRICE.toString());
                }}
                className={`flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 bg-background text-foreground transition-all ${
                  couponError
                    ? "border-red-500 focus:ring-red-500"
                    : "border-border focus:ring-primary"
                }`}
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                disabled={couponLoading || !formData.coupon}
                className="px-4 py-2 bg-primary text-white rounded-lg font-medium text-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity flex items-center gap-2"
              >
                {couponLoading ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  </>
                ) : (
                  "Apply"
                )}
              </button>
            </div>
            {couponError && (
              <p className="text-xs text-red-500 mt-2 font-semibold">
                ✗ {couponError}
              </p>
            )}
            {discountInfo && !couponError && (
              <p className="text-xs text-green-600 mt-2 font-semibold">
                ✓ Coupon applied successfully! New price: ৳
                {discountInfo.finalAmount}
              </p>
            )}
          </div>

          <p className="text-xs text-muted-foreground mb-4">
            After sending money, enter your transaction ID and payment number
            below
          </p>

          <InputField
            label="Transaction ID"
            type="text"
            placeholder="e.g., TXN123456789"
            value={formData.transactionId || ""}
            onChange={(e) => onChange("transactionId", e.target.value)}
            error={errors.transactionId}
            required
          />
          <div className="mt-4">
            <InputField
              label="Payment Number"
              type="tel"
              placeholder="Your Bkash number"
              value={formData.paymentNumber || ""}
              onChange={(e) => onChange("paymentNumber", e.target.value)}
              error={errors.paymentNumber}
              required
            />
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex  gap-4">
        <button
          onClick={onBack}
          className="flex-1 border-2 hover:text-white cursor-pointer border-primary text-primary font-semibold py-3 rounded-lg hover:bg-primary hover:bg-opacity-10 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onSubmit}
          disabled={isLoading}
          className="flex-1 bg-primary cursor-pointer text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Submitting..." : "Register"}
        </button>
      </div>
    </div>
  );
}
