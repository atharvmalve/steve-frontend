"use client";

import * as React from "react";
import { toast } from "sonner";
import { WebsiteInput } from "@/components/onboarding/website-input";
import { OnboardingProgress } from "@/components/onboarding/onboarding-progress";
import { DiscoveryPanel } from "@/components/onboarding/discovery-panel";
import { ChatPreview } from "@/components/onboarding/chat-preview";
import { ByokCard } from "@/components/onboarding/byok-card";
import { CompletionCard } from "@/components/onboarding/completion-card";
import { onboardingApi } from "@/lib/api-onboarding";
import { DiscoveryData, ChatbotPreviewResponse } from "@/types/onboarding";
import { ApiError } from "@/lib/api";

type OnboardingState = "WEBSITE_INPUT" | "PROCESSING" | "MAGIC_MOMENT";

export default function OnboardingPage() {
  const [currentState, setCurrentState] = React.useState<OnboardingState>("WEBSITE_INPUT");
  const [isLoading, setIsLoading] = React.useState(false);
  
  // Job execution parameters
  const [jobId, setJobId] = React.useState<string | null>(null);
  const [chatbotId, setChatbotId] = React.useState<string | null>(null);
  
  // Polling data layers
  const [progress, setProgress] = React.useState(0);
  const [currentStep, setCurrentStep] = React.useState("");
  const [discoveries, setDiscoveries] = React.useState<DiscoveryData>({});
  
  // Production metadata instances
  const [previewData, setPreviewData] = React.useState<ChatbotPreviewResponse | null>(null);
  const [widgetPosition, setWidgetPosition] = React.useState<"right" | "left" | "inline">("right");
  
  // Cryptographic delegation state
  const [byokConfig, setByokConfig] = React.useState<{
    enabled: boolean;
    provider?: string;
    model?: string;
    apiKey?: string;
  }>({ enabled: false });

  const pollingIntervalRef = React.useRef<NodeJS.Timeout | null>(null);

  const cleanPolling = () => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  };

  React.useEffect(() => {
    return () => cleanPolling();
  }, []);

  const handleStartOnboarding = async (url: string) => {
    setIsLoading(true);
    try {
      const response = await onboardingApi.startOnboarding({ url });
      setJobId(response.job_id);
      setChatbotId(response.chatbot_id);
      setCurrentState("PROCESSING");
      
      // Start orchestration polling loops
      startPolling(response.job_id, response.chatbot_id);
    } catch (error: any) {
      if (error instanceof ApiError) {
        toast.error(error.message || "Unable to reach website target system.");
      } else {
        toast.error("Internal processing error initializing structural extraction sandbox.");
      }
      setIsLoading(false);
    }
  };

  const startPolling = (targetJobId: string, targetChatbotId: string) => {
    pollingIntervalRef.current = setInterval(async () => {
      try {
        const data = await onboardingApi.getStatus(targetJobId);
        
        setProgress(data.progress);
        setCurrentStep(data.current_step);
        if (data.discoveries) {
          setDiscoveries(data.discoveries);
        }

        if (data.status === "ready") {
          cleanPolling();
          await fetchChatbotPreviewMetadata(targetChatbotId);
        } else if (data.status === "failed") {
          cleanPolling();
          toast.error(data.error_message || "Embedding runtime framework generation failed.");
          setCurrentState("WEBSITE_INPUT");
          setIsLoading(false);
        }
      } catch {
        // Fall back gracefully across periodic dropouts over standard transport layers
      }
    }, 1500);
  };

  const fetchChatbotPreviewMetadata = async (targetChatbotId: string) => {
    try {
      const data = await onboardingApi.getPreview(targetChatbotId);
      setPreviewData(data);
      setCurrentState("MAGIC_MOMENT");
    } catch {
      toast.error("Error retrieving synchronized interface preview components.");
      setCurrentState("WEBSITE_INPUT");
    } finally {
      setIsLoading(false);
    }
  };

  const handleProviderSwitched = async (provider: string, model: string, apiKey: string) => {
    if (!chatbotId) return;
    try {
      setByokConfig({ enabled: true, provider, model, apiKey });
      await onboardingApi.updateWidgetConfig({
        chatbot_id: chatbotId,
        position: widgetPosition,
        provider,
        model,
        api_key: apiKey,
        enable_byok: true,
      });
      toast.success("Synchronized successfully", {
        description: "Chatbot instance is now rendering updates from your custom core provider endpoint.",
      });
      // Refresh the system state preview seamlessly without layout reloads
      await fetchChatbotPreviewMetadata(chatbotId);
    } catch {
      toast.error("Failed to commit routing changes down to the target node instance.");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50/40 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans selection:bg-neutral-200 dark:selection:bg-neutral-800 antialiased flex flex-col justify-between p-4 sm:p-8 md:p-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,87,34,0.03),transparent_45%)] pointer-events-none" />

      <main className="flex-1 flex items-center justify-center w-full max-w-7xl mx-auto py-12">
        {currentState === "WEBSITE_INPUT" && (
          <WebsiteInput onSubmit={handleStartOnboarding} isLoading={isLoading} />
        )}

        {currentState === "PROCESSING" && (
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <OnboardingProgress currentStep={currentStep} progress={progress} />
            </div>
            <div className="lg:col-span-5 h-full">
              <DiscoveryPanel discoveries={discoveries} />
            </div>
          </div>
        )}

        {currentState === "MAGIC_MOMENT" && previewData && chatbotId && (
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto animate-in fade-in duration-700 ease-out">
            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-2 text-center lg:text-left pl-1">
                <span className="text-xl sm:text-2xl">🎉</span>
                <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Your AI is ready.
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-md">
                  We've successfully crawled your structural footprint. The live preview model below is fully ready to analyze execution criteria.
                </p>
              </div>
              
              <ChatPreview previewData={previewData} widgetPosition={widgetPosition} />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <ByokCard chatbotId={chatbotId} onProviderSwitched={handleProviderSwitched} />
              
              <CompletionCard
                chatbotId={chatbotId}
                initialPosition={widgetPosition}
                provider={byokConfig.provider}
                model={byokConfig.model}
                apiKey={byokConfig.apiKey}
                enableByok={byokConfig.enabled}
              />
            </div>
          </div>
        )}
      </main>

      <footer className="w-full text-center text-[11px] text-neutral-400 select-none tracking-wide uppercase font-medium mt-8 border-t border-neutral-200/20 pt-4">
        Stevve Inc. • Deterministic Cognitive Platform Isolation
      </footer>
    </div>
  );
}