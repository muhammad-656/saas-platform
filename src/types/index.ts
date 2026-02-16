// Core domain types for the SaaS platform

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Workspace {
  id: string;
  name: string;
  description?: string;
  slug: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  members: WorkspaceMember[];
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  workspaceId: string;
  role: WorkspaceRole;
  joinedAt: string;
  user: User;
}

export type WorkspaceRole = 'owner' | 'admin' | 'editor' | 'viewer';

export interface App {
  id: string;
  name: string;
  description?: string;
  slug: string;
  workspaceId: string;
  config: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  currentVersionId: string;
  versions: AppVersion[];
}

export interface AppVersion {
  id: string;
  appId: string;
  version: string;
  config: Record<string, any>;
  description?: string;
  createdBy: string;
  createdAt: string;
  isCurrent: boolean;
  parentVersionId?: string;
  diff?: VersionDiff;
}

export interface VersionDiff {
  added: Record<string, any>;
  removed: Record<string, any>;
  modified: Record<string, { old: any; new: any }>;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface WorkspaceState {
  currentWorkspace: Workspace | null;
  workspaces: Workspace[];
  isLoading: boolean;
  error: string | null;
}

export interface AppState {
  currentApp: App | null;
  apps: App[];
  isLoading: boolean;
  error: string | null;
}

export interface VersioningState {
  versions: AppVersion[];
  currentVersion: AppVersion | null;
  past: AppVersion[];
  present: AppVersion | null;
  future: AppVersion[];
  isUndoAvailable: boolean;
  isRedoAvailable: boolean;
  isLoading: boolean;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface RouteParams {
  workspaceId?: string;
  appId?: string;
  versionId?: string;
}
