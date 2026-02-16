import ApiService from './api';
import type { Workspace, WorkspaceMember, ApiResponse, PaginatedResponse } from '../types';

export interface CreateWorkspaceData {
  name: string;
  description?: string;
  slug: string;
}

export interface UpdateWorkspaceData {
  name?: string;
  description?: string;
  slug?: string;
}

export interface InviteMemberData {
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

export interface UpdateMemberRoleData {
  role: 'admin' | 'editor' | 'viewer';
}

class WorkspaceService {
  private api: ApiService;

  constructor() {
    this.api = ApiService.getInstance();
  }

  public async getWorkspaces(): Promise<Workspace[]> {
    const response = await this.api.get<ApiResponse<Workspace[]>>('/workspaces');
    return response.data.data;
  }

  public async getWorkspace(workspaceId: string): Promise<Workspace> {
    const response = await this.api.get<ApiResponse<Workspace>>(`/workspaces/${workspaceId}`);
    return response.data.data;
  }

  public async createWorkspace(data: CreateWorkspaceData): Promise<Workspace> {
    const response = await this.api.post<ApiResponse<Workspace>>('/workspaces', data);
    return response.data.data;
  }

  public async updateWorkspace(workspaceId: string, data: UpdateWorkspaceData): Promise<Workspace> {
    const response = await this.api.put<ApiResponse<Workspace>>(`/workspaces/${workspaceId}`, data);
    return response.data.data;
  }

  public async deleteWorkspace(workspaceId: string): Promise<void> {
    await this.api.delete(`/workspaces/${workspaceId}`);
  }

  public async getWorkspaceMembers(workspaceId: string): Promise<WorkspaceMember[]> {
    const response = await this.api.get<ApiResponse<WorkspaceMember[]>>(`/workspaces/${workspaceId}/members`);
    return response.data.data;
  }

  public async inviteMember(workspaceId: string, data: InviteMemberData): Promise<WorkspaceMember> {
    const response = await this.api.post<ApiResponse<WorkspaceMember>>(`/workspaces/${workspaceId}/members`, data);
    return response.data.data;
  }

  public async updateMemberRole(
    workspaceId: string,
    memberId: string,
    data: UpdateMemberRoleData
  ): Promise<WorkspaceMember> {
    const response = await this.api.put<ApiResponse<WorkspaceMember>>(
      `/workspaces/${workspaceId}/members/${memberId}`,
      data
    );
    return response.data.data;
  }

  public async removeMember(workspaceId: string, memberId: string): Promise<void> {
    await this.api.delete(`/workspaces/${workspaceId}/members/${memberId}`);
  }

  public async leaveWorkspace(workspaceId: string): Promise<void> {
    await this.api.post(`/workspaces/${workspaceId}/leave`);
  }

  public async transferOwnership(workspaceId: string, memberId: string): Promise<Workspace> {
    const response = await this.api.post<ApiResponse<Workspace>>(
      `/workspaces/${workspaceId}/transfer-ownership`,
      { memberId }
    );
    return response.data.data;
  }
}

export default WorkspaceService;
