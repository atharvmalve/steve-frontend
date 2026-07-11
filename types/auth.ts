export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  createdAt?: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_at?: number; // Epoch timestamp or seconds
  user: AuthUser;
}

export interface SignupResponse {
  id: string;
  email: string;
  message?: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number | null;
  user: AuthUser;
}

export interface ApiErrorDetail {
  loc?: (string | number)[];
  msg: string;
  type: string;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
}