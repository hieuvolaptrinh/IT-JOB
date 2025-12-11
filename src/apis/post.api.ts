import { apiPost, apiPut, apiDelete, apiGetPaginated, apiGetById } from './api';
import type { ApiResponse, PostResponse } from '@/types/api.type';

const ENDPOINT = '/api/Posts';

export const postApi = {
  // Lấy danh sách bài đăng
  getAll: (pageNumber: number = 1, pageSize: number = 10, token?: string) => {
    return apiGetPaginated<PostResponse>(ENDPOINT, pageNumber, pageSize, { token });
  },

  // Lấy chi tiết bài đăng
  getById: (id: number, token?: string) => {
    return apiGetById<PostResponse>(ENDPOINT, id, { token });
  },

  // Lấy bài đăng theo user
  getByUser: (userId: number, pageNumber: number = 1, pageSize: number = 10, token?: string) => {
    return apiGetPaginated<PostResponse>(`${ENDPOINT}/user/${userId}`, pageNumber, pageSize, { token });
  },

  // Lấy bài đăng theo company
  getByCompany: (companyId: number, pageNumber: number = 1, pageSize: number = 10, token?: string) => {
    return apiGetPaginated<PostResponse>(`${ENDPOINT}/company/${companyId}`, pageNumber, pageSize, { token });
  },

  // Tạo bài đăng mới
  create: (data: Partial<PostResponse>, token: string) => {
    return apiPost<ApiResponse<PostResponse>>(ENDPOINT, data, { token });
  },

  // Cập nhật bài đăng
  update: (id: number, data: Partial<PostResponse>, token: string) => {
    return apiPut<ApiResponse<PostResponse>>(`${ENDPOINT}/${id}`, data, { token });
  },

  // Xóa bài đăng
  delete: (id: number, token: string) => {
    return apiDelete<ApiResponse<void>>(`${ENDPOINT}/${id}`, { token });
  },

  // Like bài đăng
  like: (id: number, token: string) => {
    return apiPost<ApiResponse<void>>(`${ENDPOINT}/${id}/like`, undefined, { token });
  },

  // Unlike bài đăng
  unlike: (id: number, token: string) => {
    return apiDelete<ApiResponse<void>>(`${ENDPOINT}/${id}/like`, { token });
  },
};
