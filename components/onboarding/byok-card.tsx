"use client";

import * as React from "react";
import { Key, Check, AlertCircle, Loader2 } from "lucide-react";
import { onboardingApi } from "@/lib/api-onboarding";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ByokCardProps {
  chatbotId: string;
  onProviderSwitched: (provider: string, model: string, apiKey: string) => void;
}

const PROVIDER_CONFIG: Record<string, string[]> = {
  openai: ["gpt-4o", "gpt-4-turbo", "o1-mini"],
  anthropic: ["claude-3-5-sonnet", "claude-3-opus"],
  gemini: ["gemini-1.5-pro", "gemini-1.5-flash"],
  groq: ["llama3-70b-8192", "mixtral-8x7b-32768"],
  openrouter: ["meta-llama/llama-3-70b-instruct"],
};

export function ByokCard({ chatbotId, onProviderSwitched }: ByokCardProps) {
  const [isEnabled, setIsEnabled] = React.useState(false);
  const [provider, setProvider] = React.useState("openai");
  const [model, setModel] = React.useState("gpt-4o");
  const [apiKey, setApiKey] = React.useState("");
  
  const [isVerifying, setIsVerifying] = React.useState(false);
  const [verifyStatus, setVerifyStatus] = React.useState<"idle" | "success" | "error">("idle");
  const [showKey, setShowKey] = React.useState(false);

  React.useEffect(() => {
    const models = PROVIDER_CONFIG[provider];
    if (models && models.length > 0) {
      setModel(models[0]);
    }
  }, [provider]);

  const handleVerify = async () => {
    if (!apiKey.trim()) return;
    setIsVerifying(true);
    setVerifyStatus("idle");
    try {
      const response = await onboardingApi.verifyApiKey({ provider, model, api_key: apiKey });
      if (response.success) {
        setVerifyStatus("success");
      } else {
        setVerifyStatus("error");
      }
    } catch {
      setVerifyStatus("error");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSwitchProvider = () => {
    if (verifyStatus !== "success") return;
    onProviderSwitched(provider, model, apiKey);
  };

  return (
    <div className="w-full bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden transition-all duration-300">
      <div className="p-5 sm:p-6 flex items-start justify-between gap-4 border-b border-neutral-100 dark:border-zinc-800/60">
        <div className="space-y-1">
          <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">
            Want to use your own API key?
          </h4>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-md">
            Use your own OpenAI, Anthropic, Gemini, Groq or OpenRouter credentials. No platform computation ceilings applied.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsEnabled(!isEnabled)}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            isEnabled ? "bg-zinc-900 dark:bg-zinc-50" : "bg-neutral-200 dark:bg-zinc-800"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white dark:bg-zinc-950 shadow ring-0 transition duration-200 ease-in-out ${
              isEnabled ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {isEnabled && (
        <div className="p-5 sm:p-6 bg-neutral-50/40 dark:bg-zinc-950/20 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Core Provider</Label>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="w-full rounded-lg border border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-1 focus:ring-zinc-950 dark:focus:ring-zinc-300 transition-all h-9"
              >
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic</option>
                <option value="gemini">Google Gemini</option>
                <option value="groq">Groq Engine</option>
                <option value="openrouter">OpenRouter</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Target Model</Label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full rounded-lg border border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-1 focus:ring-zinc-950 dark:focus:ring-zinc-300 transition-all h-9"
              >
                {PROVIDER_CONFIG[provider]?.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Platform API Secret Key</Label>
            <div className="relative rounded-lg shadow-sm">
              <Input
                type={showKey ? "text" : "password"}
                placeholder={`sk-... or execution token context`}
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setVerifyStatus("idle");
                }}
                className="pr-20 h-9 bg-white dark:bg-zinc-950 text-sm border-neutral-200 dark:border-zinc-800 focus-visible:ring-1 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 rounded-lg"
              />
              <button
                type="button"
                onClick={handleVerify}
                disabled={isVerifying || !apiKey.trim()}
                className="absolute inset-y-1 right-1 px-3 bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950 rounded-md font-medium text-xs flex items-center justify-center hover:opacity-90 disabled:opacity-40 select-none transition-all"
              >
                {isVerifying ? <Loader2 className="h-3 w-3 animate-spin" /> : "Verify"}
              </button>
            </div>
          </div>

          {verifyStatus === "success" && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs flex items-center gap-2 animate-in fade-in duration-200">
              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              <span className="font-medium">Connected successfully. Context capability verified.</span>
            </div>
          )}

          {verifyStatus === "error" && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs flex items-center gap-2 animate-in fade-in duration-200">
              <AlertCircle className="h-3.5 w-3.5 stroke-[2.5]" />
              <span className="font-medium">Verification rejected. Please check cryptographic string pattern.</span>
            </div>
          )}

          {verifyStatus === "success" && (
            <button
              type="button"
              onClick={handleSwitchProvider}
              className="w-full py-2 bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-lg font-medium text-xs shadow-sm hover:opacity-95 transition-all active:scale-[0.99]"
            >
              Switch AI Provider Integration
            </button>
          )}
        </div>
      )}
    </div>
  );
}