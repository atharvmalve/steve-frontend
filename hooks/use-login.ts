"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authProvider } from "@/lib/auth";
import { LoginInput } from "@/lib/validators";
import { ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/api";

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const login = async (data: LoginInput) => {
    setIsLoading(true);
    try {
      await authProvider.login(data);
      toast.success("Login successful", {
        description: "Welcome back to Stevve.",
      });
      router.push(ROUTES.DASHBOARD);
      router.refresh();
    } catch (error: any) {
      if (error instanceof ApiError) {
        if (error.status === 401) {
          toast.error("Incorrect email or password.");
        } else if (error.status === 422) {
          toast.error("Please check your information.");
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

  return { login, isLoading };
}