/**
 * Tipos de domínio para sessão de autenticação
 */

import type { User } from "./user";

// Re-export User for external use
export type { User } from "./user";

// ============================================================================
// Session Types
// ============================================================================

/**
 * Token de acesso
 */
export type AccessToken = string;

/**
 * Token de refresh
 */
export type RefreshToken = string;

/**
 * Interface da sessão
 */
export interface AuthSession {
  accessToken: AccessToken;
  refreshToken: RefreshToken;
  user: User;
  expiresAt: string;
  expiresIn: number; // em segundos
  tokenType: "Bearer";
  scope?: string[];
}

/**
 * Dados de login
 */
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * Dados de registro
 */
export interface RegisterData {
  email: string;
  password: string;
  name: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

/**
 * Dados para reset de senha
 */
export interface ResetPasswordData {
  email: string;
}

/**
 * Dados para nova senha
 */
export interface NewPasswordData {
  token: string;
  password: string;
  confirmPassword: string;
}

/**
 * Dados para verificação de email
 */
export interface VerifyEmailData {
  token: string;
}

// ============================================================================
// Session Utility Types
// ============================================================================

/**
 * Resultado de login
 */
export interface LoginResult {
  success: boolean;
  session?: AuthSession;
  error?: string;
  requiresVerification?: boolean;
}

/**
 * Resultado de registro
 */
export interface RegisterResult {
  success: boolean;
  user?: User;
  error?: string;
  requiresVerification?: boolean;
}

/**
 * Resultado de logout
 */
export interface LogoutResult {
  success: boolean;
  error?: string;
}

/**
 * Status de autenticação
 */
export type AuthStatus = "idle" | "loading" | "authenticated" | "unauthenticated" | "error";

// ============================================================================
// Session Helper Functions
// ============================================================================

/**
 * Verifica se a sessão está expirada
 */
export const isSessionExpired = (session: AuthSession): boolean => {
  return new Date(session.expiresAt) <= new Date();
};

/**
 * Verifica se a sessão expira em breve (próximos 5 minutos)
 */
export const isSessionExpiringSoon = (session: AuthSession): boolean => {
  const fiveMinutesFromNow = new Date(Date.now() + 5 * 60 * 1000);
  return new Date(session.expiresAt) <= fiveMinutesFromNow;
};

/**
 * Calcula o tempo restante da sessão em segundos
 */
export const getSessionTimeRemaining = (session: AuthSession): number => {
  const now = new Date();
  const expires = new Date(session.expiresAt);
  return Math.max(0, Math.floor((expires.getTime() - now.getTime()) / 1000));
};
