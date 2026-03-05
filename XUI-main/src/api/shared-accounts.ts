import { appConfig } from "@/config/app-config"
import { type SharedAccount } from "@/data/shared-accounts"

// API响应类型
export interface SharedAccountsResponse {
  status: string
  message: string
  data: SharedAccount[]
  error?: any
}

/**
 * 获取共享账号列表
 */
export const fetchSharedAccounts = async (): Promise<SharedAccount[]> => {
  try {
    const response = await fetch(appConfig.api.sharedAccountsURL, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: SharedAccount[] = await response.json()
    return data
  } catch (error) {
    console.error("Failed to fetch shared accounts:", error)
    throw error
  }
}