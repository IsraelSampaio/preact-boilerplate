/**
 * Tipos utilitários compartilhados
 */

// Tipos de status genéricos
export type LoadingStatus = "idle" | "loading" | "success" | "error";

export type SortOrder = "asc" | "desc";

export type SortBy = "name" | "id" | "createdAt" | "updatedAt";

// Tipos de erro genéricos
export interface BaseError {
  message: string;
  code?: string;
  timestamp?: string;
}

export interface ApiError extends BaseError {
  status?: number;
  details?: Record<string, unknown>;
}

// Tipos de paginação
export interface PaginationParams {
  page?: number;
  pageSize?: number;
  offset?: number;
  limit?: number;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// Tipos de filtros genéricos
export interface BaseFilters {
  search?: string;
  sortBy?: SortBy;
  sortOrder?: SortOrder;
}

// Tipos de estado genérico
export interface BaseState<T = unknown> {
  data: T | null;
  loading: LoadingStatus;
  error: string | null;
  lastUpdated?: string;
}

// Tipos de ação genérica
export interface BaseAction<T = unknown> {
  type: string;
  payload?: T;
  meta?: Record<string, unknown>;
}

// Tipos de hook genérico
export interface UseAsyncResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  execute: (...args: unknown[]) => Promise<T>;
  reset: () => void;
}

// Tipos de componente genérico
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
  testId?: string;
}

// Tipos de evento genérico
export interface BaseEvent {
  type: string;
  timestamp: string;
  source?: string;
  metadata?: Record<string, unknown>;
}

// Tipos de configuração
export interface AppConfig {
  apiUrl: string;
  environment: "development" | "staging" | "production";
  version: string;
  features: Record<string, boolean>;
}

// Tipos de tema
export type ThemeMode = "light" | "dark" | "system";

export interface ThemeConfig {
  mode: ThemeMode;
  primaryColor: string;
  secondaryColor: string;
  customColors?: Record<string, string>;
}

// Tipos de localização
export type Locale = "pt-BR" | "en-US";

export interface LocaleConfig {
  current: Locale;
  fallback: Locale;
  available: Locale[];
}

// Tipos de storage
export interface StorageItem<T = unknown> {
  key: string;
  value: T;
  expiresAt?: string;
  createdAt: string;
}

// Tipos de validação
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// Tipos de formatação
export interface DateFormatOptions {
  locale?: Locale;
  format?: "short" | "medium" | "long" | "full";
  timezone?: string;
}

export interface NumberFormatOptions {
  locale?: Locale;
  style?: "decimal" | "currency" | "percent";
  currency?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

// Tipos de utilitários
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type NonNullable<T> = T extends null | undefined ? never : T;

// Tipos de função
export type AsyncFunction<T = unknown, R = unknown> = (arg: T) => Promise<R>;

export type EventHandler<T = Event> = (event: T) => void;

export type ChangeHandler<T = string> = (value: T) => void;

// Tipos de ID
export type ID = string | number;

export interface WithId {
  id: ID;
}

export interface WithTimestamps {
  createdAt: string;
  updatedAt: string;
}

// Tipos de referência
export interface Reference<T = ID> {
  id: T;
  name?: string;
  slug?: string;
}

// Tipos de metadados
export interface Metadata {
  title?: string;
  description?: string;
  keywords?: string[];
  author?: string;
  version?: string;
  lastModified?: string;
}
