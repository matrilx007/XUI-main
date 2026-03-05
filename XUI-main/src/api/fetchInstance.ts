import { appConfig } from "@/config/app-config"

const baseURL = appConfig.api.baseURL;

export interface FetchOptions extends RequestInit {
  params?: Record<string, any>;
}

export async function request<T>(url: string, options: FetchOptions = {}): Promise<T> {
  let fullUrl = baseURL + url;

  if (options.params) {
    fullUrl += `?${new URLSearchParams(options.params)}`;
  }

  const response = await fetch(fullUrl, {
    ...options
  });

  if (response.status === 403) {
    localStorage.removeItem('auth_token')
    window.location.href = '/signin'
    throw new Error('Unauthorized')
  }

  return response.json() as Promise<T>;
}
