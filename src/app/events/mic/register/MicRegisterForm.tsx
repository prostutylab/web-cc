"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy } from "lucide-react";
import { InputField } from "@/components/InputField";
import {
  applyCouponToPrice,
  BD_PHONE_REGEX,
  getMicBasePrice,
  MIC_BKASH_NUMBERS,
  MIC_EARLY_BIRD_ENDS_AT,
  MIC_REGULAR_PRICE,
} from "@/lib/mic";

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  institute: string;
  studentId: string;
  segment: "" | "college" | "university";
  coupon: string;
  transactionId: string;
}

type Errors = Partial<Record<keyof FormData, string>>;
type AppliedCoupon = { discount: number; type: "percentage" | "amount" };

const SEGMENTS = [
  { value: "college", label: "College" },
  { value: "university", label: "University" },
] as const;

export default function MicRegisterForm() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phone: "",
    email: "",
    institute: "",
    studentId: "",
    segment: "",
    coupon: "",
    transactionId: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(
    null,
  );
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [confirmError, setConfirmError] = useState("");

  // Computed after mount so server HTML and client agree on the price.
  const [basePrice, setBasePrice] = useState(MIC_REGULAR_PRICE);
  const [msLeft, setMsLeft] = useState(0);
  const isEarlyBird = msLeft > 0;
  useEffect(() => {
    // Ticks every second; when the window closes the price flips to regular.
    const tick = () => {
      const now = new Date();
      setBasePrice(getMicBasePrice(now));
      setMsLeft(Math.max(0, MIC_EARLY_BIRD_ENDS_AT.getTime() - now.getTime()));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const countdown = (() => {
    const total = Math.floor(msLeft / 1000);
    return [
      { label: "Days", value: Math.floor(total / 86400) },
      { label: "Hours", value: Math.floor((total % 86400) / 3600) },
      { label: "Mins", value: Math.floor((total % 3600) / 60) },
      { label: "Secs", value: total % 60 },
    ];
  })();

  const finalAmount = applyCouponToPrice(basePrice, appliedCoupon);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateStep1 = () => {
    const e: Errors = {};
    if (!formData.fullName.trim()) e.fullName = "Full name is required";
    if (!formData.phone.trim()) e.phone = "Phone number is required";
    else if (!BD_PHONE_REGEX.test(formData.phone.replace(/[\s-]/g, "")))
      e.phone = "Enter a valid Bangladeshi phone number";
    if (!formData.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      e.email = "Invalid email format";
    if (!formData.institute.trim()) e.institute = "Institute is required";
    if (!formData.studentId.trim()) e.studentId = "Student ID is required";
    if (!formData.segment) e.segment = "Please select a segment";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleApplyCoupon = async () => {
    if (!formData.coupon.trim()) return;
    setCouponLoading(true);
    setCouponError("");
    setAppliedCoupon(null);
    try {
      const res = await fetch("/api/validate-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: formData.coupon }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCouponError(data.error || "Invalid coupon code");
      } else {
        setAppliedCoupon({ discount: data.discount, type: data.type });
      }
    } catch {
      setCouponError("Failed to validate coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  const handleCopy = (number: string) => {
    navigator.clipboard.writeText(number);
    setCopiedNumber(number);
    setTimeout(() => setCopiedNumber(null), 1500);
  };

  const handleSubmit = async () => {
    if (!formData.transactionId.trim()) {
      setErrors({ transactionId: "Transaction ID is required" });
      return;
    }
    if (!confirmed) {
      setConfirmError("Please confirm that your information is correct");
      return;
    }
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/mic/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");

      localStorage.setItem("registrationSuccess", "true");
      router.replace("/success");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-10 text-center">
        <h1 className="text-2xl sm:text-4xl font-bold text-heading mb-2">
          MIC Registration
        </h1>
        <p className="text-muted">Make It Count 2026 — Public Speaking</p>
      </div>

      {/* Progress */}
      <div className="mb-3 flex items-center">
        <div className="flex items-center justify-center w-10 h-10 rounded-full font-semibold text-white bg-primary">
          1
        </div>
        <div
          className={`flex-1 h-1 mx-2 rounded ${
            step === 2 ? "bg-primary" : "bg-border"
          }`}
        />
        <div
          className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
            step === 2 ? "bg-primary text-white" : "border border-border"
          }`}
        >
          2
        </div>
      </div>
      <div className="flex justify-between mb-8 text-sm text-muted">
        <span className={step === 1 ? "text-primary font-semibold" : ""}>
          Your Information
        </span>
        <span className={step === 2 ? "text-primary font-semibold" : ""}>
          Payment
        </span>
      </div>

      {submitError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 font-medium">{submitError}</p>
        </div>
      )}

      <div className="bg-surface rounded-lg shadow-lg p-4 sm:p-8 border border-border">
        {step === 1 ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-heading">
              Your Information
            </h2>

            <InputField
              label="Full Name"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              error={errors.fullName}
              required
            />
            <InputField
              label="Phone Number (WhatsApp Preferred)"
              type="tel"
              placeholder="01XXXXXXXXX"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              error={errors.phone}
              required
            />
            <InputField
              label="Email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              error={errors.email}
              required
            />
            <InputField
              label="Institute"
              placeholder="Your Institute Name"
              value={formData.institute}
              onChange={(e) => handleChange("institute", e.target.value)}
              error={errors.institute}
              required
            />
            <InputField
              label="Student ID"
              placeholder="Your student ID"
              value={formData.studentId}
              onChange={(e) => handleChange("studentId", e.target.value)}
              error={errors.studentId}
              required
            />

            <fieldset>
              <legend className="block text-sm font-medium text-heading mb-2">
                Segment <span className="text-red-500">*</span>
              </legend>
              <div className="grid grid-cols-2 gap-3">
                {SEGMENTS.map((s) => (
                  <label
                    key={s.value}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.segment === s.value
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary"
                    }`}
                  >
                    <input
                      type="radio"
                      name="segment"
                      value={s.value}
                      checked={formData.segment === s.value}
                      onChange={() => handleChange("segment", s.value)}
                      className="accent-primary w-4 h-4"
                    />
                    <span className="font-semibold text-sm">{s.label}</span>
                  </label>
                ))}
              </div>
              {errors.segment && (
                <p className="text-red-500 text-sm mt-1">{errors.segment}</p>
              )}
            </fieldset>

            <button
              type="button"
              onClick={() => validateStep1() && setStep(2)}
              className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              Next
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-heading">Payment</h2>

            {/* Amount */}
            <div className="p-4 bg-blue-50 rounded-lg border border-primary">
              <p className="text-xs text-muted mb-1">
                Amount to Send {isEarlyBird && "(Early Bird)"}
              </p>
              <div className="flex items-baseline gap-2">
                {(appliedCoupon || isEarlyBird) && (
                  <span className="text-xl font-bold text-muted line-through">
                    ৳{appliedCoupon ? basePrice : MIC_REGULAR_PRICE}
                  </span>
                )}
                <span
                  className={`text-3xl font-bold ${
                    appliedCoupon || isEarlyBird
                      ? "text-green-600"
                      : "text-primary"
                  }`}
                >
                  ৳{finalAmount}
                </span>
              </div>
              {isEarlyBird && (
                <div className="mt-4">
                  <p className="text-xs font-semibold text-red-600 mb-2">
                    Early bird ends in
                  </p>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {countdown.map((c) => (
                      <div
                        key={c.label}
                        className="bg-white rounded-lg border border-primary py-2"
                      >
                        <div className="text-xl sm:text-2xl font-bold text-primary tabular-nums">
                          {String(c.value).padStart(2, "0")}
                        </div>
                        <div className="text-[10px] uppercase text-muted">
                          {c.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Coupon */}
            <div>
              <h3 className="font-semibold text-heading mb-2">
                Reference (Optional)
              </h3>
              <div className="flex sm:flex-row flex-col gap-2">
                <input
                  type="text"
                  placeholder="Use a Reference Code to get a discount"
                  value={formData.coupon}
                  onChange={(e) => {
                    handleChange("coupon", e.target.value.toUpperCase());
                    setAppliedCoupon(null);
                    setCouponError("");
                  }}
                  className={`flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 bg-background ${
                    couponError
                      ? "border-red-500 focus:ring-red-500"
                      : "border-border focus:ring-primary"
                  }`}
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={couponLoading || !formData.coupon.trim()}
                  className="px-4 py-2 bg-primary text-white rounded-lg font-medium text-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {couponLoading ? "Checking..." : "Apply"}
                </button>
              </div>
              {couponError && (
                <p className="text-xs text-red-500 mt-2 font-semibold">
                  ✗ {couponError}
                </p>
              )}
              {appliedCoupon && (
                <p className="text-xs text-green-600 mt-2 font-semibold">
                  ✓ Coupon applied! New price: ৳{finalAmount}
                </p>
              )}
            </div>

            {/* bKash numbers */}
            <div>
              <h3 className="font-semibold text-heading mb-1 flex items-center gap-2">
                Send Money via
                <img
                  src="https://ik.imagekit.io/byifopar1n/companies/bkash.png?updatedAt=1750625833727"
                  alt="bKash"
                  className="h-14 w-auto object-contain"
                />
              </h3>
              <p className="text-sm text-muted mb-3">
                Send <strong>৳{finalAmount}</strong> to either of these numbers,
                then enter the Transaction ID below.
              </p>
              <div className="border border-border rounded-lg p-3 space-y-2">
                {MIC_BKASH_NUMBERS.map((number, i) => (
                  <div key={number}>
                    {i > 0 && (
                      <p className="text-center text-sm text-muted mb-2">OR</p>
                    )}
                    <div className="flex items-center justify-center gap-3">
                      <p className="text-xl font-bold text-[#D12053] font-mono">
                        {number}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopy(number)}
                        aria-label={`Copy ${number}`}
                        className="p-2 rounded-md hover:bg-gray-100 transition cursor-pointer"
                      >
                        {copiedNumber === number ? (
                          <Check className="h-5 w-5 text-green-600" />
                        ) : (
                          <Copy className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <InputField
              label="bKash Transaction ID"
              placeholder="e.g., TXN123456789"
              value={formData.transactionId}
              onChange={(e) => handleChange("transactionId", e.target.value)}
              error={errors.transactionId}
              required
            />

            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(e) => {
                    setConfirmed(e.target.checked);
                    if (e.target.checked) setConfirmError("");
                  }}
                  className="accent-primary w-4 h-4 mt-0.5 shrink-0"
                />
                <span className="text-sm text-body">
                  I confirm that all the information given here is correct.
                </span>
              </label>
              {confirmError && (
                <p className="text-red-500 text-sm mt-1">{confirmError}</p>
              )}
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setSubmitError("");
                }}
                className="flex-1 border-2 border-primary text-primary font-semibold py-3 rounded-lg hover:bg-primary hover:text-white transition-colors cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 bg-primary text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? "Submitting..." : "Register"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
