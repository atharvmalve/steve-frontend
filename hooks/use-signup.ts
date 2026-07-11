"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authProvider } from "@/lib/auth";
import { SignupInput } from "@/lib/validators";
import { ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/api";

export function useSignup() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const signup = async (data: SignupInput) => {
    setIsLoading(true);
    try {
      await authProvider.signup(data);
      toast.success("Account created successfully", {
        description: "Redirecting to sign in page...",
      });
      setTimeout(() => {
        router.push(ROUTES.LOGIN);
      }, 1500);
    } catch (error: any) {
      if (error instanceof ApiError) {
        if (error.status === 409 || error.message?.toLowerCase().includes("exists")) {
          toast.error("Email already exists.");
        } else if (error.status === 422) {
          toast.error("Please check your input parameters.");
        } else if (error.status === 0) {
          toast.error("Unable to connect to Stevve. Try again later.");
        } else {
          toast.error("Something went wrong. Please try again.");
        }
      } else {
        toast.error("An unexpected network error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { signup, isLoading };
}