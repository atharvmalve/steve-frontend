import { apiFetch } from "./api";
import {
  OnboardingStartRequest,
  OnboardingStartResponse,
  OnboardingStatusResponse,
  ChatbotPreviewResponse,
  ChatMessageRequest,
  ChatMessageResponse,
  ByokVerifyRequest,
  ByokVerifyResponse,
  UpdateWidgetConfigRequest,
} from "@/types/onboarding";

export const onboardingApi = {
  async startOnboarding(payload: OnboardingStartRequest): Promise<OnboardingStartResponse> {
    return apiFetch<OnboardingStartResponse>("/onboarding/start", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async getStatus(jobId: string): Promise<OnboardingStatusResponse> {
    return apiFetch<OnboardingStatusResponse>(`/onboarding/status/${jobId}`, {
      method: "GET",
    });
  },

  async getPreview(chatbotId: string): Promise<ChatbotPreviewResponse> {
    return apiFetch<ChatbotPreviewResponse>(`/chatbot/preview/${chatbotId}`, {
      method: "GET",
    });
  },

  async sendPreviewMessage(payload: ChatMessageRequest): Promise<ChatMessageResponse> {
    return apiFetch<ChatMessageResponse>(`/chatbot/preview/${payload.chatbot_id}/chat`, {
      method: "POST",
      body: JSON.stringify({ message: payload.message }),
    });
  },

  async verifyApiKey(payload: ByokVerifyRequest): Promise<ByokVerifyResponse> {
    return apiFetch<ByokVerifyResponse>("/auth/byok/verify", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async updateWidgetConfig(payload: UpdateWidgetConfigRequest): Promise<void> {
    return apiFetch<void>(`/chatbot/${payload.chatbot_id}/config`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
};