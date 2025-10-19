/**
 * Implementação do cliente HTTP usando Axios
 */

import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from "axios";
import type { HttpService, HttpRequestConfig, HttpResponse, ApiError } from "../types/api";

export class AxiosHttpService implements HttpService {
  private client: AxiosInstance;
  private baseURL: string;
  private defaultHeaders: Record<string, string> = {};
  private authToken: string | null = null;
  private requestInterceptor?: (config: HttpRequestConfig) => HttpRequestConfig | Promise<HttpRequestConfig>;
  private responseInterceptor?: <T>(response: HttpResponse<T>) => HttpResponse<T> | Promise<HttpResponse<T>>;
  private errorInterceptor?: (error: ApiError) => Promise<never>;

  constructor(baseURL: string = "", timeout: number = 10000) {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL,
      timeout,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Apply default headers
        Object.assign(config.headers, this.defaultHeaders);

        // Apply auth token
        if (this.authToken) {
          config.headers.Authorization = `Bearer ${this.authToken}`;
        }

        // Apply custom request interceptor
        if (this.requestInterceptor) {
          const httpConfig: HttpRequestConfig = {
            method: config.method?.toUpperCase() as any,
            url: config.url || "",
            headers: config.headers as Record<string, string>,
            params: config.params,
            data: config.data,
            timeout: config.timeout,
            withCredentials: config.withCredentials,
          };

          return this.requestInterceptor(httpConfig) as any;
        }

        return config;
      },
      (error) => Promise.reject(this.transformError(error))
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        const httpResponse: HttpResponse = {
          data: response.data,
          status: response.status as any,
          statusText: response.statusText,
          headers: response.headers as Record<string, string>,
          config: {
            method: response.config.method?.toUpperCase() as any,
            url: response.config.url || "",
            headers: response.config.headers as Record<string, string>,
            params: response.config.params,
            data: response.config.data,
            timeout: response.config.timeout,
            withCredentials: response.config.withCredentials,
          },
        };

        if (this.responseInterceptor) {
          return this.responseInterceptor(httpResponse) as any;
        }

        return response;
      },
      (error) => {
        const apiError = this.transformError(error);

        if (this.errorInterceptor) {
          return this.errorInterceptor(apiError);
        }

        return Promise.reject(apiError);
      }
    );
  }

  private transformError(error: any): ApiError {
    if (error.response) {
      // Server responded with error status
      return {
        message: error.response.data?.message || error.message || "Server error",
        code: error.response.data?.code || `HTTP_${error.response.status}`,
        status: error.response.status,
        timestamp: new Date().toISOString(),
        details: error.response.data,
      };
    } else if (error.request) {
      // Request was made but no response received
      return {
        message: "Network error - no response received",
        code: "NETWORK_ERROR",
        timestamp: new Date().toISOString(),
        details: { request: error.request },
      };
    } else {
      // Something else happened
      return {
        message: error.message || "Unknown error",
        code: "UNKNOWN_ERROR",
        timestamp: new Date().toISOString(),
        details: { originalError: error },
      };
    }
  }

  async get<T = unknown>(url: string, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>> {
    const response = await this.client.get<T>(url, this.transformConfig(config));
    return this.transformResponse(response);
  }

  async post<T = unknown>(url: string, data?: unknown, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>> {
    const response = await this.client.post<T>(url, data, this.transformConfig(config));
    return this.transformResponse(response);
  }

  async put<T = unknown>(url: string, data?: unknown, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>> {
    const response = await this.client.put<T>(url, data, this.transformConfig(config));
    return this.transformResponse(response);
  }

  async patch<T = unknown>(url: string, data?: unknown, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>> {
    const response = await this.client.patch<T>(url, data, this.transformConfig(config));
    return this.transformResponse(response);
  }

  async delete<T = unknown>(url: string, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>> {
    const response = await this.client.delete<T>(url, this.transformConfig(config));
    return this.transformResponse(response);
  }

  setBaseURL(url: string): void {
    this.baseURL = url;
    this.client.defaults.baseURL = url;
  }

  setDefaultHeaders(headers: Record<string, string>): void {
    this.defaultHeaders = { ...this.defaultHeaders, ...headers };
  }

  setAuthToken(token: string): void {
    this.authToken = token;
  }

  clearAuthToken(): void {
    this.authToken = null;
  }

  setRequestInterceptor(interceptor: (config: HttpRequestConfig) => HttpRequestConfig | Promise<HttpRequestConfig>): void {
    this.requestInterceptor = interceptor;
  }

  setResponseInterceptor(interceptor: <T>(response: HttpResponse<T>) => HttpResponse<T> | Promise<HttpResponse<T>>): void {
    this.responseInterceptor = interceptor;
  }

  setErrorInterceptor(interceptor: (error: ApiError) => Promise<never>): void {
    this.errorInterceptor = interceptor;
  }

  private transformConfig(config?: Partial<HttpRequestConfig>): AxiosRequestConfig {
    if (!config) return {};

    return {
      method: config.method?.toLowerCase(),
      url: config.url,
      headers: config.headers,
      params: config.params,
      data: config.data,
      timeout: config.timeout,
      withCredentials: config.withCredentials,
    };
  }

  private transformResponse<T>(response: AxiosResponse<T>): HttpResponse<T> {
    return {
      data: response.data,
      status: response.status as any,
      statusText: response.statusText,
      headers: response.headers as Record<string, string>,
      config: {
        method: response.config.method?.toUpperCase() as any,
        url: response.config.url || "",
        headers: response.config.headers as Record<string, string>,
        params: response.config.params,
        data: response.config.data,
        timeout: response.config.timeout,
        withCredentials: response.config.withCredentials,
      },
    };
  }
}

// Instância padrão do serviço HTTP
export const httpService = new AxiosHttpService();

// Export da interface para uso em outros lugares
export type { HttpService };
