"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";

interface OnboardingProgressProps {
  currentStep: string;
  progress: number;
}

export function OnboardingProgress({ currentStep, progress }: OnboardingProgressProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 text-center w-full max-w-md mx-auto">
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 bg-orange-500/10 dark:orange-400/5 blur-xl rounded-full w-24 h-24 animate-pulse mx-auto" />
        <div className="relative z-10 h-16 w-16 rounded-2xl bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 flex items-center justify-center shadow-lg">
          <Loader2 className="h-7 w-7 animate-spin stroke-[2.25]" />
        </div>
      </div>

      <div className="space-y-2 w-full">
        <h3 className="text-xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 transition-all duration-300">
          Building your AI...
        </h3>
        <p className="text-sm font-mono text-orange-600 dark:text-orange-400 font-medium tracking-wide h-5">
          {currentStep || "Initializing pipeline configuration..."}
        </p>
      </div>

      <div className="w-full space-y-2">
        <div className="h-1.5 w-full bg-neutral-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-zinc-950 dark:bg-zinc-50 transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-xs text-neutral-400 font-medium">
          <span>Usually completes in under 30 seconds.</span>
          <span className="font-mono">{progress}%</span>
        </div>
      </div>
    </div>
  );
}