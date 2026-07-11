import * as React from "react";
import { Command } from "lucide-react";

interface AuthHeaderProps {
  title: string;
  description: string;
}

export function AuthHeader({ title, description }: AuthHeaderProps) {
  return (
    <div className="flex flex-col space-y-2 text-center lg:text-left">
      <div className="flex lg:hidden items-center justify-center space-x-2.5 mb-4">
        <div className="h-8 w-8 rounded-lg bg-zinc-900 flex items-center justify-center text-white dark:bg-white dark:text-zinc-950">
          <Command className="h-4 w-4" />
        </div>
        <span className="font-semibold text-lg tracking-tight">Stevve</span>
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {title}
      </h2>
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        {description}
      </p>
    </div>
  );
}