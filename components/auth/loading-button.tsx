"use client";

import * as React from "react";
import { Button } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading: boolean;
  loadingText: string;
  children: React.ReactNode;
}

export function LoadingButton({ isLoading, loadingText, children, ...props }: LoadingButtonProps) {
  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`w-full relative flex items-center justify-center px-4 py-2.5 text-sm font-medium rounded-lg text-white dark:text-zinc-950 bg-zinc-900 dark:bg-zinc-50 hover:bg-zinc-800 dark:hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 active:scale-[0.99] select-none h-10 ${
        props.className || ""
      }`}
    >
      {isLoading ? (
        <div className="flex items-center space-x-2">
          <Loader2 className="h-4 w-4 animate-spin stroke-[2.5]" />
          <span>{loadingText}</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
}