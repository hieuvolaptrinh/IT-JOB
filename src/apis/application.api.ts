import { apiPost, apiGet, apiGetPaginated } from './api';
import type { ApplicationRequest, ApplicationResponse } from '@/types/application.type';
import type { ResponseData } from '@/types/api.type';

const ENDPOINT = '/api/Application';

export const applicationApi = {
  // Tạo đơn ứng tuyển mới
  create: (data: ApplicationRequest, token: string) => {
    return apiPost<ApplicationResponse>(ENDPOINT, data, { token });
  },

  // Lấy danh sách đơn ứng tuyển của user
  getByUser: (userId: number, pageNumber: number = 1, pageSize: number = 10, token: string) => {
    return apiGetPaginated<ApplicationResponse>(`${ENDPOINT}/user/${userId}`, pageNumber, pageSize, { token });
  },

  // Lấy danh sách đơn ứng tuyển theo job
  getByJob: (jobId: number, pageNumber: number = 1, pageSize: number = 10, token: string) => {
    return apiGetPaginated<ApplicationResponse>(`${ENDPOINT}/job/${jobId}`, pageNumber, pageSize, { token });
  },

  // Lấy chi tiết đơn ứng tuyển
  getById: (id: number, token: string) => {
    return apiGet<ApplicationResponse>(`${ENDPOINT}/${id}`, { token });
  },
};
