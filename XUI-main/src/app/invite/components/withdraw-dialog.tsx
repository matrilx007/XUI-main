"use client"

import * as React from "react"
import { toast } from "sonner"
import { Loader2, Wallet, Send } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { fetchUserWithdraw } from "@/api/user" // 按你的实际路径调整

export function WithdrawDialog(props: {
  open: boolean
  onOpenChange: (open: boolean) => void
  // 可选：提现方式列表（来自 fetchUserConfig().data.withdraw_methods）
  methods?: string[]
  // 成功回调：你在父组件里做刷新（余额/佣金/记录等）
  onSuccess?: () => void | Promise<void>
}) {
  const { open, onOpenChange, methods = ["Paypal"], onSuccess } = props

  const [method, setMethod] = React.useState<string>(methods?.[0] ?? "Paypal")
  const [account, setAccount] = React.useState<string>("")
  const [submitting, setSubmitting] = React.useState(false)

  React.useEffect(() => {
    // 弹窗每次打开时，默认选第一个方法
    if (open) setMethod(methods?.[0] ?? "Paypal")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, methods?.join("|")])

  const canSubmit = method && account.trim().length > 0 && !submitting

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!canSubmit) return

    try {
      setSubmitting(true)
      const res = await fetchUserWithdraw(method, account.trim())

      if (res?.status === "success" && res?.data === true) {
        toast.success(res?.message || "操作成功")
        await onSuccess?.()
        onOpenChange(false)
        setAccount("")
      } else {
        toast.error(res?.message || "操作失败")
      }
    } catch (err: any) {
      toast.error(err?.message || "请求失败")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !submitting && onOpenChange(v)}>
      <DialogContent className="sm:max-w-[520px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-muted-foreground" />
            提现申请
          </DialogTitle>
          <DialogDescription>
            请选择提现方式并填写账户信息，提交后将发起提现申请。
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label>提现方式</Label>
            <Select value={method} onValueChange={setMethod} disabled={submitting}>
              <SelectTrigger className="cursor-pointer">
                <SelectValue placeholder="请选择提现方式" />
              </SelectTrigger>
              <SelectContent>
                {methods.map((m) => (
                  <SelectItem key={m} value={m} className="cursor-pointer">
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label>提现账户</Label>
            <Input
              placeholder="例如：Paypal 邮箱 / 账号 ID"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              disabled={submitting}
              autoFocus
            />
            <div className="text-xs text-muted-foreground">
              请确保账户信息准确，否则可能导致提现失败。
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 flex justify-end space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              取消
            </Button>

            <Button type="submit" 
              className={cn("gap-2 cursor-pointer", 
                canSubmit ? "" : "disabled:pointer-events-auto cursor-not-allowed"
              )} 
              disabled={!canSubmit}>
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  提交中
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  提交申请
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
