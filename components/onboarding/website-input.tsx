"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Globe, ArrowRight, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const websiteSchema = z.object({
  url: z
    .string()
    .min(1, { message: "Website URL is required." })
    .transform((val) => {
      if (!/^https?:\/\//i.test(val)) {
        return `https://${val}`;
      }
      return val;
    })
    .pipe(z.string().url({ message: "Please enter a valid website domain configuration." })),
});

type WebsiteInputData = z.infer<typeof websiteSchema>;

interface WebsiteInputProps {
  onSubmit: (url: string) => Promise<void>;
  isLoading: boolean;
}

export function WebsiteInput({ onSubmit, isLoading }: WebsiteInputProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WebsiteInputData>({
    resolver: zodResolver(websiteSchema),
    defaultValues: { url: "" },
  });

  const handleProcessSubmit = async (data: WebsiteInputData) => {
    await onSubmit(data.url);
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="text-center space-y-3">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 font-sans">
          Let's build your AI assistant.
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400 text-base sm:text-lg max-w-md mx-auto leading-relaxed">
          Enter your website. We'll automatically learn your business, build your chatbot, and have it ready in under 30 seconds.
        </p>
      </div>

      <form onSubmit={handleSubmit(handleProcessSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="onboarding-url" className="sr-only">
            Website URL
          </Label>
          <div className="relative rounded-2xl shadow-sm bg-white dark:bg-zinc-950 p-2 border border-neutral-200 dark:border-zinc-800 focus-within:ring-1 focus-within:ring-zinc-950 dark:focus-within:ring-zinc-300 transition-all flex items-center gap-2">
            <div className="pl-3 flex items-center pointer-events-none text-neutral-400 shrink-0">
              <Globe className="h-5 w-5 stroke-[1.5]" />
            </div>
            <Input
              id="onboarding-url"
              type="text"
              placeholder="https://company.com"
              disabled={isLoading}
              autoComplete="url"
              autoFocus
              className="border-0 shadow-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base py-6 pl-1 pr-2 w-full placeholder:text-neutral-400"
              {...register("url")}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="h-11 px-5 rounded-xl bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 font-medium text-sm flex items-center gap-2 shadow-sm hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shrink-0 active:scale-[0.98]"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin stroke-[2.5]" />
              ) : (
                <>
                  <span>Generate AI</span>
                  <ArrowRight className="h-4 w-4 stroke-[2]" />
                </>
              )}
            </button>
          </div>
          {errors.url && (
            <p className="text-xs text-red-500 font-medium tracking-normal pl-2 animate-fade-in">
              {errors.url.message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}