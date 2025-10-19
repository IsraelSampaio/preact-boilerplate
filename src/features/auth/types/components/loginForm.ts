/**
 * Tipos de componentes para LoginForm
 */

import type { FunctionalComponent } from "preact";
import type { LoginCredentials } from "../domain/session";
import type { AuthErrorCode } from "../api/auth";

// ============================================================================
// LoginForm Props
// ============================================================================

/**
 * Props do componente LoginForm
 */
export interface LoginFormProps {
  /**
   * Callback chamado quando o formulário é submetido
   */
  onSubmit: (credentials: LoginCredentials) => Promise<void>;

  /**
   * Status de carregamento
   */
  isLoading?: boolean;

  /**
   * Erro atual
   */
  error?: string | null;

  /**
   * Código do erro
   */
  errorCode?: AuthErrorCode | null;

  /**
   * Se deve mostrar o campo "Lembrar-me"
   */
  showRememberMe?: boolean;

  /**
   * Se deve mostrar link para registro
   */
  showRegisterLink?: boolean;

  /**
   * Se deve mostrar link para reset de senha
   */
  showForgotPasswordLink?: boolean;

  /**
   * Classes CSS customizadas
   */
  className?: string;

  /**
   * Estilo customizado
   */
  style?: React.CSSProperties;
}

/**
 * Props do componente LoginFormPresentation
 */
export interface LoginFormPresentationProps {
  // Dados do formulário
  email: string;
  password: string;
  showPassword: boolean;
  rememberMe: boolean;

  // Estado
  isLoading: boolean;
  error: string | null;
  errorCode: AuthErrorCode | null;

  // Callbacks
  onEmailChange: (email: string) => void;
  onPasswordChange: (password: string) => void;
  onRememberMeChange: (rememberMe: boolean) => void;
  onTogglePasswordVisibility: () => void;
  onSubmit: (e: Event) => void;

  // Links
  onRegisterClick?: () => void;
  onForgotPasswordClick?: () => void;

  // Estilo
  className?: string;
  style?: React.CSSProperties;
}

// ============================================================================
// LoginForm Events
// ============================================================================

/**
 * Eventos do LoginForm
 */
export interface LoginFormEvents {
  /**
   * Disparado quando o login é bem-sucedido
   */
  onLoginSuccess: (user: { id: string; email: string; name: string }) => void;

  /**
   * Disparado quando o login falha
   */
  onLoginError: (error: { message: string; code: AuthErrorCode }) => void;

  /**
   * Disparado quando o usuário clica em "Registrar"
   */
  onRegisterClick?: () => void;

  /**
   * Disparado quando o usuário clica em "Esqueci minha senha"
   */
  onForgotPasswordClick?: () => void;
}

// ============================================================================
// LoginForm State
// ============================================================================

/**
 * Estado interno do LoginForm
 */
export interface LoginFormState {
  email: string;
  password: string;
  showPassword: boolean;
  rememberMe: boolean;
  isSubmitting: boolean;
  validationErrors: LoginFormValidationErrors;
}

/**
 * Erros de validação do formulário
 */
export interface LoginFormValidationErrors {
  email?: string;
  password?: string;
  general?: string;
}

// ============================================================================
// LoginForm Validation
// ============================================================================

/**
 * Resultado da validação do formulário
 */
export interface LoginFormValidationResult {
  isValid: boolean;
  errors: LoginFormValidationErrors;
}

/**
 * Configuração de validação
 */
export interface LoginFormValidationConfig {
  email: {
    required: boolean;
    pattern?: RegExp;
    minLength?: number;
    maxLength?: number;
  };
  password: {
    required: boolean;
    minLength: number;
    maxLength?: number;
  };
}

// ============================================================================
// LoginForm Component Types
// ============================================================================

/**
 * Tipo do componente LoginForm
 */
export type LoginFormComponent = FunctionalComponent<LoginFormProps>;

/**
 * Tipo do componente LoginFormPresentation
 */
export type LoginFormPresentationComponent = FunctionalComponent<LoginFormPresentationProps>;

// ============================================================================
// LoginForm Hook Types
// ============================================================================

/**
 * Retorno do hook useLoginForm
 */
export interface UseLoginFormReturn {
  // Estado
  state: LoginFormState;

  // Ações
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setShowPassword: (show: boolean) => void;
  setRememberMe: (remember: boolean) => void;

  // Validação
  validateForm: () => LoginFormValidationResult;
  clearValidationErrors: () => void;

  // Submissão
  handleSubmit: (e: Event) => Promise<void>;
  resetForm: () => void;

  // Computed
  isFormValid: boolean;
  hasValidationErrors: boolean;
}
