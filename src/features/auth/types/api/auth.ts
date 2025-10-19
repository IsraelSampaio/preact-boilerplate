/**
 * Tipos de API para autenticação
 */

import type { User } from "../domain/user";

// Tipos de credenciais de login
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// Tipos de resposta de login
export interface LoginResponse {
  user: User;
  session: AuthSession;
  refreshToken: string;
  expiresIn: number;
}

// Tipos de sessão de autenticação
export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  user: User;
  expiresAt: string;
  expiresIn: number;
  tokenType: "Bearer";
  scope?: string[];
}

// Tipos de resultado de login
export interface LoginResult {
  success: boolean;
  session?: AuthSession;
  error?: string;
  code?: AuthErrorCode;
}

// Tipos de erro de autenticação
export type AuthErrorCode =
  | "INVALID_CREDENTIALS"
  | "ACCOUNT_LOCKED"
  | "ACCOUNT_SUSPENDED"
  | "EMAIL_NOT_VERIFIED"
  | "TOO_MANY_ATTEMPTS"
  | "NETWORK_ERROR"
  | "SERVER_ERROR"
  | "UNKNOWN_ERROR";

export interface AuthError {
  code: AuthErrorCode;
  message: string;
  details?: Record<string, unknown>;
  timestamp: string;
}

// Tipos de registro de usuário
export interface RegisterRequest {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
  newsletter?: boolean;
}

export interface RegisterResponse {
  user: User;
  session: AuthSession;
  verificationEmailSent: boolean;
}

export interface RegisterResult {
  success: boolean;
  user?: User;
  session?: AuthSession;
  error?: string;
  code?: AuthErrorCode;
  verificationEmailSent?: boolean;
}

// Tipos de refresh token
export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: "Bearer";
}

export interface RefreshTokenResult {
  success: boolean;
  accessToken?: string;
  refreshToken?: string;
  error?: string;
  code?: AuthErrorCode;
}

// Tipos de logout
export interface LogoutRequest {
  refreshToken?: string;
  allDevices?: boolean;
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}

export interface LogoutResult {
  success: boolean;
  message?: string;
  error?: string;
}

// Tipos de verificação de email
export interface VerifyEmailRequest {
  token: string;
  email: string;
}

export interface VerifyEmailResponse {
  success: boolean;
  user: User;
  message: string;
}

export interface VerifyEmailResult {
  success: boolean;
  user?: User;
  message?: string;
  error?: string;
}

// Tipos de reenvio de verificação
export interface ResendVerificationRequest {
  email: string;
}

export interface ResendVerificationResponse {
  success: boolean;
  message: string;
}

export interface ResendVerificationResult {
  success: boolean;
  message?: string;
  error?: string;
}

// Tipos de recuperação de senha
export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  resetEmailSent: boolean;
}

export interface ForgotPasswordResult {
  success: boolean;
  message?: string;
  error?: string;
  resetEmailSent?: boolean;
}

// Tipos de reset de senha
export interface ResetPasswordRequest {
  token: string;
  email: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ResetPasswordResponse {
  success: boolean;
  user: User;
  message: string;
}

export interface ResetPasswordResult {
  success: boolean;
  user?: User;
  message?: string;
  error?: string;
}

// Tipos de mudança de senha
export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  message: string;
}

export interface ChangePasswordResult {
  success: boolean;
  message?: string;
  error?: string;
}

// Tipos de perfil
export interface GetProfileResponse {
  user: User;
}

export interface UpdateProfileRequest {
  name?: string;
  avatar?: string;
  preferences?: Partial<User["preferences"]>;
  profile?: Partial<User["profile"]>;
}

export interface UpdateProfileResponse {
  user: User;
  message: string;
}

export interface UpdateProfileResult {
  success: boolean;
  user?: User;
  message?: string;
  error?: string;
}

// Tipos de sessões
export interface GetSessionsResponse {
  sessions: import("../domain/user").UserSession[];
  currentSession: import("../domain/user").UserSession;
}

export interface RevokeSessionRequest {
  sessionId: string;
}

export interface RevokeSessionResponse {
  success: boolean;
  message: string;
}

export interface RevokeSessionResult {
  success: boolean;
  message?: string;
  error?: string;
}

// Tipos de validação de token
export interface ValidateTokenRequest {
  token: string;
}

export interface ValidateTokenResponse {
  valid: boolean;
  user?: User;
  session?: AuthSession;
  expiresAt?: string;
}

export interface ValidateTokenResult {
  valid: boolean;
  user?: User;
  session?: AuthSession;
  error?: string;
}

// Tipos de atividade
export interface GetActivityResponse {
  activities: import("../domain/user").UserActivity[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// Tipos de notificações
export interface GetNotificationsResponse {
  notifications: import("../domain/user").UserNotification[];
  unreadCount: number;
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface MarkNotificationReadRequest {
  notificationId: string;
}

export interface MarkNotificationReadResponse {
  success: boolean;
  message: string;
}

export interface MarkNotificationReadResult {
  success: boolean;
  message?: string;
  error?: string;
}

// Tipos de configuração de autenticação
export interface AuthConfig {
  apiUrl: string;
  endpoints: {
    login: string;
    register: string;
    logout: string;
    refresh: string;
    profile: string;
    verifyEmail: string;
    resendVerification: string;
    forgotPassword: string;
    resetPassword: string;
    changePassword: string;
    sessions: string;
    activity: string;
    notifications: string;
  };
  tokenStorage: {
    accessToken: string;
    refreshToken: string;
  };
  refreshThreshold: number; // segundos antes do vencimento para renovar
  maxRetries: number;
  timeout: number;
}
