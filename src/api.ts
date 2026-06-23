import type { AdminActivity, HouseOfWorship, NewsItem, RegionStat, ReligiousSchool } from "./types";

const API_BASE_URL = "http://localhost:5000/api";

type ApiEnvelope<T> = {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
};

export type AppData = {
  worships: HouseOfWorship[];
  schools: ReligiousSchool[];
  news: NewsItem[];
  regions: RegionStat[];
  activities: AdminActivity[];
  settings: Record<string, string>;
};

export type AdminLoginResult = {
  name: string;
  username: string;
};

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const body = await response.json() as ApiEnvelope<T>;

  if (!response.ok || !body.success) {
    throw new Error(body.error || body.message || "API request failed");
  }

  return body.data;
};

export const api = {
  getAppData: () => request<AppData>("/app-data"),
  loginAdmin: (credentials: { username: string; password: string }) => request<AdminLoginResult>("/admin/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  }),
  saveWorship: (item: HouseOfWorship) => request<HouseOfWorship>(`/worships/${item.id}`, {
    method: "PUT",
    body: JSON.stringify(item),
  }),
  deleteWorship: (id: string) => request<void>(`/worships/${id}`, {
    method: "DELETE",
  }),
  saveSchool: (item: ReligiousSchool) => request<ReligiousSchool>(`/schools/${item.id}`, {
    method: "PUT",
    body: JSON.stringify(item),
  }),
  deleteSchool: (id: string) => request<void>(`/schools/${id}`, {
    method: "DELETE",
  }),
  saveNews: (item: NewsItem) => request<NewsItem>(`/news/${item.id}`, {
    method: "PUT",
    body: JSON.stringify(item),
  }),
  deleteNews: (id: string) => request<void>(`/news/${id}`, {
    method: "DELETE",
  }),
  readNews: (id: string) => request<void>(`/news/${id}/read`, {
    method: "POST",
  }),
  saveActivity: (item: AdminActivity) => request<AdminActivity>("/activities", {
    method: "POST",
    body: JSON.stringify(item),
  }),
  saveSetting: (key: string, value: string) => request<{ key: string; value: string }>(`/settings/${key}`, {
    method: "PUT",
    body: JSON.stringify({ value }),
  }),
};
