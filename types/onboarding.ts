export interface OnboardingStartRequest {
  url: string;
}

export interface OnboardingStartResponse {
  job_id: string;
  chatbot_id: string;
}

export interface DiscoveryData {
  company_name?: string;
  industry?: string;
  brand_color?: string;
  pages_crawled?: number;
  chunks_generated?: number;
  language?: string;
  suggested_questions?: string[];
}

export interface OnboardingStatusResponse {
  status: "processing" | "ready" | "failed";
  progress: number;
  current_step: string;
  discoveries: DiscoveryData;
  error_message?: string;
}

export interface ChatbotPreviewResponse {
  id: string;
  name: string;
  logo_url: string | null;
  avatar_url: string | null;
  brand_color: string;
  welcome_message: string;
  suggested_questions: string[];
  theme: "light" | "dark" | "system";
  greeting: string;
}

export interface ChatMessageRequest {
  chatbot_id: string;
  message: string;
}

export interface ChatMessageResponse {
  answer: string;
}

export interface ByokVerifyRequest {
  provider: string;
  model: string;
  api_key: string;
}

export interface ByokVerifyResponse {
  success: boolean;
  message?: string;
}

export interface UpdateWidgetConfigRequest {
  chatbot_id: string;
  position: "right" | "left" | "inline";
  provider?: string;
  model?: string;
  api_key?: string;
  enable_byok: boolean;
}