import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState, User, AuthSession, AuthErrorCode } from "../types";

const initialState: AuthState = {
  user: null,
  session: null,
  status: "idle",
  isAuthenticated: false,
  isInitialized: false,
  loading: {
    login: "idle",
    register: "idle",
    logout: "idle",
    refresh: "idle",
    profile: "idle",
    verifyEmail: "idle",
    forgotPassword: "idle",
    resetPassword: "idle",
    changePassword: "idle",
  },
  error: null,
  errorCode: null,
  fieldErrors: {},
  operations: {
    isLoggingIn: false,
    isLoggingOut: false,
    isRegistering: false,
    isRefreshing: false,
    isUpdatingProfile: false,
    isChangingPassword: false,
    isVerifyingEmail: false,
    isResendingVerification: false,
    isRequestingPasswordReset: false,
    isResettingPassword: false,
  },
  lastActivity: new Date().toISOString(),
  sessionTimeout: 3600, // 1 hora
  refreshThreshold: 300, // 5 minutos
  config: {
    rememberMe: false,
    autoRefresh: true,
    maxRetries: 3,
  },
  activities: [],
  notifications: [],
  unreadNotifications: 0,
  activeSessions: [],
  currentSession: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Login actions
    loginStart: (state) => {
      state.loading.login = "loading";
      state.status = "loading";
      state.operations.isLoggingIn = true;
      state.error = null;
      state.errorCode = null;
      state.fieldErrors = {};
    },
    loginSuccess: (state, action: PayloadAction<{ user: User; session: AuthSession }>) => {
      state.loading.login = "success";
      state.status = "authenticated";
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.session = action.payload.session;
      state.operations.isLoggingIn = false;
      state.error = null;
      state.errorCode = null;
      state.fieldErrors = {};
      state.lastActivity = new Date().toISOString();

      // Adiciona atividade de login
      state.activities.unshift({
        id: `activity-${Date.now()}`,
        type: "login",
        description: "Usuário fez login",
        timestamp: new Date().toISOString(),
      });
    },
    loginFailure: (state, action: PayloadAction<{ error: string; code: AuthErrorCode; fieldErrors?: Record<string, string> }>) => {
      state.loading.login = "error";
      state.status = "error";
      state.isAuthenticated = false;
      state.user = null;
      state.session = null;
      state.operations.isLoggingIn = false;
      state.error = action.payload.error;
      state.errorCode = action.payload.code;
      state.fieldErrors = action.payload.fieldErrors || {};
    },

    // Logout actions
    logout: (state) => {
      state.status = "unauthenticated";
      state.isAuthenticated = false;
      state.user = null;
      state.session = null;
      state.operations.isLoggingOut = false;
      state.error = null;
      state.errorCode = null;
      state.fieldErrors = {};
      state.lastActivity = new Date().toISOString();

      // Adiciona atividade de logout
      state.activities.unshift({
        id: `activity-${Date.now()}`,
        type: "logout",
        description: "Usuário fez logout",
        timestamp: new Date().toISOString(),
      });
    },
    logoutStart: (state) => {
      state.operations.isLoggingOut = true;
    },

    // Session management
    updateSession: (state, action: PayloadAction<{ session: AuthSession }>) => {
      state.session = action.payload.session;
      state.lastActivity = new Date().toISOString();
    },
    clearSession: (state) => {
      state.session = null;
      state.isAuthenticated = false;
    },
    refreshTokenStart: (state) => {
      state.loading.refresh = "loading";
      state.operations.isRefreshing = true;
    },
    refreshTokenSuccess: (state, action: PayloadAction<{ accessToken: string; refreshToken: string; expiresIn: number }>) => {
      state.loading.refresh = "success";
      state.operations.isRefreshing = false;
      if (state.session) {
        state.session.accessToken = action.payload.accessToken;
        state.session.refreshToken = action.payload.refreshToken;
        state.session.expiresIn = action.payload.expiresIn;
        state.session.expiresAt = new Date(Date.now() + action.payload.expiresIn * 1000).toISOString();
      }
      state.lastActivity = new Date().toISOString();
    },
    refreshTokenFailure: (state, action: PayloadAction<{ error: string; code: AuthErrorCode }>) => {
      state.loading.refresh = "error";
      state.operations.isRefreshing = false;
      state.error = action.payload.error;
      state.errorCode = action.payload.code;
      // Se o refresh falhar, faz logout
      state.status = "unauthenticated";
      state.isAuthenticated = false;
      state.user = null;
      state.session = null;
    },

    // Error management
    clearError: (state) => {
      state.error = null;
      state.errorCode = null;
      state.fieldErrors = {};
    },
    setError: (state, action: PayloadAction<{ error: string; code: AuthErrorCode; fieldErrors?: Record<string, string> }>) => {
      state.error = action.payload.error;
      state.errorCode = action.payload.code;
      state.fieldErrors = action.payload.fieldErrors || {};
    },
    clearFieldError: (state, action: PayloadAction<string>) => {
      delete state.fieldErrors[action.payload];
    },

    // Initialization
    initializeAuth: (state) => {
      state.isInitialized = true;
    },
    setInitialized: (state, action: PayloadAction<{ initialized: boolean }>) => {
      state.isInitialized = action.payload.initialized;
    },

    // Activity
    updateLastActivity: (state) => {
      state.lastActivity = new Date().toISOString();
      if (state.session) {
        state.session.expiresAt = new Date(Date.now() + state.sessionTimeout * 1000).toISOString();
      }
    },

    // Profile management
    updateProfileStart: (state) => {
      state.loading.profile = "loading";
      state.operations.isUpdatingProfile = true;
    },
    updateProfileSuccess: (state, action: PayloadAction<{ user: User }>) => {
      state.loading.profile = "success";
      state.operations.isUpdatingProfile = false;
      state.user = action.payload.user;
      state.error = null;
      state.errorCode = null;
      state.fieldErrors = {};
      state.lastActivity = new Date().toISOString();

      // Adiciona atividade de atualização de perfil
      state.activities.unshift({
        id: `activity-${Date.now()}`,
        type: "profile_update",
        description: "Perfil atualizado",
        timestamp: new Date().toISOString(),
      });
    },
    updateProfileFailure: (state, action: PayloadAction<{ error: string; fieldErrors?: Record<string, string> }>) => {
      state.loading.profile = "error";
      state.operations.isUpdatingProfile = false;
      state.error = action.payload.error;
      state.fieldErrors = action.payload.fieldErrors || {};
    },

    // Password management
    changePasswordStart: (state) => {
      state.loading.changePassword = "loading";
      state.operations.isChangingPassword = true;
    },
    changePasswordSuccess: (state) => {
      state.loading.changePassword = "success";
      state.operations.isChangingPassword = false;
      state.error = null;
      state.errorCode = null;
      state.fieldErrors = {};
      state.lastActivity = new Date().toISOString();

      // Adiciona atividade de mudança de senha
      state.activities.unshift({
        id: `activity-${Date.now()}`,
        type: "password_change",
        description: "Senha alterada",
        timestamp: new Date().toISOString(),
      });
    },
    changePasswordFailure: (state, action: PayloadAction<{ error: string; fieldErrors?: Record<string, string> }>) => {
      state.loading.changePassword = "error";
      state.operations.isChangingPassword = false;
      state.error = action.payload.error;
      state.fieldErrors = action.payload.fieldErrors || {};
    },

    // Email verification
    verifyEmailStart: (state) => {
      state.loading.verifyEmail = "loading";
      state.operations.isVerifyingEmail = true;
    },
    verifyEmailSuccess: (state, action: PayloadAction<{ user: User }>) => {
      state.loading.verifyEmail = "success";
      state.operations.isVerifyingEmail = false;
      state.user = action.payload.user;
      state.error = null;
      state.errorCode = null;
      state.lastActivity = new Date().toISOString();

      // Adiciona atividade de verificação de email
      state.activities.unshift({
        id: `activity-${Date.now()}`,
        type: "email_verification",
        description: "Email verificado",
        timestamp: new Date().toISOString(),
      });
    },
    verifyEmailFailure: (state, action: PayloadAction<{ error: string }>) => {
      state.loading.verifyEmail = "error";
      state.operations.isVerifyingEmail = false;
      state.error = action.payload.error;
    },

    // Notifications
    addNotification: (state, action: PayloadAction<{ notification: Omit<import("../types/state/authState").UserNotification, "id" | "createdAt"> }>) => {
      const notification = {
        ...action.payload.notification,
        id: `notification-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      state.notifications.unshift(notification);
      if (!notification.read) {
        state.unreadNotifications += 1;
      }
    },
    markNotificationRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification && !notification.read) {
        notification.read = true;
        notification.readAt = new Date().toISOString();
        state.unreadNotifications -= 1;
      }
    },

    // Config
    setConfig: (state, action: PayloadAction<Partial<AuthState["config"]>>) => {
      state.config = { ...state.config, ...action.payload };
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  logoutStart,
  updateSession,
  clearSession,
  refreshTokenStart,
  refreshTokenSuccess,
  refreshTokenFailure,
  clearError,
  setError,
  clearFieldError,
  initializeAuth,
  setInitialized,
  updateLastActivity,
  updateProfileStart,
  updateProfileSuccess,
  updateProfileFailure,
  changePasswordStart,
  changePasswordSuccess,
  changePasswordFailure,
  verifyEmailStart,
  verifyEmailSuccess,
  verifyEmailFailure,
  addNotification,
  markNotificationRead,
  setConfig,
} = authSlice.actions;
