import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { appConfig } from "@/config/app-config"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Get the correct URL for public assets
 * Handles both development and production asset paths
 */
export function assetUrl(path: string): string {
  const baseUrl = import.meta.env.BASE_URL || '/'
  const cleanPath = path.startsWith('/') ? path.slice(1) : path
  return baseUrl + cleanPath
}

/**
 * Get the correct URL path with basename prefix for internal navigation
 * @param path - The internal path (e.g., "/dashboard", "/auth/sign-in")
 * @returns The full path with basename prefix
 */
export function getAppUrl(path: string): string {
  const basename = import.meta.env.VITE_BASENAME || ''
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return basename + cleanPath
}

/**
 * Get the appropriate logo URL based on theme
 * @param theme - The current theme ('light' | 'dark' | 'system')
 * @returns The logo URL
 */
export function getLogoUrl(theme: 'light' | 'dark' | 'system' = 'light'): string {
  const logoPath = theme === 'dark'
    ? appConfig.logo.dark
    : appConfig.logo.light
  return assetUrl(logoPath)
}
