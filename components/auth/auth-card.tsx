import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";

interface AuthCardProps {
  children: React.ReactNode;
}

export function AuthCard({ children }: AuthCardProps) {
  return (
    <Card className="border border-neutral-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md shadow-xl shadow-neutral-100/40 dark:shadow-none rounded-2xl overflow-hidden transition-all duration-300">
      <CardContent className="p-6 sm:p-8">
        {children}
      </CardContent>
    </Card>
  );
}