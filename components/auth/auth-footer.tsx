import * as React from "react";
import Link from "next/navigation";

interface AuthFooterProps {
  text: string;
  linkText: string;
  linkHref: string;
}

export function AuthFooter({ text, linkText, linkHref }: AuthFooterProps) {
  return (
    <div className="text-center text-sm text-neutral-500 dark:text-neutral-400 mt-4">
      {text}{" "}
      <a
        href={linkHref}
        className="font-medium text-zinc-950 dark:text-zinc-50 underline underline-offset-4 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 rounded-sm"
      >
        {linkText}
      </a>
    </div>
  );
}