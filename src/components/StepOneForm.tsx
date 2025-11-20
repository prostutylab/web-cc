"use client";

import { InputField } from "./InputField";

interface StepOneFormProps {
  formData: {
    fullName: string;
    email: string;
    phone: string;
    institution: string;
    departmenet: string;
    reference: string;
  };
  errors: Record<string, string>;
  onChange: (field: string, value: string) => void;
  onNext: () => void;
  isLoading?: boolean;
}

export function StepOneForm({
  formData,
  errors,
  onChange,
  onNext,
  isLoading = false,
}: StepOneFormProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground">Your Information</h2>
      <p className="text-muted-foreground">Tell us about yourself</p>

      <InputField
        label="Full Name"
        type="text"
        placeholder="John Doe"
        value={formData.fullName}
        onChange={(e) => onChange("fullName", e.target.value)}
        error={errors.fullName}
        required
      />

      <InputField
        label="Email"
        type="email"
        placeholder="john@example.com"
        value={formData.email}
        onChange={(e) => onChange("email", e.target.value)}
        error={errors.email}
        required
      />

      <InputField
        label="Phone Number"
        type="tel"
        placeholder="+880 1234567890"
        value={formData.phone}
        onChange={(e) => onChange("phone", e.target.value)}
        error={errors.phone}
        required
      />

      <InputField
        label="Institution"
        type="text"
        placeholder="University Name"
        value={formData.institution}
        onChange={(e) => onChange("institution", e.target.value)}
        error={errors.institution}
        required
      />

      <InputField
        label="Department"
        type="text"
        placeholder="e.g., Computer Science & Engineering"
        value={formData.departmenet}
        onChange={(e) => onChange("departmenet", e.target.value)}
        error={errors.departmenet}
        required
      />

      <InputField
        label="How did you know about us? if none, write 'N/A'"
        type="text"
        placeholder="e.g., Campus Ambassador name, Social Media, Friend"
        value={formData.reference}
        onChange={(e) => onChange("reference", e.target.value)}
        error={errors.reference}
        required
      />

      <button
        onClick={onNext}
        disabled={isLoading}
        className="w-full bg-primary text-primary-foreground text-white cursor-pointer font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Processing..." : "Next"}
      </button>
    </div>
  );
}
