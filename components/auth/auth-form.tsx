"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "./password-input";
import { LoadingButton } from "./loading-button";
import { loginSchema, signupSchema, LoginInput, SignupInput } from "@/lib/validators";
import { useLogin } from "@/hooks/use-login";
import { useSignup } from "@/hooks/use-signup";

interface AuthFormProps {
  type: "login" | "signup";
}

export function AuthForm({ type }: AuthFormProps) {
  const isLogin = type === "login";
  const { login, isLoading: isLoggingIn } = useLogin();
  const { signup, isLoading: isSigningUp } = useSignup();
  const isLoading = isLogin ? isLoggingIn : isSigningUp;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(isLogin ? loginSchema : signupSchema),
    defaultValues: {
      email: "",
      password: "",
      ...(isLogin ? {} : { confirmPassword: "" }),
    },
  });

  const onSubmit = async (data: any) => {
    if (isLogin) {
      await login(data as LoginInput);
    } else {
      await signup(data as SignupInput);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="auth-email" className="text-zinc-700 dark:text-zinc-300 font-medium text-xs tracking-wide uppercase">
          Email address
        </Label>
        <div className="relative rounded-lg shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
            <Mail className="h-4 w-4 stroke-[1.75]" />
          </div>
          <Input
            id="auth-email"
            type="email"
            placeholder="name@company.com"
            autoComplete="email"
            disabled={isLoading}
            className={`pl-9 py-5 bg-white dark:bg-zinc-950 border transition-all text-sm rounded-lg focus-visible:ring-1 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 ${
              errors.email 
                ? "border-red-500 focus-visible:ring-red-500" 
                : "border-neutral-200 dark:border-zinc-800"
            }`}
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p className="text-xs text-red-500 font-medium tracking-normal mt-1">
            {errors.email.message as string}
          </p>
        )}
      </div>

      <PasswordInput
        id={isLogin ? "login-password" : "signup-password"}
        label="Password"
        autoComplete={isLogin ? "current-password" : "new-password"}
        disabled={isLoading}
        error={errors.password?.message as string}
        showStrength={!isLogin}
        {...register("password")}
      />

      {!isLogin && (
        <PasswordInput
          id="confirm-password"
          label="Confirm Password"
          autoComplete="new-password"
          disabled={isLoading}
          error={errors.confirmPassword?.message as string}
          showStrength={false}
          {...register("confirmPassword")}
        />
      )}

      <div className="pt-2">
        <LoadingButton
          type="submit"
          isLoading={isLoading}
          loadingText={isLogin ? "Logging in..." : "Creating Account..."}
        >
          {isLogin ? "Sign In to Stevve" : "Create Production Account"}
        </LoadingButton>
      </div>
    </form>
  );
}