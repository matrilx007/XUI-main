"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Bell } from "lucide-react"

interface NotificationSettingsCardProps {
  remindExpire: boolean
  remindTraffic: boolean
  updating: string | null
  onRemindExpireChange: (checked: boolean) => void
  onRemindTrafficChange: (checked: boolean) => void
}

export function NotificationSettingsCard({
  remindExpire,
  remindTraffic,
  updating,
  onRemindExpireChange,
  onRemindTrafficChange,
}: NotificationSettingsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          通知设置
        </CardTitle>
        <CardDescription>管理您的邮件通知偏好</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="remind-expire">到期邮件提醒</Label>
            <div className="text-sm text-muted-foreground">
              在会员即将到期时通过邮件提醒您
            </div>
          </div>
          <Switch
            id="remind-expire"
            checked={remindExpire}
            onCheckedChange={onRemindExpireChange}
            disabled={updating === "expire"}
            className="cursor-pointer"
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="remind-traffic">流量邮件提醒</Label>
            <div className="text-sm text-muted-foreground">
              在流量即将用完时通过邮件提醒您
            </div>
          </div>
          <Switch
            id="remind-traffic"
            checked={remindTraffic}
            onCheckedChange={onRemindTrafficChange}
            disabled={updating === "traffic"}
            className="cursor-pointer"
          />
        </div>
      </CardContent>
    </Card>
  )
}
