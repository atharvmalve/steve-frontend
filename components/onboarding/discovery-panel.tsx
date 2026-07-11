"use client";

import * as React from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { DiscoveryData } from "@/types/onboarding";

interface DiscoveryPanelProps {
  discoveries: DiscoveryData;
}

export function DiscoveryPanel({ discoveries }: DiscoveryPanelProps) {
  const items = React.useMemo(() => {
    return [
      { key: "company_name", label: "Company", value: discoveries.company_name },
      { key: "industry", label: "Industry", value: discoveries.industry },
      {
        key: "brand_color",
        label: "Brand Color",
        value: discoveries.brand_color,
        isColor: true,
      },
      { key: "pages_crawled", label: "Pages Crawled", value: discoveries.pages_crawled },
      { key: "chunks_generated", label: "Knowledge Base", value: discoveries.chunks_generated ? `${discoveries.chunks_generated} chunks` : undefined },
      { key: "language", label: "Language", value: discoveries.language },
    ];
  }, [discoveries]);

  const hasDiscoveries = items.some((item) => item.value !== undefined);

  return (
    <div className="w-full h-full bg-white dark:bg-zinc-900/40 border border-neutral-200/80 dark:border-zinc-800/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[400px] transition-all duration-500">
      <div className="space-y-4">
        <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 border-b border-neutral-100 dark:border-zinc-800/60 pb-3">
          <Sparkles className="h-3.5 w-3.5 text-orange-500" />
          <span>Live Discovery Matrix</span>
        </div>

        {!hasDiscoveries ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-2">
            <div className="h-1.5 w-24 bg-neutral-100 dark:bg-zinc-800 rounded-full overflow-hidden relative">
              <div className="absolute top-0 left-0 h-full w-1/2 bg-zinc-400 rounded-full animate-[loading_1s_infinite_ease-in-out]" />
            </div>
            <span className="text-xs text-neutral-400 font-normal">Listening for data streams...</span>
          </div>
        ) : (
          <div className="space-y-3.5">
            {items.map(
              (item) =>
                item.value !== undefined && (
                  <div
                    key={item.key}
                    className="flex items-center justify-between p-3 rounded-xl bg-neutral-50/60 dark:bg-zinc-950/40 border border-neutral-100 dark:border-zinc-900 animate-in fade-in slide-in-from-right-3 duration-500"
                  >
                    <div className="flex items-center space-x-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {item.isColor && (
                        <div
                          className="h-3 w-3 rounded-full border border-black/10 dark:border-white/10 shrink-0"
                          style={{ backgroundColor: String(item.value) }}
                        />
                      )}
                      <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">
                        {item.value}
                      </span>
                    </div>
                  </div>
                )
            )}
          </div>
        )}
      </div>

      {discoveries.suggested_questions && discoveries.suggested_questions.length > 0 && (
        <div className="border-t border-neutral-100 dark:border-zinc-800/60 pt-4 mt-4 animate-in fade-in duration-700">
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 block mb-2">
            Suggested Query Models
          </span>
          <div className="space-y-1.5">
            {discoveries.suggested_questions.slice(0, 2).map((q, i) => (
              <p key={i} className="text-xs text-neutral-500 dark:text-neutral-400 truncate italic">
                "{q}"
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}