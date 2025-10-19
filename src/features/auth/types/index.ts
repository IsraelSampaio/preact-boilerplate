/**
 * Re-exports de todos os tipos de autenticação
 */

// Tipos de domínio
export * from "./domain/user";

// Tipos de API
export * from "./api/auth";

// Tipos de estado
export * from "./state/authState";

// Tipos de componentes
export * from "./components/authComponents";

// Tipos específicos do auth
export interface AuthFeatureState {
  auth: import("./state/authState").AuthState;
}

// Tipos de hooks de autenticação
export interface UseAuthResult {
  // Estado
  user: import("./domain/user").User | null;
  session: import("./api/auth").AuthSession | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  status: import("./state/authState").AuthStatus;
  error: string | null;
  errorCode: import("./api/auth").AuthErrorCode | null;

  // Estados de loading
  isLoading: boolean;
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

  // Ações
  login: (credentials: import("./api/auth").LoginCredentials) => Promise<import("./api/auth").LoginResult>;
  register: (data: import("./components/authComponents").RegisterData) => Promise<import("./api/auth").RegisterResult>;
  logout: (options?: { allDevices?: boolean }) => Promise<import("./api/auth").LogoutResult>;
  refreshToken: () => Promise<import("./api/auth").RefreshTokenResult>;
  updateProfile: (data: import("./components/authComponents").UpdateProfileData) => Promise<import("./api/auth").UpdateProfileResult>;
  changePassword: (data: import("./components/authComponents").ChangePasswordData) => Promise<import("./api/auth").ChangePasswordResult>;
  verifyEmail: (token: string) => Promise<import("./api/auth").VerifyEmailResult>;
  resendVerification: (email: string) => Promise<import("./api/auth").ResendVerificationResult>;
  forgotPassword: (email: string) => Promise<import("./api/auth").ForgotPasswordResult>;
  resetPassword: (data: import("./components/authComponents").ResetPasswordData & { token: string; email: string }) => Promise<import("./api/auth").ResetPasswordResult>;
  updateActivity: () => void;
  clearError: () => void;
  clearFieldError: (field: string) => void;

  // Computed
  isAdmin: boolean;
  isModerator: boolean;
  userName: string;
  userInitials: string;
  canAccess: (resource: string, action: string) => boolean;
  hasRole: (role: import("./domain/user").UserRole) => boolean;
  hasPermission: (permission: string) => boolean;

  // Dados adicionais
  activities: import("./state/authState").UserActivity[];
  notifications: import("./state/authState").UserNotification[];
  unreadNotifications: number;
  activeSessions: import("./state/authState").UserSession[];
  currentSession: import("./state/authState").UserSession | null;
  config: import("./state/authState").AuthState["config"];
  lastActivity: string;
  sessionTimeout: number;
  refreshThreshold: number;
}

// Tipos de serviços de autenticação
export interface AuthServices {
  auth: AuthService;
  storage: AuthStorageService;
  token: TokenService;
  session: SessionService;
  validation: AuthValidationService;
}

export interface AuthService {
  login: (credentials: import("./api/auth").LoginCredentials) => Promise<import("./api/auth").LoginResult>;
  register: (data: import("./components/authComponents").RegisterData) => Promise<import("./api/auth").RegisterResult>;
  logout: (options?: { allDevices?: boolean }) => Promise<import("./api/auth").LogoutResult>;
  refreshToken: () => Promise<import("./api/auth").RefreshTokenResult>;
  validateToken: (token: string) => Promise<import("./api/auth").ValidateTokenResult>;
  updateProfile: (data: import("./components/authComponents").UpdateProfileData) => Promise<import("./api/auth").UpdateProfileResult>;
  changePassword: (data: import("./components/authComponents").ChangePasswordData) => Promise<import("./api/auth").ChangePasswordResult>;
  verifyEmail: (token: string) => Promise<import("./api/auth").VerifyEmailResult>;
  resendVerification: (email: string) => Promise<import("./api/auth").ResendVerificationResult>;
  forgotPassword: (email: string) => Promise<import("./api/auth").ForgotPasswordResult>;
  resetPassword: (data: import("./components/authComponents").ResetPasswordData & { token: string; email: string }) => Promise<import("./api/auth").ResetPasswordResult>;
  getSessions: () => Promise<{ sessions: import("./state/authState").UserSession[]; currentSession: import("./state/authState").UserSession | null }>;
  revokeSession: (sessionId: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  getActivity: (page?: number, pageSize?: number) => Promise<{ activities: import("./state/authState").UserActivity[]; pagination: any }>;
  getNotifications: (page?: number, pageSize?: number) => Promise<{ notifications: import("./state/authState").UserNotification[]; unreadCount: number; pagination: any }>;
  markNotificationRead: (notificationId: string) => Promise<{ success: boolean; message?: string; error?: string }>;
}

export interface AuthStorageService {
  getAccessToken: () => string | null;
  setAccessToken: (token: string) => void;
  removeAccessToken: () => void;
  getRefreshToken: () => string | null;
  setRefreshToken: (token: string) => void;
  removeRefreshToken: () => void;
  getUser: () => import("./domain/user").User | null;
  setUser: (user: import("./domain/user").User) => void;
  removeUser: () => void;
  getSession: () => import("./api/auth").AuthSession | null;
  setSession: (session: import("./api/auth").AuthSession) => void;
  removeSession: () => void;
  clear: () => void;
  isPersistent: () => boolean;
  setPersistent: (persistent: boolean) => void;
}

export interface TokenService {
  isValid: (token: string) => boolean;
  isExpired: (token: string) => boolean;
  getExpirationTime: (token: string) => number | null;
  getTimeUntilExpiration: (token: string) => number | null;
  shouldRefresh: (token: string, threshold?: number) => boolean;
  decode: (token: string) => any;
  getUserId: (token: string) => string | null;
  getRoles: (token: string) => string[];
  getPermissions: (token: string) => string[];
  getClaims: (token: string) => Record<string, any>;
}

export interface SessionService {
  create: (user: import("./domain/user").User, accessToken: string, refreshToken: string) => import("./api/auth").AuthSession;
  isValid: (session: import("./api/auth").AuthSession) => boolean;
  isExpired: (session: import("./api/auth").AuthSession) => boolean;
  shouldRefresh: (session: import("./api/auth").AuthSession, threshold?: number) => boolean;
  refresh: (session: import("./api/auth").AuthSession, newAccessToken: string, newRefreshToken?: string) => import("./api/auth").AuthSession;
  updateActivity: (session: import("./api/auth").AuthSession) => import("./api/auth").AuthSession;
  getTimeUntilExpiration: (session: import("./api/auth").AuthSession) => number;
  getRemainingTime: (session: import("./api/auth").AuthSession) => number;
}

export interface AuthValidationService {
  validateEmail: (email: string) => { isValid: boolean; error?: string };
  validatePassword: (password: string) => { isValid: boolean; errors: string[] };
  validateName: (name: string) => { isValid: boolean; error?: string };
  validateLoginCredentials: (credentials: import("./api/auth").LoginCredentials) => { isValid: boolean; errors: Record<string, string> };
  validateRegisterData: (data: import("./components/authComponents").RegisterData) => { isValid: boolean; errors: Record<string, string> };
  validateChangePasswordData: (data: import("./components/authComponents").ChangePasswordData) => { isValid: boolean; errors: Record<string, string> };
  validateResetPasswordData: (data: import("./components/authComponents").ResetPasswordData) => { isValid: boolean; errors: Record<string, string> };
  validateUpdateProfileData: (data: import("./components/authComponents").UpdateProfileData) => { isValid: boolean; errors: Record<string, string> };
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
  refreshThreshold: number;
  maxRetries: number;
  timeout: number;
  autoRefresh: boolean;
  sessionTimeout: number;
  rememberMe: boolean;
}

// Tipos de middleware de autenticação
export interface AuthMiddleware {
  onLoginStart?: (credentials: import("./api/auth").LoginCredentials) => void;
  onLoginSuccess?: (result: import("./api/auth").LoginResult) => void;
  onLoginFailure?: (error: import("./api/auth").AuthError) => void;
  onLogoutStart?: () => void;
  onLogoutSuccess?: () => void;
  onLogoutFailure?: (error: import("./api/auth").AuthError) => void;
  onTokenRefresh?: (newToken: string) => void;
  onTokenExpired?: () => void;
  onSessionTimeout?: () => void;
  onUnauthorized?: () => void;
  onForbidden?: () => void;
  onError?: (error: import("./api/auth").AuthError) => void;
}

// Tipos de eventos de autenticação
export interface AuthEvents {
  LOGIN_START: "auth/login/start";
  LOGIN_SUCCESS: "auth/login/success";
  LOGIN_FAILURE: "auth/login/failure";
  LOGOUT_START: "auth/logout/start";
  LOGOUT_SUCCESS: "auth/logout/success";
  LOGOUT_FAILURE: "auth/logout/failure";
  TOKEN_REFRESH: "auth/token/refresh";
  TOKEN_EXPIRED: "auth/token/expired";
  SESSION_TIMEOUT: "auth/session/timeout";
  UNAUTHORIZED: "auth/unauthorized";
  FORBIDDEN: "auth/forbidden";
  ERROR: "auth/error";
}

// Tipos de constantes de autenticação
export interface AuthConstants {
  STORAGE_KEYS: {
    ACCESS_TOKEN: string;
    REFRESH_TOKEN: string;
    USER: string;
    SESSION: string;
    REMEMBER_ME: string;
  };
  ERROR_CODES: {
    INVALID_CREDENTIALS: import("./api/auth").AuthErrorCode;
    ACCOUNT_LOCKED: import("./api/auth").AuthErrorCode;
    ACCOUNT_SUSPENDED: import("./api/auth").AuthErrorCode;
    EMAIL_NOT_VERIFIED: import("./api/auth").AuthErrorCode;
    TOO_MANY_ATTEMPTS: import("./api/auth").AuthErrorCode;
    NETWORK_ERROR: import("./api/auth").AuthErrorCode;
    SERVER_ERROR: import("./api/auth").AuthErrorCode;
    UNKNOWN_ERROR: import("./api/auth").AuthErrorCode;
  };
  ROLES: {
    ADMIN: import("./domain/user").UserRole;
    MODERATOR: import("./domain/user").UserRole;
    USER: import("./domain/user").UserRole;
  };
  STATUS: {
    ACTIVE: import("./domain/user").UserStatus;
    INACTIVE: import("./domain/user").UserStatus;
    SUSPENDED: import("./domain/user").UserStatus;
    PENDING: import("./domain/user").UserStatus;
  };
}
