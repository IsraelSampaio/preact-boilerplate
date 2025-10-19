/**
 * Tipos de API compartilhados
 */

import type { ApiError, PaginationParams, PaginatedResponse } from "./common";

// Tipos de HTTP
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type HttpStatus =
  | 200 | 201 | 204
  | 400 | 401 | 403 | 404 | 422 | 429
  | 500 | 502 | 503 | 504;

// Tipos de request
export interface HttpRequestConfig {
  method: HttpMethod;
  url: string;
  headers?: Record<string, string>;
  params?: Record<string, unknown>;
  data?: unknown;
  timeout?: number;
  withCredentials?: boolean;
}

// Tipos de response
export interface HttpResponse<T = unknown> {
  data: T;
  status: HttpStatus;
  statusText: string;
  headers: Record<string, string>;
  config: HttpRequestConfig;
}

// Tipos de cliente HTTP
export interface HttpClient {
  get<T = unknown>(url: string, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
  post<T = unknown>(url: string, data?: unknown, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
  put<T = unknown>(url: string, data?: unknown, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
  patch<T = unknown>(url: string, data?: unknown, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
  delete<T = unknown>(url: string, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
}

// Interface do serviço HTTP
export interface HttpService extends HttpClient {
  setBaseURL(url: string): void;
  setDefaultHeaders(headers: Record<string, string>): void;
  setAuthToken(token: string): void;
  clearAuthToken(): void;
  setRequestInterceptor(interceptor: (config: HttpRequestConfig) => HttpRequestConfig | Promise<HttpRequestConfig>): void;
  setResponseInterceptor(interceptor: <T>(response: HttpResponse<T>) => HttpResponse<T> | Promise<HttpResponse<T>>): void;
  setErrorInterceptor(interceptor: (error: ApiError) => Promise<never>): void;
}

// Tipos de interceptors
export interface RequestInterceptor {
  onRequest?: (config: HttpRequestConfig) => HttpRequestConfig | Promise<HttpRequestConfig>;
  onRequestError?: (error: ApiError) => Promise<never>;
}

export interface ResponseInterceptor {
  onResponse?: <T>(response: HttpResponse<T>) => HttpResponse<T> | Promise<HttpResponse<T>>;
  onResponseError?: (error: ApiError) => Promise<never>;
}

// Tipos de API genérica
export interface ApiClient {
  http: HttpClient;
  requestInterceptors: RequestInterceptor[];
  responseInterceptors: ResponseInterceptor[];

  addRequestInterceptor(interceptor: RequestInterceptor): void;
  addResponseInterceptor(interceptor: ResponseInterceptor): void;
  removeRequestInterceptor(interceptor: RequestInterceptor): void;
  removeResponseInterceptor(interceptor: ResponseInterceptor): void;
}

// Tipos de endpoint
export interface ApiEndpoint {
  path: string;
  method: HttpMethod;
  requiresAuth?: boolean;
  timeout?: number;
}

// Tipos de API response genérica
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: {
    timestamp: string;
    requestId?: string;
    version?: string;
  };
}

// Tipos de API com paginação
export interface PaginatedApiResponse<T = unknown> extends ApiResponse<PaginatedResponse<T>> {
  data: PaginatedResponse<T>;
}

// Tipos de cache
export interface CacheConfig {
  ttl: number; // Time to live in seconds
  key: string;
  version?: string;
}

export interface CacheEntry<T = unknown> {
  data: T;
  timestamp: number;
  ttl: number;
  version?: string;
}

// Tipos de retry
export interface RetryConfig {
  maxRetries: number;
  retryDelay: number;
  retryCondition?: (error: ApiError) => boolean;
}

// Tipos de timeout
export interface TimeoutConfig {
  request: number;
  response: number;
}

// Tipos de autenticação
export interface AuthConfig {
  token?: string;
  refreshToken?: string;
  tokenType?: "Bearer" | "Basic";
  expiresAt?: string;
}

// Tipos de rate limiting
export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
  skipSuccessfulRequests?: boolean;
}

export interface RateLimitInfo {
  limit: number;
  remaining: number;
  reset: number;
  retryAfter?: number;
}

// Tipos de GraphQL
export interface GraphQLRequest {
  query: string;
  variables?: Record<string, unknown>;
  operationName?: string;
}

export interface GraphQLResponse<T = unknown> {
  data?: T;
  errors?: Array<{
    message: string;
    locations?: Array<{
      line: number;
      column: number;
    }>;
    path?: string[];
    extensions?: Record<string, unknown>;
  }>;
  extensions?: Record<string, unknown>;
}

export interface GraphQLClient {
  request<T = unknown>(request: GraphQLRequest): Promise<GraphQLResponse<T>>;
  setHeaders(headers: Record<string, string>): void;
  setEndpoint(endpoint: string): void;
}

// Tipos de WebSocket
export interface WebSocketConfig {
  url: string;
  protocols?: string[];
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

export interface WebSocketMessage<T = unknown> {
  type: string;
  payload: T;
  timestamp: string;
  id?: string;
}

export interface WebSocketClient {
  connect(): Promise<void>;
  disconnect(): void;
  send<T = unknown>(message: WebSocketMessage<T>): void;
  subscribe<T = unknown>(type: string, handler: (message: WebSocketMessage<T>) => void): void;
  unsubscribe(type: string): void;
  isConnected(): boolean;
}

// Tipos de upload
export interface UploadConfig {
  maxFileSize: number;
  allowedTypes: string[];
  chunkSize?: number;
  concurrentUploads?: number;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
  metadata?: Record<string, unknown>;
}

// Tipos de download
export interface DownloadConfig {
  filename?: string;
  mimeType?: string;
  progress?: (progress: UploadProgress) => void;
}

// Tipos de streaming
export interface StreamConfig {
  bufferSize?: number;
  onData?: (chunk: unknown) => void;
  onEnd?: () => void;
  onError?: (error: ApiError) => void;
}

// Tipos de monitoramento
export interface ApiMetrics {
  requestCount: number;
  successCount: number;
  errorCount: number;
  averageResponseTime: number;
  lastRequestTime?: string;
}

export interface ApiHealth {
  status: "healthy" | "degraded" | "unhealthy";
  uptime: number;
  metrics: ApiMetrics;
  dependencies?: Record<string, ApiHealth>;
}
