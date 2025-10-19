/**
 * Redux Slice para gerenciamento da UI
 */

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { UIState } from "../types/state";

/**
 * Estado inicial da UI
 */
const initialState: UIState = {
  theme: {
    mode: "light",
    primaryColor: "#1976d2",
    secondaryColor: "#dc004e",
  },
  sidebar: {
    isOpen: false,
    isCollapsed: false,
  },
  notifications: {
    items: [],
    unreadCount: 0,
  },
  modals: {
    activeModals: [],
    modalData: {},
  },
  loading: {
    global: false,
    operations: {},
  },
  errors: {
    global: null,
    fieldErrors: {},
  },
};

/**
 * Slice da UI
 */
export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // ========================================================================
    // Sidebar
    // ========================================================================
    toggleSidebar: (state) => {
      state.sidebar.isOpen = !state.sidebar.isOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebar.isOpen = action.payload;
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebar.isCollapsed = action.payload;
    },

    // ========================================================================
    // Theme
    // ========================================================================
    setTheme: (state, action: PayloadAction<UIState["theme"]>) => {
      state.theme = action.payload;
    },
    setThemeMode: (state, action: PayloadAction<"light" | "dark" | "system">) => {
      state.theme.mode = action.payload;
    },
    toggleTheme: (state) => {
      state.theme.mode = state.theme.mode === "light" ? "dark" : "light";
    },

    // ========================================================================
    // Loading
    // ========================================================================
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.global = action.payload;
    },
    setOperationLoading: (state, action: PayloadAction<{ operation: string; loading: boolean }>) => {
      state.loading.operations[action.payload.operation] = action.payload.loading;
    },

    // ========================================================================
    // Notifications
    // ========================================================================
    addNotification: (
      state,
      action: PayloadAction<
        Omit<UIState["notifications"]["items"][number], "id" | "timestamp" | "read">
      >
    ) => {
      const notification = {
        ...action.payload,
        id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
        read: false,
      };
      state.notifications.items.push(notification);
      state.notifications.unreadCount += 1;
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.items.find(n => n.id === action.payload);
      if (notification && !notification.read) {
        state.notifications.unreadCount -= 1;
      }
      state.notifications.items = state.notifications.items.filter(
        (notif) => notif.id !== action.payload
      );
    },
    markNotificationAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.items.find(n => n.id === action.payload);
      if (notification && !notification.read) {
        notification.read = true;
        state.notifications.unreadCount -= 1;
      }
    },
    markAllNotificationsAsRead: (state) => {
      state.notifications.items.forEach(notification => {
        notification.read = true;
      });
      state.notifications.unreadCount = 0;
    },
    clearNotifications: (state) => {
      state.notifications.items = [];
      state.notifications.unreadCount = 0;
    },

    // ========================================================================
    // Modals
    // ========================================================================
    openModal: (state, action: PayloadAction<{ id: string; data?: unknown }>) => {
      if (!state.modals.activeModals.includes(action.payload.id)) {
        state.modals.activeModals.push(action.payload.id);
        if (action.payload.data) {
          state.modals.modalData[action.payload.id] = action.payload.data;
        }
      }
    },
    closeModal: (state, action: PayloadAction<string>) => {
      state.modals.activeModals = state.modals.activeModals.filter(id => id !== action.payload);
      delete state.modals.modalData[action.payload];
    },
    closeAllModals: (state) => {
      state.modals.activeModals = [];
      state.modals.modalData = {};
    },

    // ========================================================================
    // Error
    // ========================================================================
    setGlobalError: (state, action: PayloadAction<string | null>) => {
      state.errors.global = action.payload;
    },
    setFieldError: (state, action: PayloadAction<{ field: string; error: string }>) => {
      state.errors.fieldErrors[action.payload.field] = action.payload.error;
    },
    clearFieldError: (state, action: PayloadAction<string>) => {
      delete state.errors.fieldErrors[action.payload];
    },
    clearAllFieldErrors: (state) => {
      state.errors.fieldErrors = {};
    },
    clearGlobalError: (state) => {
      state.errors.global = null;
    },
  },
});

/**
 * Actions exportadas
 */
export const {
  toggleSidebar,
  setSidebarOpen,
  setSidebarCollapsed,
  setTheme,
  setThemeMode,
  toggleTheme,
  setGlobalLoading,
  setOperationLoading,
  addNotification,
  removeNotification,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  clearNotifications,
  openModal,
  closeModal,
  closeAllModals,
  setGlobalError,
  setFieldError,
  clearFieldError,
  clearAllFieldErrors,
  clearGlobalError,
} = uiSlice.actions;

/**
 * Reducer padrão
 */
export default uiSlice.reducer;
