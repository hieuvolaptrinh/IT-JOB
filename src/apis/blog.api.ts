import {
  apiGet,
  apiPost,
  apiPut,
  apiDelete,
  apiGetPaginated,
  apiGetById,
} from "./api";
import type { ApiResponse, BlogResponse } from "@/types/api.type";
import { getUserRole } from '@/utils/auth';

const ENDPOINT = "/api/Blog";

export const blogApi = {
  // Lấy danh sách blog
  getAll: (pageNumber: number = 1, pageSize: number = 10, categoryId?: number, token?: string) => {
    return apiGetPaginated<BlogResponse>(ENDPOINT, pageNumber, pageSize, {
      params: categoryId ? { categoryId } : undefined,
      token,
    });
  },

  // Lấy chi tiết blog
  getById: (id: number, token?: string) => {
    return apiGetById<BlogResponse>(ENDPOINT, id, { token });
  },

  // Lấy blog theo userId
  getByUserId: (userId: number, token: string) => {
    const role = getUserRole();
    return apiGet<ApiResponse<BlogResponse[]>>(`${ENDPOINT}/user/${userId}`, { token, params: { role } });
  },

  // Tạo blog mới
  create: (data: {
    userId: number;
    categoryId: number;
    title: string;
    excerpt: string;
    content: string;
    readTime: string;
    image?: string;
  }, token: string) => {
    return apiPost<ApiResponse<BlogResponse>>(ENDPOINT, data, { token });
  },

  // Cập nhật blog
  update: (id: number, data: {
    userId: number;
    categoryId: number;
    title: string;
    excerpt: string;
    content: string;
    readTime: string;
    image?: string;
  }, token: string) => {
    return apiPut<ApiResponse<BlogResponse>>(`${ENDPOINT}/${id}`, data, {
      token,
    });
  },

  // Xóa blog
  delete: (id: number, token: string) => {
    return apiDelete<ApiResponse<void>>(`${ENDPOINT}/${id}`, { token });
  },

  // Tìm kiếm blog
  search: (
    keyword: string,
    pageNumber: number = 1,
    pageSize: number = 10,
    token?: string
  ) => {
    return apiGetPaginated<BlogResponse>(ENDPOINT, pageNumber, pageSize, {
      params: { keyword },
      token,
    });
  },

  // Lấy danh sách categories
  getCategories: (token?: string) => {
    return apiGet<Array<{ id: number; name: string }>>("/api/BlogCategory", {
      token,
    });
  },
};
