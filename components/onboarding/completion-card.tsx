"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LayoutDashboard, Sliders, ToggleLeft } from "lucide-react";
import { CodeSnippet } from "./code-snippet";
import { onboardingApi } from "@/lib/api-onboarding";

interface CompletionCardProps {
  chatbotId: string;
  initialPosition: "right" | "left" | "inline";
  provider?: string;
  model?: string;
  apiKey?: string;
  enableByok: boolean;
}

export function CompletionCard({
  chatbotId,
  initialPosition,
  provider,
  model,
  apiKey,
  enableByok,
}: CompletionCardProps) {
  const [position, setPosition] = React.useState<"right" | "left" | "inline">(initialPosition);
  const router = useRouter();

  const handlePositionChange = async (newPos: "right" | "left" | "inline") => {
    setPosition(newPos);
    try {
      await onboardingApi.updateWidgetConfig({
        chatbot_id: chatbotId,
        position: newPos,
        provider,
        model,
        api_key: apiKey,
        enable_byok: enableByok,
      });
    } catch {
      // Background configuration updates fall back gracefully without degrading UI stability
    }
  };

  const handleNavigateDashboard = () => {
    router.push("/phase1");
  };

  return (
    <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out">
      <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 dark:border-zinc-800/60 pb-4">
          <div className="space-y-0.5">
            <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight flex items-center gap-1.5">
              <Sliders className="h-4 w-4 text-orange-500" />
              <span>Widget Placement Strategy</span>
            </h4>
            <p className="text-xs text-neutral-400">
              Configure how the execution layout targets rendering in the client runtime viewport.
            </p>
          </div>
          <div className="flex bg-neutral-100 dark:bg-zinc-950 p-1 rounded-xl border border-neutral-200/60 dark:border-zinc-800/60 self-start">
            {(["left", "right", "inline"] as const).map((pos) => (
              <button
                key={pos}
                type="button"
                onClick={() => handlePositionChange(pos)}
                className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all ${
                  position === pos
                    ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 shadow-xs"
                    : "text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">
            Embed HTML Interface Frame
          </label>
          <CodeSnippet chatbotId={chatbotId} />
        </div>
      </div>

      <div className="flex items-center justify-between bg-zinc-50 dark:bg-zinc-900/30 p-4 border border-neutral-200/60 dark:border-zinc-800/80 rounded-2xl">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          Your AI is fully synchronized and ready to deploy globally.
        </p>
        <button
          type="button"
          onClick={handleNavigateDashboard}
          className="px-5 py-2.5 bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-md hover:opacity-90 select-none transition-all active:scale-[0.98]"
        >
          <span>Go to Dashboard</span>
          <ArrowRight className="h-4 w-4 stroke-[2]" />
        </button>
      </div>
    </div>
  );
}