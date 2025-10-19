/**
 * Tipos de componentes para autenticação
 */

import type { ComponentChildren } from "preact";
import type { User } from "../domain/user";
import type { AuthErrorCode } from "../api/auth";

// Tipos de props para LoginForm
export interface LoginFormProps {
  onSubmit: (credentials: import("../api/auth").LoginCredentials) => void | Promise<void>;
  isLoading?: boolean;
  error?: string;
  errorCode?: import("../api/auth").AuthErrorCode;
  fieldErrors?: Record<string, string>;
  defaultEmail?: string;
  rememberMe?: boolean;
  onRememberMeChange?: (rememberMe: boolean) => void;
  onForgotPassword?: () => void;
  onRegister?: () => void;
  className?: string;
  testId?: string;
}

// Tipos de props para RegisterForm
export interface RegisterFormProps {
  onSubmit: (data: RegisterData) => void | Promise<void>;
  isLoading?: boolean;
  error?: string;
  errorCode?: AuthErrorCode;
  fieldErrors?: Record<string, string>;
  onLogin?: () => void;
  className?: string;
  testId?: string;
}

export interface RegisterData {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
  newsletter?: boolean;
}

// Tipos de props para ForgotPasswordForm
export interface ForgotPasswordFormProps {
  onSubmit: (email: string) => void | Promise<void>;
  isLoading?: boolean;
  error?: string;
  success?: boolean;
  onBackToLogin?: () => void;
  className?: string;
  testId?: string;
}

// Tipos de props para ResetPasswordForm
export interface ResetPasswordFormProps {
  onSubmit: (data: ResetPasswordData) => void | Promise<void>;
  isLoading?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  token: string;
  email: string;
  onBackToLogin?: () => void;
  className?: string;
  testId?: string;
}

export interface ResetPasswordData {
  newPassword: string;
  confirmPassword: string;
}

// Tipos de props para ChangePasswordForm
export interface ChangePasswordFormProps {
  onSubmit: (data: ChangePasswordData) => void | Promise<void>;
  isLoading?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  onCancel?: () => void;
  className?: string;
  testId?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// Tipos de props para VerifyEmailForm
export interface VerifyEmailFormProps {
  onSubmit: (token: string) => void | Promise<void>;
  onResendVerification: () => void | Promise<void>;
  isLoading?: boolean;
  isResending?: boolean;
  error?: string;
  success?: boolean;
  email: string;
  onBackToLogin?: () => void;
  className?: string;
  testId?: string;
}

// Tipos de props para UserProfile
export interface UserProfileProps {
  user: User;
  onUpdate: (data: UpdateProfileData) => void | Promise<void>;
  onChangePassword: () => void;
  onLogout: () => void;
  isLoading?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  className?: string;
  testId?: string;
}

export interface UpdateProfileData {
  name?: string;
  avatar?: string;
  preferences?: Partial<User["preferences"]>;
  profile?: Partial<User["profile"]>;
}

// Tipos de props para UserMenu
export interface UserMenuProps {
  user: User;
  onProfile: () => void;
  onSettings: () => void;
  onLogout: () => void;
  isOpen?: boolean;
  onToggle?: () => void;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthGuard
export interface AuthGuardProps {
  children: ComponentChildren;
  fallback?: ComponentChildren;
  redirectTo?: string;
  requireAuth?: boolean;
  requireRole?: User["role"];
  requireEmailVerified?: boolean;
  onUnauthorized?: () => void;
  className?: string;
  testId?: string;
}

// Tipos de props para ProtectedRoute
export interface ProtectedRouteProps {
  children: ComponentChildren;
  fallback?: ComponentChildren;
  redirectTo?: string;
  requireAuth?: boolean;
  requireRole?: User["role"];
  requireEmailVerified?: boolean;
  onUnauthorized?: () => void;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthProvider
export interface AuthProviderProps {
  children: ComponentChildren;
  config?: AuthProviderConfig;
  onAuthStateChange?: (user: User | null, isAuthenticated: boolean) => void;
  onError?: (error: string, code: AuthErrorCode) => void;
  className?: string;
  testId?: string;
}

export interface AuthProviderConfig {
  autoRefresh?: boolean;
  refreshThreshold?: number;
  sessionTimeout?: number;
  rememberMe?: boolean;
  maxRetries?: number;
}

// Tipos de props para LoginPage
export interface LoginPageProps {
  onLogin: (credentials: LoginCredentials) => void | Promise<void>;
  onRegister: () => void;
  onForgotPassword: () => void;
  isLoading?: boolean;
  error?: string;
  errorCode?: AuthErrorCode;
  fieldErrors?: Record<string, string>;
  defaultEmail?: string;
  rememberMe?: boolean;
  onRememberMeChange?: (rememberMe: boolean) => void;
  className?: string;
  testId?: string;
}

// Tipos de props para RegisterPage
export interface RegisterPageProps {
  onRegister: (data: RegisterData) => void | Promise<void>;
  onLogin: () => void;
  isLoading?: boolean;
  error?: string;
  errorCode?: AuthErrorCode;
  fieldErrors?: Record<string, string>;
  className?: string;
  testId?: string;
}

// Tipos de props para ForgotPasswordPage
export interface ForgotPasswordPageProps {
  onSubmit: (email: string) => void | Promise<void>;
  onBackToLogin: () => void;
  isLoading?: boolean;
  error?: string;
  success?: boolean;
  className?: string;
  testId?: string;
}

// Tipos de props para ResetPasswordPage
export interface ResetPasswordPageProps {
  onSubmit: (data: ResetPasswordData) => void | Promise<void>;
  onBackToLogin: () => void;
  token: string;
  email: string;
  isLoading?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  className?: string;
  testId?: string;
}

// Tipos de props para VerifyEmailPage
export interface VerifyEmailPageProps {
  onSubmit: (token: string) => void | Promise<void>;
  onResendVerification: () => void | Promise<void>;
  onBackToLogin: () => void;
  email: string;
  isLoading?: boolean;
  isResending?: boolean;
  error?: string;
  success?: boolean;
  className?: string;
  testId?: string;
}

// Tipos de props para ProfilePage
export interface ProfilePageProps {
  user: User;
  onUpdate: (data: UpdateProfileData) => void | Promise<void>;
  onChangePassword: () => void;
  onLogout: () => void;
  isLoading?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthLayout
export interface AuthLayoutProps {
  children: ComponentChildren;
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  showFooter?: boolean;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthCard
export interface AuthCardProps {
  children: ComponentChildren;
  title?: string;
  subtitle?: string;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthButton
export interface AuthButtonProps {
  children: ComponentChildren;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthInput
export interface AuthInputProps {
  type?: "text" | "email" | "password" | "tel" | "url";
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  onFocus?: () => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
  autoFocus?: boolean;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthCheckbox
export interface AuthCheckboxProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthLink
export interface AuthLinkProps {
  children: ComponentChildren;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "muted";
  className?: string;
  testId?: string;
}

// Tipos de props para AuthDivider
export interface AuthDividerProps {
  text?: string;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthAlert
export interface AuthAlertProps {
  type?: "success" | "error" | "warning" | "info";
  title?: string;
  message: string;
  onClose?: () => void;
  className?: string;
  testId?: string;
}

// Tipos de props para AuthSpinner
export interface AuthSpinnerProps {
  size?: "small" | "medium" | "large";
  color?: "primary" | "secondary" | "white";
  className?: string;
  testId?: string;
}

// Tipos de props para AuthLogo
export interface AuthLogoProps {
  size?: "small" | "medium" | "large";
  variant?: "light" | "dark" | "auto";
  className?: string;
  testId?: string;
}
