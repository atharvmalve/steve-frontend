import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { AuthCard } from "@/components/auth/auth-card";
import { AuthHeader } from "@/components/auth/auth-header";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthFooter } from "@/components/auth/auth-footer";
import { ROUTES } from "@/lib/constants";

export const metadata = {
  title: "Sign In — Stevve",
  description: "Access your enterprise security configuration console.",
};

export default function LoginPage() {
  return (
    <AuthLayout>
      <AuthHeader
        title="Sign in to Stevve"
        description="Enter your production credentials to authenticate your session."
      />
      <AuthCard>
        <AuthForm type="login" />
      </AuthCard>
      <AuthFooter
        text="Don't have an account?"
        linkText="Sign up"
        linkHref={ROUTES.SIGNUP}
      />
    </AuthLayout>
  );
}