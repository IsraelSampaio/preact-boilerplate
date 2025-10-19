/**
 * Interface do cliente HTTP
 */

import type { HttpClient, HttpRequestConfig, HttpResponse, ApiError } from "../types/api";

export interface HttpService extends HttpClient {
  setBaseURL(url: string): void;
  setDefaultHeaders(headers: Record<string, string>): void;
  setAuthToken(token: string): void;
  clearAuthToken(): void;
  setRequestInterceptor(interceptor: (config: HttpRequestConfig) => HttpRequestConfig | Promise<HttpRequestConfig>): void;
  setResponseInterceptor(interceptor: <T>(response: HttpResponse<T>) => HttpResponse<T> | Promise<HttpResponse<T>>): void;
  setErrorInterceptor(interceptor: (error: ApiError) => Promise<never>): void;
}
