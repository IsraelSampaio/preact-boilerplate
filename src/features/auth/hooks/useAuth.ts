/**
 * Hook para gerenciar autenticação
 */

import { useCallback } from "preact/hooks";
import { useAppDispatch, useAppSelector } from "@shared/hooks";
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  updateLastActivity,
  refreshTokenStart,
  refreshTokenSuccess,
  refreshTokenFailure,
  clearError,
  clearFieldError,
  setError,
} from "../store/authSlice";
import type {
  LoginCredentials,
  LoginResult,
  User,
  AuthSession,
  AuthErrorCode
} from "../types";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);

  /**
   * Faz login do usuário
   */
  const login = useCallback(
    async (credentials: LoginCredentials): Promise<LoginResult> => {
      dispatch(loginStart());

      try {
        // Login simulation - in real application, you would call the API
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (credentials.email === "admin@pokemon.com" && credentials.password === "admin123") {
          const user: User = {
            id: "1",
            email: credentials.email,
            name: "Administrator",
            avatar: null,
            role: "admin",
            status: "active",
            emailVerified: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };

          const session: AuthSession = {
            accessToken: "mock-access-token",
            refreshToken: "mock-refresh-token",
            user,
            expiresAt: new Date(Date.now() + 3600 * 1000).toISOString(),
            expiresIn: 3600,
            tokenType: "Bearer",
          };

          dispatch(loginSuccess({ user, session }));
          return { success: true, session };
        } else {
          const errorCode: AuthErrorCode = "INVALID_CREDENTIALS";
          dispatch(loginFailure({
            error: "Invalid credentials",
            code: errorCode
          }));
          return {
            success: false,
            error: "Invalid credentials"
          };
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Error making login";
        const errorCode: AuthErrorCode = "NETWORK_ERROR";
        dispatch(loginFailure({
          error: errorMessage,
          code: errorCode
        }));
        return {
          success: false,
          error: errorMessage
        };
      }
    },
    [dispatch],
  );

  /**
   * Faz logout do usuário
   */
  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  /**
   * Atualiza a última atividade do usuário
   */
  const updateActivity = useCallback(() => {
    dispatch(updateLastActivity());
  }, [dispatch]);

  /**
   * Limpa erros
   */
  const clearErrors = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  /**
   * Limpa erro de campo específico
   */
  const clearFieldErrors = useCallback((field: string) => {
    dispatch(clearFieldError(field));
  }, [dispatch]);

  /**
   * Define erro
   */
  const setAuthError = useCallback((error: string, code: AuthErrorCode, fieldErrors?: Record<string, string>) => {
    dispatch(setError({ error, code, fieldErrors }));
  }, [dispatch]);

  /**
   * Refresh token
   */
  const refreshToken = useCallback(async () => {
    if (!authState.session?.refreshToken) {
      return { success: false, error: "No refresh token available" };
    }

    dispatch(refreshTokenStart());

    try {
      // Simulação de refresh token
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newAccessToken = `new-access-token-${Date.now()}`;
      const newRefreshToken = `new-refresh-token-${Date.now()}`;
      const expiresIn = 3600;

      dispatch(refreshTokenSuccess({
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        expiresIn,
      }));

      return {
        success: true,
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Token refresh failed";
      const errorCode: AuthErrorCode = "NETWORK_ERROR";
      dispatch(refreshTokenFailure({ error: errorMessage, code: errorCode }));
      return { success: false, error: errorMessage };
    }
  }, [dispatch, authState.session?.refreshToken]);

  return {
    // Estado
    user: authState.user,
    session: authState.session,
    isAuthenticated: authState.isAuthenticated,
    isLoading: authState.loading.login === "loading",
    error: authState.error,
    errorCode: authState.errorCode,
    status: authState.status,
    isInitialized: authState.isInitialized,

    // Estados de loading específicos
    isLoggingIn: authState.operations.isLoggingIn,
    isLoggingOut: authState.operations.isLoggingOut,
    isRefreshing: authState.operations.isRefreshing,

    // Ações
    login,
    logout: handleLogout,
    updateActivity,
    refreshToken,
    clearError: clearErrors,
    clearFieldError: clearFieldErrors,
    setError: setAuthError,

    // Computed
    isAdmin: authState.user?.role === "admin",
    isModerator: authState.user?.role === "admin" || authState.user?.role === "moderator",
    userName: authState.user?.name || "Usuário",
    userInitials: authState.user?.name
      ? authState.user.name
          .split(" ")
          .map(word => word.charAt(0))
          .join("")
          .toUpperCase()
          .slice(0, 2)
      : "U",

    // Dados adicionais
    activities: authState.activities,
    notifications: authState.notifications,
    unreadNotifications: authState.unreadNotifications,
    lastActivity: authState.lastActivity,
    sessionTimeout: authState.sessionTimeout,
    refreshThreshold: authState.refreshThreshold,
    config: authState.config,
  };
};
