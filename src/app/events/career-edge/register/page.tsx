"use client";

import { useState } from "react";
import { StepOneForm } from "@/components/StepOneForm";
import { StepTwoForm } from "@/components/StepTwoForm";
import { useRouter } from "next/navigation";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  institution: string;
  departmenet: string;
  reference: string;
  segment: string;
  paymentMethod: string;
  transactionId?: string;
  paymentNumber?: string;
  amount: number;
  coupon?: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    institution: "",
    departmenet: "",
    amount: 399,
    reference: "",
    segment: "",
    paymentMethod: "",
    coupon: "",
  });
  const registrationClosed = false;
  const router = useRouter();
  const [errors, setErrors] = useState<FormErrors>({});

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (field === "paymentMethod" && value !== "Bkash") {
      setFormData((prev) => ({
        ...prev,
        amount: 399,
      }));
    }

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const validateStep1 = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.institution.trim())
      newErrors.institution = "Institution is required";
    if (!formData.departmenet.trim())
      newErrors.departmenet = "Department is required";
    if (!formData.reference.trim())
      newErrors.reference = "Reference is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.segment) newErrors.segment = "Please select a segment";
    if (!formData.paymentMethod)
      newErrors.paymentMethod = "Please select a payment method";

    if (formData.paymentMethod === "Bkash" && !formData.transactionId?.trim()) {
      newErrors.transactionId = "Transaction ID is required for Bkash payment";
    }
    if (formData.paymentMethod === "Bkash" && !formData.paymentNumber?.trim()) {
      newErrors.paymentNumber = "Payment number is required for Bkash payment";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(1);
    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;

    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      // Save success flag
      localStorage.setItem("registrationSuccess", "true");

      // Redirect
      router.replace("/success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "An error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="w-full mb-10">
          <div className="relative w-full sm:w-[80%] mx-auto aspect-video rounded-xl overflow-hidden">
            <img
              src="/edge-banner.jpeg"
              alt="Career Edge Banner"
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* Registration Closed */}
        {registrationClosed ? (
          <div className="bg-red-50 border border-red-300 text-red-800 text-center p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-2">Registration Closed</h2>
            <p className="text-md">
              We are no longer accepting registrations for this event.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="mb-12 text-center">
              <h1 className="text-2xl sm:text-4xl font-bold text-foreground mb-2">
                Career Edge Registration
              </h1>
              <p className="text-muted-foreground">
                Get ready to go beyond the EDGE
              </p>
            </div>

            {/* Progress Indicator */}
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center flex-1">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold text-white transition-all ${
                    currentStep >= 1 ? "bg-primary" : "bg-border"
                  }`}
                >
                  1
                </div>
                <div
                  className={`flex-1 h-1 mx-2 transition-all ${
                    currentStep >= 2 ? "bg-primary" : ""
                  }`}
                />
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold  transition-all ${
                    currentStep >= 2
                      ? "bg-primary text-white"
                      : "border border-black"
                  }`}
                >
                  2
                </div>
              </div>
            </div>

            {/* Step Labels */}
            <div className="flex justify-between mb-12 text-sm text-muted-foreground">
              <span
                className={
                  currentStep === 1 ? "text-primary font-semibold" : ""
                }
              >
                Your Information
              </span>
              <span
                className={
                  currentStep === 2 ? "text-primary font-semibold" : ""
                }
              >
                Segment & Payment
              </span>
            </div>

            {/* Messages */}
            {successMessage && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-medium">{successMessage}</p>
              </div>
            )}

            {errorMessage && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800 font-medium">{errorMessage}</p>
              </div>
            )}

            {/* Form Content */}
            <div className="bg-card rounded-lg shadow-lg p-3 sm:p-6 lg:p-8">
              {currentStep === 1 ? (
                <StepOneForm
                  formData={formData}
                  errors={errors}
                  onChange={handleFormChange}
                  onNext={handleNextStep}
                  isLoading={isLoading}
                />
              ) : (
                <StepTwoForm
                  formData={formData}
                  errors={errors}
                  onChange={handleFormChange}
                  onBack={handlePrevStep}
                  onSubmit={handleSubmit}
                  isLoading={isLoading}
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
