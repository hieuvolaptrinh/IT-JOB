import { apiPost } from './api';
import type { 
  ApiResponse, 
  LoginRequest, 
  LoginResponse, 
  RegisterRequest, 
  RegisterHRRequest,
  RegisterHRResponse,
  UserResponse 
} from '@/types/api.type';

const ENDPOINT = '/api/Auth';

export const authApi = {
  // Đăng ký ứng viên (role = user)
  registerUser: (data: RegisterRequest) => {
    return apiPost<ApiResponse<LoginResponse>>(`${ENDPOINT}/register-user`, data);
  },

  // Đăng ký nhà tuyển dụng (role = hr)
  registerHR: (data: RegisterHRRequest) => {
    return apiPost<ApiResponse<RegisterHRResponse>>(`${ENDPOINT}/register-hr`, data);
  },

  // Đăng ký (legacy)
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
