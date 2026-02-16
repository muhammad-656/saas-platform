import ApiService from './api';
import type { App, AppVersion, ApiResponse } from '../types';

export interface CreateAppData {
  name: string;
  description?: string;
  slug: string;
  workspaceId: string;
  config?: Record<string, any>;
}

export interface UpdateAppData {
  name?: string;
  description?: string;
  slug?: string;
  config?: Record<string, any>;
}

export interface CreateVersionData {
  version: string;
  description?: string;
  config: Record<string, any>;
  parentVersionId?: string;
}

class AppService {
  private api: ApiService;

  constructor() {
    this.api = ApiService.getInstance();
  }

  public async getApps(workspaceId: string): Promise<App[]> {
    const response = await this.api.get<ApiResponse<App[]>>(`/workspaces/${workspaceId}/apps`);
    return response.data.data;
  }

  public async getApp(appId: string): Promise<App> {
    const response = await this.api.get<ApiResponse<App>>(`/apps/${appId}`);
    return response.data.data;
  }

  public async createApp(data: CreateAppData): Promise<App> {
    const response = await this.api.post<ApiResponse<App>>(`/workspaces/${data.workspaceId}/apps`, data);
    return response.data.data;
  }

  public async updateApp(appId: string, data: UpdateAppData): Promise<App> {
    const response = await this.api.put<ApiResponse<App>>(`/apps/${appId}`, data);
    return response.data.data;
  }

  public async deleteApp(appId: string): Promise<void> {
    await this.api.delete(`/apps/${appId}`);
  }

  public async getAppVersions(appId: string): Promise<AppVersion[]> {
    const response = await this.api.get<ApiResponse<AppVersion[]>>(`/apps/${appId}/versions`);
    return response.data.data;
  }

  public async getAppVersion(appId: string, versionId: string): Promise<AppVersion> {
    const response = await this.api.get<ApiResponse<AppVersion>>(`/apps/${appId}/versions/${versionId}`);
    return response.data.data;
  }

  public async createVersion(appId: string, data: CreateVersionData): Promise<AppVersion> {
    const response = await this.api.post<ApiResponse<AppVersion>>(`/apps/${appId}/versions`, data);
    return response.data.data;
  }

  public async updateVersion(
    appId: string,
    versionId: string,
    data: Partial<CreateVersionData>
  ): Promise<AppVersion> {
    const response = await this.api.put<ApiResponse<AppVersion>>(
      `/apps/${appId}/versions/${versionId}`,
      data
    );
    return response.data.data;
  }

  public async deleteVersion(appId: string, versionId: string): Promise<void> {
    await this.api.delete(`/apps/${appId}/versions/${versionId}`);
  }

  public async setCurrentVersion(appId: string, versionId: string): Promise<App> {
    const response = await this.api.post<ApiResponse<App>>(`/apps/${appId}/versions/${versionId}/set-current`);
    return response.data.data;
  }

  public async duplicateApp(appId: string, newName: string): Promise<App> {
    const response = await this.api.post<ApiResponse<App>>(`/apps/${appId}/duplicate`, { name: newName });
    return response.data.data;
  }

  public async exportApp(appId: string): Promise<Blob> {
    const response = await this.api.get(`/apps/${appId}/export`, {
      responseType: 'blob',
    });
    return response.data;
  }

  public async importApp(workspaceId: string, file: File): Promise<App> {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await this.api.post<ApiResponse<App>>(
      `/workspaces/${workspaceId}/apps/import`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data.data;
  }
}

export default AppService;
