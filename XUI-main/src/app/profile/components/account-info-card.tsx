"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Mail } from "lucide-react"
import { format } from "date-fns"

interface AccountInfoCardProps {
  userInfo: {
    email: string
    uuid: string
    created_at: number
    last_login_at: number
    expired_at: number
    balance: number
    commission_balance: number
  }
}

export function AccountInfoCard({ userInfo }: AccountInfoCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail className="h-5 w-5" />
          账户信息
        </CardTitle>
        <CardDescription>查看您的账户基本信息</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div className="grid gap-2">
            <Label className="text-muted-foreground">账户余额</Label>
            <div className="text-2xl font-semibold tabular-nums">
              ¥ {(userInfo.balance / 100).toFixed(2)}
            </div>
          </div>
          <div className="grid gap-2">
            <Label className="text-muted-foreground">佣金余额</Label>
            <div className="text-2xl font-semibold tabular-nums">
              ¥ {(userInfo.commission_balance / 100).toFixed(2)}
            </div>
          </div>
          <div className="grid gap-2">
            <Label className="text-muted-foreground">邮箱</Label>
            <div className="text-sm font-medium">{userInfo.email}</div>
          </div>
          <div className="grid gap-2">
            <Label className="text-muted-foreground">注册时间</Label>
            <div className="text-sm font-medium">
              {format(new Date(userInfo.created_at * 1000), "yyyy-MM-dd HH:mm:ss")}
            </div>
          </div>
          <div className="grid gap-2">
            <Label className="text-muted-foreground">最后登录</Label>
            <div className="text-sm font-medium">
              {format(new Date(userInfo.last_login_at * 1000), "yyyy-MM-dd HH:mm:ss")}
            </div>
          </div>
          {userInfo.expired_at && (
            <div className="grid gap-2">
              <Label className="text-muted-foreground">会员到期</Label>
              <div className="text-sm font-medium">
                {format(new Date(userInfo.expired_at * 1000), "yyyy-MM-dd HH:mm:ss")}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
