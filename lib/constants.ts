export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export const AUTH_KEYS = {
  ACCESS_TOKEN: "stevve_access_token",
  REFRESH_TOKEN: "stevve_refresh_token",
  EXPIRES_AT: "stevve_expires_at",
  USER: "stevve_user",
} as const;

export const ROUTES = {
  LOGIN: "/login",
  SIGNUP: "/signup",
  DASHBOARD: "/phase1",
} as const;

export const TIMEOUT_DURATION = 15000; // 15 seconds