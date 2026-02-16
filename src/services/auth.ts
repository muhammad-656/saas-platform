import ApiService from './api';
import { User, ApiResponse } from '../types';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

class AuthService {
  private api: ApiService;

  constructor() {
    this.api = ApiService.getInstance();
  }

  public async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.api.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
    const { data } = response.data;
    
    this.api.setAuthToken(data.token);
    
    return data;
  }

  public async register(userData: RegisterData): Promise<AuthResponse> {
    const response = await this.api.post<ApiResponse<AuthResponse>>('/auth/register', userData);
    const { data } = response.data;
    
    this.api.setAuthToken(data.token);
    
    return data;
  }

  public async logout(): Promise<void> {
    try {
      await this.api.post('/auth/logout');
    } finally {
      this.api.removeAuthToken();
    }
  }

  public async refreshToken(): Promise<AuthResponse> {
    const response = await this.api.post<ApiResponse<AuthResponse>>('/auth/refresh');
    const { data } = response.data;
    
    this.api.setAuthToken(data.token);
    
    return data;
  }

  public async getCurrentUser(): Promise<User> {
    const response = await this.api.get<ApiResponse<User>>('/auth/me');
    return response.data.data;
  }

  public async updateProfile(userData: Partial<User>): Promise<User> {
    const response = await this.api.put<ApiResponse<User>>('/auth/profile', userData);
    return response.data.data;
  }

  public async changePassword(oldPassword: string, newPassword: string): Promise<void> {
    await this.api.post('/auth/change-password', {
      oldPassword,
      newPassword,
    });
  }

  public async forgotPassword(email: string): Promise<void> {
    await this.api.post('/auth/forgot-password', { email });
  }

  public async resetPassword(token: string, password: string): Promise<void> {
    await this.api.post('/auth/reset-password', { token, password });
  }

  public isAuthenticated(): boolean {
    return !!this.api.getAuthToken();
  }

  public getStoredToken(): string | null {
    return this.api.getAuthToken();
  }
}

export default AuthService;
