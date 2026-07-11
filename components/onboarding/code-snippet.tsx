"use client";

import * as React from "react";
import { Copy, Check, Terminal } from "lucide-react";
import { toast } from "sonner";

interface CodeSnippetProps {
  chatbotId: string;
}

export function CodeSnippet({ chatbotId }: CodeSnippetProps) {
  const [copied, setCopied] = React.useState(false);

  const scriptCode = React.useMemo(() => {
    return `<script\n  src="https://cdn.stevve.com/widget.js"\n  data-chatbot-id="${chatbotId || "00000000-0000-0000-0000-000000000000"}"\n  async\n></script>`;
  }, [chatbotId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scriptCode);
      setCopied(true);
      toast.success("Copied to clipboard", {
        description: "The script tag is ready to paste into your HTML configuration layout.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy code to clipboard framework.");
    }
  };

  return (
    <div className="w-full bg-zinc-950 text-zinc-200 rounded-2xl overflow-hidden border border-zinc-800/80 shadow-lg flex flex-col font-mono">
      <div className="px-4 py-3 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-zinc-400">
          <Terminal className="h-3.5 w-3.5 text-orange-500" />
          <span className="text-[11px] font-semibold tracking-wider uppercase">Asynchronous Client Snippet</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="p-1.5 hover:bg-zinc-800 rounded-md text-zinc-400 hover:text-white transition-colors flex items-center justify-center border border-zinc-800"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400 stroke-[2.5]" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
      <div className="p-4 overflow-x-auto text-[13px] leading-relaxed text-zinc-100 whitespace-pre font-mono selection:bg-neutral-800 selection:text-white">
        {scriptCode}
      </div>
    </div>
  );
}