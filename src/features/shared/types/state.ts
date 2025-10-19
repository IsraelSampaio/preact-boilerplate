/**
 * Tipos de estado compartilhados
 */

import type { LoadingStatus, BaseError } from "./common";

// Tipos de estado de UI
export interface UIState {
  theme: {
    mode: "light" | "dark" | "system";
    primaryColor: string;
    secondaryColor: string;
  };
  sidebar: {
    isOpen: boolean;
    isCollapsed: boolean;
  };
  notifications: {
    items: NotificationItem[];
    unreadCount: number;
  };
  modals: {
    activeModals: string[];
    modalData: Record<string, unknown>;
  };
  loading: {
    global: boolean;
    operations: Record<string, boolean>;
  };
  errors: {
    global: string | null;
    fieldErrors: Record<string, string>;
  };
}

// Tipos de notificação
export interface NotificationItem {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actions?: NotificationAction[];
  autoClose?: boolean;
  duration?: number;
}

export interface NotificationAction {
  label: string;
  action: () => void;
  variant?: "primary" | "secondary" | "danger";
}

// Tipos de modal
export interface ModalConfig {
  id: string;
  component: string;
  props?: Record<string, unknown>;
  size?: "small" | "medium" | "large" | "fullscreen";
  closable?: boolean;
  backdrop?: boolean;
}

// Tipos de estado de aplicação
export interface AppState {
  isInitialized: boolean;
  isOnline: boolean;
  version: string;
  environment: "development" | "staging" | "production";
  features: Record<string, boolean>;
  config: AppConfig;
  lastActivity: string;
  sessionTimeout: number;
}

export interface AppConfig {
  apiUrl: string;
  wsUrl?: string;
  uploadUrl?: string;
  cdnUrl?: string;
  analytics?: {
    enabled: boolean;
    trackingId?: string;
  };
  monitoring?: {
    enabled: boolean;
    endpoint?: string;
  };
}

// Tipos de estado de cache
export interface CacheState {
  items: Record<string, CacheItem>;
  lastCleanup: string;
  maxSize: number;
  ttl: number;
}

export interface CacheItem {
  data: unknown;
  timestamp: number;
  ttl: number;
  accessCount: number;
  lastAccessed: number;
}

// Tipos de estado de formulário
export interface FormState<T = Record<string, unknown>> {
  values: T;
  errors: Record<keyof T, string>;
  touched: Record<keyof T, boolean>;
  isSubmitting: boolean;
  isValid: boolean;
  isDirty: boolean;
  submitCount: number;
}

// Tipos de estado de lista
export interface ListState<T = unknown> {
  items: T[];
  selectedItems: T[];
  filters: Record<string, unknown>;
  sorting: {
    field: string;
    direction: "asc" | "desc";
  };
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
  loading: LoadingStatus;
  error: string | null;
}

// Tipos de estado de busca
export interface SearchState {
  query: string;
  results: unknown[];
  suggestions: string[];
  history: string[];
  filters: Record<string, unknown>;
  isSearching: boolean;
  hasSearched: boolean;
  lastSearchTime?: string;
}

// Tipos de estado de navegação
export interface NavigationState {
  currentRoute: string;
  previousRoute?: string;
  history: string[];
  breadcrumbs: BreadcrumbItem[];
  canGoBack: boolean;
  canGoForward: boolean;
}

export interface BreadcrumbItem {
  label: string;
  path: string;
  icon?: string;
}

// Tipos de estado de permissões
export interface PermissionState {
  userPermissions: string[];
  rolePermissions: Record<string, string[]>;
  resourcePermissions: Record<string, Record<string, string[]>>;
  isChecking: boolean;
  lastChecked: string;
}

// Tipos de estado de sessão
export interface SessionState {
  isActive: boolean;
  startTime: string;
  lastActivity: string;
  timeout: number;
  warnings: number;
  isExpired: boolean;
}

// Tipos de estado de conectividade
export interface ConnectivityState {
  isOnline: boolean;
  connectionType?: "wifi" | "cellular" | "ethernet" | "unknown";
  speed?: "slow" | "medium" | "fast";
  lastOnlineTime?: string;
  lastOfflineTime?: string;
  retryCount: number;
}

// Tipos de estado de performance
export interface PerformanceState {
  metrics: {
    pageLoadTime: number;
    apiResponseTime: Record<string, number>;
    renderTime: Record<string, number>;
    memoryUsage: number;
    cpuUsage: number;
  };
  thresholds: {
    slowApiThreshold: number;
    slowRenderThreshold: number;
    memoryThreshold: number;
  };
  alerts: PerformanceAlert[];
}

export interface PerformanceAlert {
  id: string;
  type: "slow_api" | "slow_render" | "high_memory" | "error_rate";
  message: string;
  timestamp: string;
  severity: "low" | "medium" | "high" | "critical";
  resolved: boolean;
}

// Tipos de estado de analytics
export interface AnalyticsState {
  events: AnalyticsEvent[];
  userProperties: Record<string, unknown>;
  sessionProperties: Record<string, unknown>;
  isEnabled: boolean;
  consentGiven: boolean;
}

export interface AnalyticsEvent {
  id: string;
  name: string;
  properties: Record<string, unknown>;
  timestamp: string;
  userId?: string;
  sessionId: string;
}

// Tipos de estado de configuração
export interface SettingsState {
  user: UserSettings;
  app: AppSettings;
  privacy: PrivacySettings;
  accessibility: AccessibilitySettings;
  lastUpdated: string;
}

export interface UserSettings {
  language: string;
  timezone: string;
  dateFormat: string;
  numberFormat: string;
  currency: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}

export interface AppSettings {
  theme: string;
  layout: string;
  animations: boolean;
  sounds: boolean;
  autoSave: boolean;
  autoSync: boolean;
}

export interface PrivacySettings {
  analytics: boolean;
  crashReporting: boolean;
  personalizedAds: boolean;
  dataSharing: boolean;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  screenReader: boolean;
  keyboardNavigation: boolean;
  reducedMotion: boolean;
}

// Tipos de estado de erro global
export interface ErrorState {
  global: GlobalError | null;
  fieldErrors: Record<string, FieldError>;
  networkErrors: NetworkError[];
  lastErrorTime?: string;
}

export interface GlobalError extends BaseError {
  id: string;
  type: "application" | "network" | "validation" | "authorization";
  context?: Record<string, unknown>;
  stack?: string;
  timestamp: string;
  resolved: boolean;
}

export interface FieldError extends BaseError {
  field: string;
  value?: unknown;
  rule?: string;
}

export interface NetworkError extends BaseError {
  url: string;
  method: string;
  status?: number;
  retryCount: number;
  lastRetry?: string;
}

// Tipos de estado de loading global
export interface LoadingState {
  global: boolean;
  operations: Record<string, boolean>;
  progress: Record<string, number>;
  messages: Record<string, string>;
}

// Tipos de estado de toast/notificação
export interface ToastState {
  items: ToastItem[];
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "top-center" | "bottom-center";
  maxItems: number;
}

export interface ToastItem {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title?: string;
  message: string;
  duration?: number;
  actions?: ToastAction[];
  timestamp: string;
}

export interface ToastAction {
  label: string;
  action: () => void;
  variant?: "primary" | "secondary" | "danger";
}
