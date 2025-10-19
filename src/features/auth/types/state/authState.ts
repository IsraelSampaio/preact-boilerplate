/**
 * Tipos de estado Redux para autenticação
 */

import type { User, UserId } from "../domain/user";
import type { AuthSession, AuthErrorCode } from "../api/auth";

// Tipos de status de autenticação
export type AuthStatus = "idle" | "loading" | "authenticated" | "unauthenticated" | "error";

// Tipos de loading específico
export type AuthLoading = "idle" | "loading" | "success" | "error";

// Estado principal de autenticação
export interface AuthState {
  // Estado do usuário
  user: User | null;
  session: AuthSession | null;

  // Status de autenticação
  status: AuthStatus;
  isAuthenticated: boolean;
  isInitialized: boolean;

  // Estados de loading
  loading: {
    login: AuthLoading;
    register: AuthLoading;
    logout: AuthLoading;
    refresh: AuthLoading;
    profile: AuthLoading;
    verifyEmail: AuthLoading;
    forgotPassword: AuthLoading;
    resetPassword: AuthLoading;
    changePassword: AuthLoading;
  };

  // Estados de erro
  error: string | null;
  errorCode: AuthErrorCode | null;
  fieldErrors: Record<string, string>;

  // Estados de operações
  operations: {
    isLoggingIn: boolean;
    isLoggingOut: boolean;
    isRegistering: boolean;
    isRefreshing: boolean;
    isUpdatingProfile: boolean;
    isChangingPassword: boolean;
    isVerifyingEmail: boolean;
    isResendingVerification: boolean;
    isRequestingPasswordReset: boolean;
    isResettingPassword: boolean;
  };

  // Metadados
  lastActivity: string;
  sessionTimeout: number;
  refreshThreshold: number;

  // Configurações
  config: {
    rememberMe: boolean;
    autoRefresh: boolean;
    maxRetries: number;
  };

  // Histórico de atividades
  activities: UserActivity[];

  // Notificações
  notifications: UserNotification[];
  unreadNotifications: number;

  // Sessões ativas
  activeSessions: UserSession[];
  currentSession: UserSession | null;
}

// Re-export dos tipos de domínio
export type { UserActivity, UserNotification, UserSession } from "../domain/user";

// Tipos de ação de autenticação
export interface AuthAction {
  type: string;
  payload?: unknown;
  meta?: {
    timestamp: string;
    requestId?: string;
    retryCount?: number;
  };
}

// Tipos de payload para ações
export interface LoginStartPayload {
  email: string;
  rememberMe?: boolean;
}

export interface LoginSuccessPayload {
  user: User;
  session: AuthSession;
  rememberMe?: boolean;
}

export interface LoginFailurePayload {
  error: string;
  code: AuthErrorCode;
  fieldErrors?: Record<string, string>;
}

export interface RegisterStartPayload {
  email: string;
  name: string;
}

export interface RegisterSuccessPayload {
  user: User;
  session: AuthSession;
  verificationEmailSent: boolean;
}

export interface RegisterFailurePayload {
  error: string;
  code: AuthErrorCode;
  fieldErrors?: Record<string, string>;
}

export interface LogoutPayload {
  reason?: string;
  allDevices?: boolean;
}

export interface RefreshTokenPayload {
  refreshToken: string;
}

export interface RefreshTokenSuccessPayload {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RefreshTokenFailurePayload {
  error: string;
  code: AuthErrorCode;
}

export interface UpdateProfilePayload {
  name?: string;
  avatar?: string;
  preferences?: Partial<User["preferences"]>;
  profile?: Partial<User["profile"]>;
}

export interface UpdateProfileSuccessPayload {
  user: User;
}

export interface UpdateProfileFailurePayload {
  error: string;
  fieldErrors?: Record<string, string>;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordSuccessPayload {
  message: string;
}

export interface ChangePasswordFailurePayload {
  error: string;
  fieldErrors?: Record<string, string>;
}

export interface VerifyEmailPayload {
  token: string;
  email: string;
}

export interface VerifyEmailSuccessPayload {
  user: User;
  message: string;
}

export interface VerifyEmailFailurePayload {
  error: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ForgotPasswordSuccessPayload {
  message: string;
  resetEmailSent: boolean;
}

export interface ForgotPasswordFailurePayload {
  error: string;
}

export interface ResetPasswordPayload {
  token: string;
  email: string;
  newPassword: string;
}

export interface ResetPasswordSuccessPayload {
  user: User;
  message: string;
}

export interface ResetPasswordFailurePayload {
  error: string;
  fieldErrors?: Record<string, string>;
}

export interface UpdateLastActivityPayload {
  timestamp: string;
}

export interface AddActivityPayload {
  activity: Omit<UserActivity, "id" | "timestamp">;
}

export interface AddNotificationPayload {
  notification: Omit<UserNotification, "id" | "createdAt">;
}

export interface MarkNotificationReadPayload {
  notificationId: string;
}

export interface SetConfigPayload {
  config: Partial<AuthState["config"]>;
}

export interface SetErrorPayload {
  error: string | null;
  code?: AuthErrorCode;
  fieldErrors?: Record<string, string>;
}

export interface ClearErrorPayload {
  field?: string;
}

// Tipos de seletor
export interface AuthSelectors {
  isAuthenticated: (state: { auth: AuthState }) => boolean;
  isInitialized: (state: { auth: AuthState }) => boolean;
  user: (state: { auth: AuthState }) => User | null;
  session: (state: { auth: AuthState }) => AuthSession | null;
  status: (state: { auth: AuthState }) => AuthStatus;
  error: (state: { auth: AuthState }) => string | null;
  errorCode: (state: { auth: AuthState }) => AuthErrorCode | null;
  isLoading: (state: { auth: AuthState }) => boolean;
  isLoggingIn: (state: { auth: AuthState }) => boolean;
  isLoggingOut: (state: { auth: AuthState }) => boolean;
  isRegistering: (state: { auth: AuthState }) => boolean;
  isRefreshing: (state: { auth: AuthState }) => boolean;
  isUpdatingProfile: (state: { auth: AuthState }) => boolean;
  isChangingPassword: (state: { auth: AuthState }) => boolean;
  isVerifyingEmail: (state: { auth: AuthState }) => boolean;
  isResendingVerification: (state: { auth: AuthState }) => boolean;
  isRequestingPasswordReset: (state: { auth: AuthState }) => boolean;
  isResettingPassword: (state: { auth: AuthState }) => boolean;
  activities: (state: { auth: AuthState }) => UserActivity[];
  notifications: (state: { auth: AuthState }) => UserNotification[];
  unreadNotifications: (state: { auth: AuthState }) => number;
  activeSessions: (state: { auth: AuthState }) => UserSession[];
  currentSession: (state: { auth: AuthState }) => UserSession | null;
  config: (state: { auth: AuthState }) => AuthState["config"];
  lastActivity: (state: { auth: AuthState }) => string;
  sessionTimeout: (state: { auth: AuthState }) => number;
  refreshThreshold: (state: { auth: AuthState }) => number;
}
