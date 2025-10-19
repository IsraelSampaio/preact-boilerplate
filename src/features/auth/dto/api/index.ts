/**
 * DTOs da API para a feature Auth
 * Contém DTOs relacionados à comunicação de autenticação
 */

interface ApiErrorData {
  message?: string;
  status?: number;
  code?: string;
}

interface LoginResponseData {
  token?: string;
  refreshToken?: string;
  user?: any;
  expiresIn?: number;
}

interface LoginRequestData {
  email?: string;
  password?: string;
  rememberMe?: boolean;
}

/**
 * DTO para erro da API
 */
export class ApiErrorDTO {
  message: string;
  status: number;
  code: string;
  timestamp: string;

  constructor(error: ApiErrorData) {
    this.message = error.message || "Erro desconhecido";
    this.status = error.status || 500;
    this.code = error.code || "UNKNOWN_ERROR";
    this.timestamp = new Date().toISOString();
  }

  toInternal() {
    return {
      message: this.message,
      status: this.status,
      code: this.code,
      timestamp: this.timestamp,
    };
  }
}

/**
 * DTO para resposta de login da API
 */
export class LoginResponseDTO {
  token: string;
  refreshToken: string;
  user: any;
  expiresIn: number;

  constructor(data: LoginResponseData) {
    this.token = data.token || "";
    this.refreshToken = data.refreshToken || "";
    this.user = data.user || null;
    this.expiresIn = data.expiresIn || 3600;
  }

  toInternal() {
    return {
      token: this.token,
      refreshToken: this.refreshToken,
      user: this.user,
      expiresIn: this.expiresIn,
    };
  }
}

/**
 * DTO para dados de login enviados para API
 */
export class LoginRequestDTO {
  email: string;
  password: string;
  rememberMe: boolean;

  constructor(data: LoginRequestData) {
    this.email = data.email || "";
    this.password = data.password || ""; // gitleaks:allow
    this.rememberMe = data.rememberMe || false;
  }

  toApiFormat() {
    return {
      email: this.email,
      password: this.password,
      remember_me: this.rememberMe,
    };
  }
}
