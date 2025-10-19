/**
 * API types para autenticação
 */

export type {
  // Login
  LoginMutationVariables,
  LoginMutationResponse,

  // Register
  RegisterMutationVariables,
  RegisterMutationResponse,

  // Logout
  LogoutMutationVariables,
  LogoutMutationResponse,

  // Refresh Token
  RefreshTokenMutationVariables,
  RefreshTokenMutationResponse,

  // Reset Password
  ResetPasswordMutationVariables,
  ResetPasswordMutationResponse,

  // New Password
  NewPasswordMutationVariables,
  NewPasswordMutationResponse,

  // Verify Email
  VerifyEmailMutationVariables,
  VerifyEmailMutationResponse,

  // Queries
  CurrentUserQueryVariables,
  CurrentUserQueryResponse,
  VerifySessionQueryVariables,
  VerifySessionQueryResponse,

  // Errors
  AuthApiError,
  AuthErrorCode,

  // Service
  AuthApiService,
} from "./auth";
