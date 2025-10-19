/**
 * State types para autenticação
 */

export type {
  AuthState,
  AuthActions,
  AuthSelectors,
  LoginThunkArgs,
  RegisterThunkArgs,
  LogoutThunkArgs,
  RefreshTokenThunkArgs,
} from "./authState";

export {
  initialAuthState,
  isAuthenticated,
  isAdmin,
  isModerator,
  getUserName,
  hasError,
  isLoading,
} from "./authState";
