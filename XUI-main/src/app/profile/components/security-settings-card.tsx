"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { KeyRound, Loader2, RefreshCw, AlertTriangle } from "lucide-react"
import { useState } from "react"
import { changePassword, resetSecurity } from "@/api/user"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function SecuritySettingsCard() {
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false)
  const [oldPassword, setOldPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [changingPassword, setChangingPassword] = useState(false)
  const [resettingSecurity, setResettingSecurity] = useState(false)

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("请填写所有字段")
      return
    }

    if (newPassword !== confirmPassword) {
      toast.error("新密码与确认密码不一致")
      return
    }

    if (newPassword.length < 6) {
      toast.error("新密码长度至少为6位")
      return
    }

    try {
      setChangingPassword(true)
      const res = await changePassword(oldPassword, newPassword)
      if (res.status === "success") {
        toast.success("密码修改成功")
        setPasswordDialogOpen(false)
        setOldPassword("")
        setNewPassword("")
        setConfirmPassword("")
      } else {
        toast.error(res.message || "密码修改失败")
      }
    } catch (error: any) {
      toast.error(error.message || "密码修改失败")
    } finally {
      setChangingPassword(false)
    }
  }

  const handleResetSecurity = async () => {
    try {
      setResettingSecurity(true)
      const res = await resetSecurity()
      if (res.status === "success") {
        toast.success("订阅信息已重置")
      } else {
        toast.error(res.message || "重置失败")
      }
    } catch (error: any) {
      toast.error(error.message || "重置失败")
    } finally {
      setResettingSecurity(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <KeyRound className="h-5 w-5" />
          安全设置
        </CardTitle>
        <CardDescription>管理您的账户安全</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>修改密码</Label>
              <div className="text-sm text-muted-foreground">
                定期修改密码以保护账户安全
              </div>
            </div>
            <Dialog open={passwordDialogOpen} onOpenChange={setPasswordDialogOpen}>
              <DialogTrigger asChild>
                <Button className="cursor-pointer" variant="outline">修改密码</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>修改密码</DialogTitle>
                  <DialogDescription>
                    请输入您的旧密码和新密码
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="old-password">旧密码</Label>
                    <Input
                      id="old-password"
                      type="password"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="请输入旧密码"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">新密码</Label>
                    <Input
                      id="new-password"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="请输入新密码（至少6位）"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">确认新密码</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="请再次输入新密码"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setPasswordDialogOpen(false)}
                    disabled={changingPassword}
                    className="cursor-pointer"
                  >
                    取消
                  </Button>
                  <Button
                    onClick={handleChangePassword}
                    disabled={changingPassword}
                    className="cursor-pointer"
                  >
                    {changingPassword && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    确认修改
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>重置订阅信息</Label>
              <div className="text-sm text-muted-foreground">
                当你的订阅地址或账户发生泄漏被他人滥用时，可以在此重置订阅信息。避免带来不必要的损失。
              </div>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button className="cursor-pointer" variant="outline" disabled={resettingSecurity}>
                  {resettingSecurity && (
                    <Loader2 className="mr-3 h-4 w-4 animate-spin" />
                  )}
                  <RefreshCw className="mr-3 h-4 w-4" />
                  重置
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    确认重置订阅信息？
                  </AlertDialogTitle>
                  <AlertDialogDescription className="space-y-2">
                    <p>如果您的订阅地址或信息发生泄露可以执行此操作。</p>
                    <p className="font-medium text-foreground">
                      重置后您的 UUID 及订阅将会变更，需要重新导入订阅。
                    </p>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="cursor-pointer">取消</AlertDialogCancel>
                  <AlertDialogAction className="cursor-pointer" onClick={handleResetSecurity}>
                    确认重置
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
