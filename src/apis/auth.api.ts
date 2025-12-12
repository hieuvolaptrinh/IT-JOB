import { apiPost } from './api';
import type { 
  ApiResponse, 
  LoginRequest, 
  LoginResponse, 
  RegisterRequest, 
  UserResponse 
} from '@/types/api.type';

const ENDPOINT = '/api/Auth';

export const authApi = {
  // Đăng ký
  register: (data: RegisterRequest) => {
    return apiPost<ApiResponse<LoginResponse>>(`${ENDPOINT}/register`, data);
  },

  // Đăng nhập
  login: (data: LoginRequest) => {
    return apiPost<ApiResponse<LoginResponse>>(`${ENDPOINT}/login`, data);
  },

  // Làm mới token
  refreshToken: (refreshToken: string) => {
    return apiPost<ApiResponse<LoginResponse>>(`${ENDPOINT}/refresh-token`, {
      refreshToken,
    });
  },

  // Đăng xuất
  logout: (token: string) => {
    return apiPost<ApiResponse<void>>(`${ENDPOINT}/logout`, undefined, { token });
  },

  // Lấy thông tin user hiện tại
  getCurrentUser: (token: string) => {
    return apiPost<ApiResponse<UserResponse>>(`${ENDPOINT}/me`, undefined, { token });
  },
};
