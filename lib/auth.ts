import { apiFetch } from "./api";
import { storage } from "./storage";
import { LoginInput, SignupInput } from "./validators";
import { LoginResponse, SignupResponse, AuthUser } from "@/types/auth";

export const authProvider = {
  async signup(input: SignupInput): Promise<SignupResponse> {
    return apiFetch<SignupResponse>("/auth/signup", {
      method: "POST",
      body: JSON.stringify({
        email: input.email,
        password: input.password,
      }),
    });
  },

  async login(input: LoginInput): Promise<LoginResponse> {
    const response = await apiFetch<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
    });

    if (response.access_token) {
      storage.setAccessToken(response.access_token);
      storage.setRefreshToken(response.refresh_token);
      
      const expiresAt = response.expires_at 
        ? response.expires_at 
        : Date.now() + 60 * 60 * 1000; // default 1 hour fallback
      
      storage.setExpiresAt(expiresAt);
      storage.setUser(response.user);
    }

    return response;
  },

  logout(): void {
    storage.clearAuth();
  },

  getAccessToken(): string | null {
    return storage.getAccessToken();
  },

  getRefreshToken(): string | null {
    return storage.getRefreshToken();
  },

  getUser(): AuthUser | null {
    return storage.getUser();
  },

  isAuthenticated(): boolean {
    const token = storage.getAccessToken();
    const expiresAt = storage.getExpiresAt();
    if (!token) return false;
    if (expiresAt && Date.now() > expiresAt) {
      return false;
    }
    return true;
  },

  clearSession(): void {
    storage.clearAuth();
  },

  async refreshSession(): Promise<string | null> {
    const refreshToken = storage.getRefreshToken();
    if (!refreshToken) {
      storage.clearAuth();
      return null;
    }

    try {
      const response = await apiFetch<LoginResponse>("/auth/refresh", {
        method: "POST",
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (response.access_token) {
        storage.setAccessToken(response.access_token);
        if (response.refresh_token) storage.setRefreshToken(response.refresh_token);
        if (response.expires_at) storage.setExpiresAt(response.expires_at);
        return response.access_token;
      }
      return null;
    } catch {
      storage.clearAuth();
      return null;
    }
  },
};