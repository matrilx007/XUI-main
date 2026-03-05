"use client"

import { BaseLayout } from "@/components/layouts/base-layout"
import { useEffect, useState } from "react"
import { fetchUserInfo, updateRemindExpire, updateRemindTraffic } from "@/api/user"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { AccountInfoCard } from "./components/account-info-card"
import { NotificationSettingsCard } from "./components/notification-settings-card"
import { SecuritySettingsCard } from "./components/security-settings-card"

export default function Page() {
  const [userInfo, setUserInfo] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [remindExpire, setRemindExpire] = useState(false)
  const [remindTraffic, setRemindTraffic] = useState(false)
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    loadUserInfo()
  }, [])

  const loadUserInfo = async () => {
    try {
      setLoading(true)
      const res = await fetchUserInfo()
      if (res.status === "success") {
        setUserInfo(res.data)
        setRemindExpire(res.data.remind_expire)
        setRemindTraffic(res.data.remind_traffic)
      } else {
        toast.error(res.message || "加载用户信息失败")
      }
    } catch (error: any) {
      toast.error(error.message || "加载失败")
    } finally {
      setLoading(false)
    }
  }

  const handleRemindExpireChange = async (checked: boolean) => {
    try {
      setUpdating("expire")
      setRemindExpire(checked)
      const res = await updateRemindExpire(checked ? 1 : 0)
      if (res.status === "success") {
        toast.success("设置已更新")
      } else {
        setRemindExpire(!checked)
        toast.error(res.message || "更新失败")
      }
    } catch (error: any) {
      setRemindExpire(!checked)
      toast.error(error.message || "更新失败")
    } finally {
      setUpdating(null)
    }
  }

  const handleRemindTrafficChange = async (checked: boolean) => {
    try {
      setUpdating("traffic")
      setRemindTraffic(checked)
      const res = await updateRemindTraffic(checked ? 1 : 0)
      if (res.status === "success") {
        toast.success("设置已更新")
      } else {
        setRemindTraffic(!checked)
        toast.error(res.message || "更新失败")
      }
    } catch (error: any) {
      setRemindTraffic(!checked)
      toast.error(error.message || "更新失败")
    } finally {
      setUpdating(null)
    }
  }

  if (loading) {
    return (
      <BaseLayout title="个人设置" description="管理您的账户设置">
        <div className="px-4 lg:px-6 flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </BaseLayout>
    )
  }

  if (!userInfo) {
    return (
      <BaseLayout title="个人设置" description="管理您的账户设置">
        <div className="px-4 lg:px-6">
          <div className="text-destructive">加载用户信息失败</div>
        </div>
      </BaseLayout>
    )
  }

  return (
    <BaseLayout title="个人设置" description="管理您的账户设置">
      <div className="px-4 lg:px-6 space-y-6">
        <AccountInfoCard userInfo={userInfo} />

        <NotificationSettingsCard
          remindExpire={remindExpire}
          remindTraffic={remindTraffic}
          updating={updating}
          onRemindExpireChange={handleRemindExpireChange}
          onRemindTrafficChange={handleRemindTrafficChange}
        />

        <SecuritySettingsCard />
      </div>
    </BaseLayout>
  )
}
