"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SuccessPage() {
  const router = useRouter();
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const flag = localStorage.getItem("registrationSuccess");

    if (flag === "true") {
      setIsValid(true);
    } else {
      router.replace("/"); // redirect if accessed directly
    }

    // 🧹 When user leaves this page, remove access
    const handleUnload = () => {
      localStorage.removeItem("registrationSuccess");
    };

    window.addEventListener("beforeunload", handleUnload);
    return () => window.removeEventListener("beforeunload", handleUnload);
  }, [router]);

  if (!isValid) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-3xl font-semibold text-primary mb-4">
        🎉 Registration Successful!
      </h1>
      <p className="text-lg text-gray-700 max-w-md">
        Thank you for registering. We will send you a confirmation message
        shortly.
      </p>

      <button
        onClick={() => router.push("/")}
        className="mt-6 px-5 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 cursor-pointer transition"
      >
        Go Home
      </button>
    </div>
  );
}
