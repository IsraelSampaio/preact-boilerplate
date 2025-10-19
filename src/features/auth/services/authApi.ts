/**
 * Serviço de API para autenticação usando GraphQL
 */

import { graphqlClient, gql } from "@shared/services";
import type {
  AuthApiService,
  LoginCredentials,
  RegisterData,
  ResetPasswordData,
  NewPasswordData,
  VerifyEmailData,
  LoginResult,
  RegisterResult,
  AuthSession,
  User,
  LoginMutationResponse,
  RegisterMutationResponse,
  LogoutMutationResponse,
  RefreshTokenMutationResponse,
  CurrentUserQueryResponse,
  VerifySessionQueryResponse,
  ResetPasswordMutationResponse,
  NewPasswordMutationResponse,
  VerifyEmailMutationResponse,
} from "../types";

// ============================================================================
// GraphQL Queries & Mutations
// ============================================================================

const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      success
      session {
        accessToken
        refreshToken
        user {
          id
          email
          name
          avatar
          role
          status
          emailVerified
          createdAt
          updatedAt
        }
        expiresAt
        expiresIn
      }
      error
      requiresVerification
    }
  }
`;

const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      success
      user {
        id
        email
        name
        avatar
        role
        status
        emailVerified
        createdAt
        updatedAt
      }
      error
      requiresVerification
    }
  }
`;

const LOGOUT_MUTATION = gql`
  mutation Logout($refreshToken: String!) {
    logout(refreshToken: $refreshToken) {
      success
      error
    }
  }
`;

const REFRESH_TOKEN_MUTATION = gql`
  mutation RefreshToken($refreshToken: String!) {
    refreshToken(refreshToken: $refreshToken) {
      success
      session {
        accessToken
        refreshToken
        expiresAt
        expiresIn
      }
      error
    }
  }
`;

const CURRENT_USER_QUERY = gql`
  query CurrentUser($includePreferences: Boolean) {
    currentUser {
      id
      email
      name
      avatar
      role
      status
      emailVerified
      createdAt
      updatedAt
      lastLogin
      preferences @include(if: $includePreferences) {
        theme
        language
        notifications {
          email
          push
          marketing
          updates
        }
        privacy {
          profileVisibility
          showEmail
          showLastLogin
        }
      }
    }
  }
`;

const VERIFY_SESSION_QUERY = gql`
  query VerifySession($token: String!) {
    verifySession(token: $token) {
      valid
      user {
        id
        email
        name
        avatar
        role
        status
        emailVerified
        createdAt
        updatedAt
      }
      error
    }
  }
`;

const RESET_PASSWORD_MUTATION = gql`
  mutation ResetPassword($input: ResetPasswordInput!) {
    resetPassword(input: $input) {
      success
      error
    }
  }
`;

const NEW_PASSWORD_MUTATION = gql`
  mutation NewPassword($input: NewPasswordInput!) {
    newPassword(input: $input) {
      success
      error
    }
  }
`;

const VERIFY_EMAIL_MUTATION = gql`
  mutation VerifyEmail($input: VerifyEmailInput!) {
    verifyEmail(input: $input) {
      success
      error
    }
  }
`;

// ============================================================================
// Auth API Service Implementation
// ============================================================================

/**
 * Implementação do serviço de autenticação
 */
class AuthApiServiceImpl implements AuthApiService {
  /**
   * Faz login do usuário
   */
  async login(credentials: LoginCredentials): Promise<LoginResult> {
    try {
      const response = await graphqlClient.mutate<LoginMutationResponse>(LOGIN_MUTATION, {
        input: {
          email: credentials.email,
          password: credentials.password,
          rememberMe: credentials.rememberMe || false,
        },
      });

      const { login } = response;

      if (login.success && login.session) {
        return {
          success: true,
          session: {
            ...login.session,
            tokenType: "Bearer" as const,
          },
        };
      } else {
        return {
          success: false,
          error: login.error || "Login failed",
          requiresVerification: login.requiresVerification,
        };
      }
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error",
      };
    }
  }

  /**
   * Registra um novo usuário
   */
  async register(data: RegisterData): Promise<RegisterResult> {
    try {
      const response = await graphqlClient.mutate<RegisterMutationResponse>(REGISTER_MUTATION, {
        input: {
          email: data.email,
          password: data.password,
          name: data.name,
          acceptTerms: data.acceptTerms,
        },
      });

      const { register } = response;

      if (register.success && register.user) {
        return {
          success: true,
          user: register.user,
          requiresVerification: register.requiresVerification,
        };
      } else {
        return {
          success: false,
          error: register.error || "Registration failed",
          requiresVerification: register.requiresVerification,
        };
      }
    } catch (error) {
      console.error("Registration error:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error",
      };
    }
  }

  /**
   * Faz logout do usuário
   */
  async logout(): Promise<{ success: boolean; error?: string }> {
    try {
      const refreshToken = this.getRefreshToken();

      if (!refreshToken) {
        return { success: true }; // Already logged out
      }

      const response = await graphqlClient.mutate<LogoutMutationResponse>(LOGOUT_MUTATION, {
        refreshToken,
      });

      const { logout } = response;

      // Clear tokens regardless of response
      this.clearTokens();

      return {
        success: logout.success,
        error: logout.error,
      };
    } catch (error) {
      console.error("Logout error:", error);
      // Clear tokens even on error
      this.clearTokens();
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error",
      };
    }
  }

  /**
   * Renova o token de acesso
   */
  async refreshToken(): Promise<{ success: boolean; session?: AuthSession; error?: string }> {
    try {
      const refreshToken = this.getRefreshToken();

      if (!refreshToken) {
        return {
          success: false,
          error: "No refresh token available",
        };
      }

      const response = await graphqlClient.mutate<RefreshTokenMutationResponse>(REFRESH_TOKEN_MUTATION, {
        refreshToken,
      });

      const { refreshToken: refreshResponse } = response;

      if (refreshResponse.success && refreshResponse.session) {
        // Update stored tokens
        this.setTokens(refreshResponse.session.accessToken, refreshResponse.session.refreshToken);

        return {
          success: true,
          session: refreshResponse.session as AuthSession,
        };
      } else {
        // Clear invalid tokens
        this.clearTokens();
        return {
          success: false,
          error: refreshResponse.error || "Token refresh failed",
        };
      }
    } catch (error) {
      console.error("Token refresh error:", error);
      this.clearTokens();
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error",
      };
    }
  }

  /**
   * Obtém o usuário atual
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await graphqlClient.query<CurrentUserQueryResponse>(CURRENT_USER_QUERY, {
        includePreferences: true,
      });

      return response.currentUser;
    } catch (error) {
      console.error("Get current user error:", error);
      return null;
    }
  }

  /**
   * Verifica se a sessão é válida
   */
  async verifySession(): Promise<{ valid: boolean; user?: User; error?: string }> {
    try {
      const token = this.getAccessToken();

      if (!token) {
        return { valid: false, error: "No token available" };
      }

      const response = await graphqlClient.query<VerifySessionQueryResponse>(VERIFY_SESSION_QUERY, {
        token,
      });

      const { verifySession } = response;

      return {
        valid: verifySession.valid,
        user: verifySession.user,
        error: verifySession.error,
      };
    } catch (error) {
      console.error("Session verification error:", error);
      return {
        valid: false,
        error: error instanceof Error ? error.message : "Network error",
      };
    }
  }

  /**
   * Solicita reset de senha
   */
  async resetPassword(data: ResetPasswordData): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await graphqlClient.mutate<ResetPasswordMutationResponse>(RESET_PASSWORD_MUTATION, {
        input: {
          email: data.email,
        },
      });

      const { resetPassword } = response;

      return {
        success: resetPassword.success,
        error: resetPassword.error,
      };
    } catch (error) {
      console.error("Reset password error:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error",
      };
    }
  }

  /**
   * Define nova senha
   */
  async setNewPassword(data: NewPasswordData): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await graphqlClient.mutate<NewPasswordMutationResponse>(NEW_PASSWORD_MUTATION, {
        input: {
          token: data.token,
          password: data.password,
        },
      });

      const { newPassword } = response;

      return {
        success: newPassword.success,
        error: newPassword.error,
      };
    } catch (error) {
      console.error("Set new password error:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error",
      };
    }
  }

  /**
   * Verifica email
   */
  async verifyEmail(data: VerifyEmailData): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await graphqlClient.mutate<VerifyEmailMutationResponse>(VERIFY_EMAIL_MUTATION, {
        input: {
          token: data.token,
        },
      });

      const { verifyEmail } = response;

      return {
        success: verifyEmail.success,
        error: verifyEmail.error,
      };
    } catch (error) {
      console.error("Verify email error:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error",
      };
    }
  }

  // ============================================================================
  // Token Management
  // ============================================================================

  /**
   * Obtém o token de acesso do localStorage
   */
  private getAccessToken(): string | null {
    return localStorage.getItem("auth_access_token");
  }

  /**
   * Obtém o refresh token do localStorage
   */
  private getRefreshToken(): string | null {
    return localStorage.getItem("auth_refresh_token");
  }

  /**
   * Armazena os tokens no localStorage
   */
  private setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem("auth_access_token", accessToken);
    localStorage.setItem("auth_refresh_token", refreshToken);

    // Update GraphQL client with new token
    graphqlClient.setAuthToken(accessToken);
  }

  /**
   * Remove os tokens do localStorage
   */
  private clearTokens(): void {
    localStorage.removeItem("auth_access_token");
    localStorage.removeItem("auth_refresh_token");
  }
}

// ============================================================================
// Export
// ============================================================================

/**
 * Instância do serviço de autenticação
 */
export const authApi = new AuthApiServiceImpl();

/**
 * Função para criar uma nova instância do serviço
 */
export const createAuthApi = (): AuthApiService => {
  return new AuthApiServiceImpl();
};
