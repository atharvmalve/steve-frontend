import { AUTH_KEYS } from "./constants";
import { AuthUser } from "@/types/auth";

export const storage = {
  getAccessToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(AUTH_KEYS.ACCESS_TOKEN);
  },

  setAccessToken: (token: string): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(AUTH_KEYS.ACCESS_TOKEN, token);
  },

  getRefreshToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(AUTH_KEYS.REFRESH_TOKEN);
  },

  setRefreshToken: (token: string): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(AUTH_KEYS.REFRESH_TOKEN, token);
  },

  getExpiresAt: (): number | null => {
    if (typeof window === "undefined") return null;
    const value = localStorage.getItem(AUTH_KEYS.EXPIRES_AT);
    return value ? parseInt(value, 10) : null;
  },

  setExpiresAt: (timestamp: number): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(AUTH_KEYS.EXPIRES_AT, timestamp.toString());
  },

  getUser: (): AuthUser | null => {
    if (typeof window === "undefined") return null;
    const value = localStorage.getItem(AUTH_KEYS.USER);
    if (!value) return null;
    try {
      return JSON.parse(value) as AuthUser;
    } catch {
      return null;
    }
  },

  setUser: (user: AuthUser): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(AUTH_KEYS.USER, JSON.stringify(user));
  },

  clearAuth: (): void => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(AUTH_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(AUTH_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(AUTH_KEYS.EXPIRES_AT);
    localStorage.removeItem(AUTH_KEYS.USER);
  },
};