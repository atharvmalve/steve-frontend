import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { AuthCard } from "@/components/auth/auth-card";
import { AuthHeader } from "@/components/auth/auth-header";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthFooter } from "@/components/auth/auth-footer";
import { ROUTES } from "@/lib/constants";

export const metadata = {
  title: "Create Account — Stevve",
  description: "Provision a premium execution instance on the Stevve platform.",
};

export default function SignupPage() {
  return (
    <AuthLayout>
      <AuthHeader
        title="Create an account"
        description="Initialize your localized execution sandbox env."
      />
      <AuthCard>
        <AuthForm type="signup" />
      </AuthCard>
      <AuthFooter
        text="Already have an account?"
        linkText="Sign in"
        linkHref={ROUTES.LOGIN}
      />
    </AuthLayout>
  );
}