export interface AuthResponse {
  status: number;
  data: string;
}

export interface ForgotPassResponse {
  status: number;
}

export interface ResetPassResponse {
  status: number;
  details?: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshTokenExpiresAt: string;
}
