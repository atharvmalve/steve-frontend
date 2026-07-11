import * as React from "react";
import { AuthIllustration } from "./auth-illustration";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12 bg-background selection:bg-neutral-200 dark:selection:bg-neutral-800 antialiased font-sans">
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-4 bg-zinc-900 border-r border-zinc-800 p-10 flex-col justify-between relative overflow-hidden">
        <AuthIllustration />
      </div>
      <div className="col-span-1 lg:col-span-7 xl:col-span-8 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-12 relative bg-neutral-50/40 dark:bg-zinc-950/20">
        <div className="w-full max-w-md space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
}