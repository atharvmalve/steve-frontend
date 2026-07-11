import { API_BASE_URL, TIMEOUT_DURATION } from "./constants";
import { storage } from "./storage";

export class ApiError extends Error {
  status: number;
  info: any;

  constructor(message: string, status: number, info: any = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.info = info;
  }
}

interface RequestOptions extends RequestInit {
  timeout?: number;
}

export async function apiFetch<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { timeout = TIMEOUT_DURATION, headers, ...customOptions } = options;

  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  const token = storage.getAccessToken();
  
  const defaultHeaders: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const config: RequestInit = {
    ...customOptions,
    headers: {
      ...defaultHeaders,
      ...headers,
    },
    signal: controller.signal,
  };

  const url = endpoint.startsWith("http") ? endpoint : `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, config);
    clearTimeout(id);

    let responseData: any = null;
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    if (!response.ok) {
      throw new ApiError(
        responseData?.detail || responseData?.message || "An error occurred while communicating with the server.",
        response.status,
        responseData
      );
    }

    return responseData as T;
  } catch (error: any) {
    clearTimeout(id);
    if (error.name === "AbortError") {
      throw new ApiError("Request timed out. Please try again later.", 408);
    }
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError("Unable to connect to Stevve. Please verify your connection.", 0, error);
  }
}