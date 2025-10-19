/**
 * Tipos de domínio para usuário
 */

// Tipos de ID
export type UserId = string;

// Tipos de role
export type UserRole = "admin" | "moderator" | "user";

// Tipos de status
export type UserStatus = "active" | "inactive" | "suspended" | "pending";

// Interface principal do usuário
export interface User {
  id: UserId;
  email: string;
  name: string;
  avatar?: string | null;
  role: UserRole;
  status: UserStatus;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string | null;
  preferences?: UserPreferences;
  profile?: UserProfile;
}

// Preferências do usuário
export interface UserPreferences {
  language: string;
  timezone: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  privacy: {
    profileVisibility: "public" | "private" | "friends";
    showEmail: boolean;
    showLastLogin: boolean;
  };
  theme: {
    mode: "light" | "dark" | "system";
    primaryColor: string;
    secondaryColor: string;
  };
}

// Perfil do usuário
export interface UserProfile {
  bio?: string;
  location?: string;
  website?: string;
  socialLinks?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
  };
  avatar?: {
    url: string;
    alt: string;
  };
}

// Tipos de criação de usuário
export interface CreateUserRequest {
  email: string;
  name: string;
  password: string;
  role?: UserRole;
  preferences?: Partial<UserPreferences>;
}

// Tipos de atualização de usuário
export interface UpdateUserRequest {
  name?: string;
  avatar?: string;
  preferences?: Partial<UserPreferences>;
  profile?: Partial<UserProfile>;
}

// Tipos de busca de usuário
export interface UserFilters {
  role?: UserRole;
  status?: UserStatus;
  emailVerified?: boolean;
  search?: string;
  createdAfter?: string;
  createdBefore?: string;
}

// Tipos de ordenação de usuário
export interface UserSorting {
  field: "name" | "email" | "createdAt" | "lastLogin" | "role";
  direction: "asc" | "desc";
}

// Tipos de estatísticas do usuário
export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  newUsersThisMonth: number;
  usersByRole: Record<UserRole, number>;
  usersByStatus: Record<UserStatus, number>;
}

// Tipos de validação de usuário
export interface UserValidation {
  email: boolean;
  name: boolean;
  password: boolean;
  avatar?: boolean;
}

// Tipos de erro de usuário
export interface UserError {
  field: keyof User;
  message: string;
  code: string;
}

// Tipos de resultado de operação de usuário
export interface UserOperationResult {
  success: boolean;
  user?: User;
  errors?: UserError[];
  message?: string;
}

// Tipos de sessão de usuário
export interface UserSession {
  id: string;
  userId: UserId;
  deviceInfo: {
    userAgent: string;
    platform: string;
    browser: string;
  };
  ipAddress: string;
  location?: {
    country: string;
    city: string;
    timezone: string;
  };
  createdAt: string;
  lastActivity: string;
  expiresAt: string;
  isActive: boolean;
}

// Tipos de atividade do usuário
export interface UserActivity {
  id: string;
  userId: UserId;
  type: "login" | "logout" | "profile_update" | "password_change" | "email_verification";
  description: string;
  metadata?: Record<string, unknown>;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
}

// Tipos de notificação do usuário
export interface UserNotification {
  id: string;
  userId: UserId;
  type: "info" | "warning" | "error" | "success";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  readAt?: string;
  actionUrl?: string;
  metadata?: Record<string, unknown>;
}

// Tipos de permissão do usuário
export interface UserPermission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
  conditions?: Record<string, unknown>;
}

// Tipos de role do usuário
export interface UserRoleDefinition {
  name: UserRole;
  displayName: string;
  description: string;
  permissions: UserPermission[];
  isSystem: boolean;
  createdAt: string;
  updatedAt: string;
}

// Tipos de auditoria do usuário
export interface UserAuditLog {
  id: string;
  userId: UserId;
  action: string;
  resource: string;
  resourceId?: string;
  changes?: {
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  };
  metadata?: Record<string, unknown>;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
}
