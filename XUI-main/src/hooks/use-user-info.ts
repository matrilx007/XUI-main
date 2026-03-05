import { useState, useEffect } from "react"
import { fetchUserInfo, type UserInfoResponse } from "@/api/user"

export interface UserInfo {
  name: string
  email: string
  avatar: string
}

export function useUserInfo() {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    const loadUserInfo = async () => {
      try {
        const token = localStorage.getItem("auth_token")
        if (!token) {
          setError("No authentication token")
          setLoading(false)
          return
        }

        const response: UserInfoResponse = await fetchUserInfo()

        if (mounted && response?.data) {
          const userData = response.data
          setUserInfo({
            name: userData.email.split("@")[0], // 使用邮箱用户名作为显示名称
            email: userData.email,
            avatar: userData.avatar_url || ""
          })
          setError(null)
        }
      } catch (err: any) {
        if (mounted) {
          console.error("获取用户信息失败:", err)
          setError(err.message || "获取用户信息失败")
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadUserInfo()

    return () => {
      mounted = false
    }
  }, [])

  return { userInfo, loading, error }
}