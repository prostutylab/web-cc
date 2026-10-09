"use client";

import { useId, type InputHTMLAttributes } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
}

// Text input with a label tied to it (htmlFor / id). An error is announced to
// screen readers and linked to the input.
export function InputField({
  label,
  error,
  required = false,
  id: idProp,
  ...props
}: InputFieldProps) {
  const generated = useId();
  const id = idProp ?? generated;
  const errorId = `${id}-error`;
  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-foreground mb-2">
        {label}{" "}
        {required && (
          <>
            <span className="text-error" aria-hidden="true">
              *
            </span>
            <span className="sr-only">(required)</span>
          </>
        )}
      </label>
      <input
        {...props}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder-muted-foreground transition-all"
      />
      {error && (
        <p id={errorId} role="alert" className="text-error text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
