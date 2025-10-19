/**
 * Re-exports de todos os tipos compartilhados
 */

// Tipos comuns
export * from "./common";

// Tipos de API
export * from "./api";

// Tipos de estado
export * from "./state";

// Tipos específicos do shared
export interface SharedState {
  ui: import("./state").UIState;
  app: import("./state").AppState;
  cache: import("./state").CacheState;
  settings: import("./state").SettingsState;
  error: import("./state").ErrorState;
  loading: import("./state").LoadingState;
  toast: import("./state").ToastState;
}

// Tipos de hooks compartilhados
export interface UseThemeResult {
  theme: import("./state").UIState["theme"];
  toggleTheme: () => void;
  setTheme: (mode: "light" | "dark" | "system") => void;
}

export interface UseNotificationResult {
  notifications: import("./state").NotificationItem[];
  unreadCount: number;
  addNotification: (notification: Omit<import("./state").NotificationItem, "id" | "timestamp">) => void;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

export interface UseModalResult {
  activeModals: string[];
  openModal: (config: import("./state").ModalConfig) => void;
  closeModal: (id: string) => void;
  closeAllModals: () => void;
  isModalOpen: (id: string) => boolean;
}

export interface UseFormResult<T = Record<string, unknown>> {
  values: T;
  errors: Record<keyof T, string>;
  touched: Record<keyof T, boolean>;
  isSubmitting: boolean;
  isValid: boolean;
  isDirty: boolean;
  setValue: <K extends keyof T>(field: K, value: T[K]) => void;
  setError: <K extends keyof T>(field: K, error: string) => void;
  setTouched: <K extends keyof T>(field: K, touched: boolean) => void;
  handleSubmit: (onSubmit: (values: T) => void | Promise<void>) => (event?: Event) => void;
  reset: () => void;
  validate: () => boolean;
}

export interface UseListResult<T = unknown> {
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
  loading: import("./common").LoadingStatus;
  error: string | null;
  setItems: (items: T[]) => void;
  addItem: (item: T) => void;
  updateItem: (index: number, item: T) => void;
  removeItem: (index: number) => void;
  selectItem: (item: T) => void;
  deselectItem: (item: T) => void;
  toggleSelection: (item: T) => void;
  selectAll: () => void;
  deselectAll: () => void;
  setFilter: (key: string, value: unknown) => void;
  clearFilters: () => void;
  setSorting: (field: string, direction: "asc" | "desc") => void;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  refresh: () => Promise<void>;
}

export interface UseSearchResult {
  query: string;
  results: unknown[];
  suggestions: string[];
  history: string[];
  filters: Record<string, unknown>;
  isSearching: boolean;
  hasSearched: boolean;
  setQuery: (query: string) => void;
  search: (query?: string) => Promise<void>;
  clearResults: () => void;
  addToHistory: (query: string) => void;
  clearHistory: () => void;
  setFilter: (key: string, value: unknown) => void;
  clearFilters: () => void;
}

export interface UseAsyncResult<T = unknown, P = unknown> {
  data: T | null;
  loading: boolean;
  error: string | null;
  execute: (params?: P) => Promise<T>;
  reset: () => void;
  retry: () => Promise<T>;
}

export interface UseLocalStorageResult<T = unknown> {
  value: T | null;
  setValue: (value: T) => void;
  removeValue: () => void;
  isLoaded: boolean;
}

export interface UseSessionStorageResult<T = unknown> {
  value: T | null;
  setValue: (value: T) => void;
  removeValue: () => void;
  isLoaded: boolean;
}

export interface UseDebounceResult<T = unknown> {
  debouncedValue: T;
  isDebouncing: boolean;
}

export interface UseThrottleResult<T = unknown> {
  throttledValue: T;
  isThrottling: boolean;
}

export interface UseIntervalResult {
  isActive: boolean;
  start: () => void;
  stop: () => void;
  reset: () => void;
}

export interface UseTimeoutResult {
  isActive: boolean;
  start: () => void;
  stop: () => void;
  reset: () => void;
}

export interface UsePreviousResult<T = unknown> {
  previousValue: T | undefined;
  currentValue: T;
}

export interface UseToggleResult {
  value: boolean;
  toggle: () => void;
  setTrue: () => void;
  setFalse: () => void;
}

export interface UseCounterResult {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setCount: (count: number) => void;
}

export interface UseBooleanResult {
  value: boolean;
  setValue: (value: boolean) => void;
  toggle: () => void;
  setTrue: () => void;
  setFalse: () => void;
}

export interface UseArrayResult<T = unknown> {
  array: T[];
  setArray: (array: T[]) => void;
  push: (item: T) => void;
  pop: () => T | undefined;
  shift: () => T | undefined;
  unshift: (item: T) => void;
  insert: (index: number, item: T) => void;
  remove: (index: number) => void;
  update: (index: number, item: T) => void;
  clear: () => void;
  reset: () => void;
}

export interface UseObjectResult<T = Record<string, unknown>> {
  object: T;
  setObject: (object: T) => void;
  setValue: <K extends keyof T>(key: K, value: T[K]) => void;
  removeKey: (key: keyof T) => void;
  clear: () => void;
  reset: () => void;
}

// Tipos de serviços compartilhados
export interface SharedServices {
  http: import("./api").HttpClient;
  cache: CacheService;
  storage: StorageService;
  analytics: AnalyticsService;
  monitoring: MonitoringService;
}

export interface CacheService {
  get<T = unknown>(key: string): T | null;
  set<T = unknown>(key: string, value: T, ttl?: number): void;
  remove(key: string): void;
  clear(): void;
  has(key: string): boolean;
  keys(): string[];
  size(): number;
}

export interface StorageService {
  get<T = unknown>(key: string): T | null;
  set<T = unknown>(key: string, value: T): void;
  remove(key: string): void;
  clear(): void;
  keys(): string[];
  size(): number;
}

export interface AnalyticsService {
  track(event: string, properties?: Record<string, unknown>): void;
  identify(userId: string, traits?: Record<string, unknown>): void;
  page(name: string, properties?: Record<string, unknown>): void;
  group(groupId: string, traits?: Record<string, unknown>): void;
  alias(alias: string): void;
  reset(): void;
}

export interface MonitoringService {
  log(level: "debug" | "info" | "warn" | "error", message: string, context?: Record<string, unknown>): void;
  measure(name: string, value: number, tags?: Record<string, string>): void;
  increment(name: string, value?: number, tags?: Record<string, string>): void;
  setGauge(name: string, value: number, tags?: Record<string, string>): void;
  recordError(error: Error, context?: Record<string, unknown>): void;
  recordPerformance(name: string, duration: number, tags?: Record<string, string>): void;
}
