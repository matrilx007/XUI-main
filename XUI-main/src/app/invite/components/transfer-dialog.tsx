"use client"

import * as React from "react"
import { toast } from "sonner"
import { Loader2, ArrowRightLeft, Wallet, Coins } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import { fetchUserTransfer } from "@/api/user"

function formatMoneyCent(v?: number | null) {
  return `¥ ${((v ?? 0) / 100).toFixed(2)}`
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

export function TransferDialog(props: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void | Promise<void>
  remainCommission?: number
  balance?: number
}) {
  const { open, onOpenChange, onSuccess, remainCommission, balance } = props

  const [amount, setAmount] = React.useState<string>("")
  const [submitting, setSubmitting] = React.useState(false)

  const parsed = Number(amount)
  const validNumber = Number.isFinite(parsed) && parsed > 0
  const underMax =
    typeof remainCommission === "number" ? parsed * 100 <= remainCommission : true
  const canSubmit = validNumber && underMax && !submitting

  const maxCent = typeof remainCommission === "number" ? remainCommission : 0
  const maxYuan = maxCent > 0 ? maxCent / 100 : 0

  const setQuick = (yuan: number) => {
    const v = typeof remainCommission === "number" ? clamp(yuan, 0, maxYuan) : yuan
    setAmount(v ? String(v) : "")
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!canSubmit) return

    try {
      setSubmitting(true)
      const res = await fetchUserTransfer(parsed * 100)

      if (res?.status === "success" && res?.data === true) {
        toast.success(res?.message || "操作成功")
        await onSuccess?.()
        onOpenChange(false)
        setAmount("")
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
            <ArrowRightLeft className="h-4 w-4 text-muted-foreground" />
            划转
          </DialogTitle>
          <DialogDescription>划转后的余额仅用于平台消费使用。</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 第一行：余额流向卡片 */}
          <div className="rounded-2xl border bg-gradient-to-t from-primary/5 to-card shadow-xs py-5 px-10">
            {/* 标题行 */}
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-muted-foreground">
                余额流向
              </div>

              <Badge variant="default" className="tabular-nums text-sm">
                可划转 {formatMoneyCent(remainCommission)}
              </Badge>
            </div>

            {/* 主体内容 */}
            <div className="mt-4 flex items-center justify-between gap-4">
              {/* 佣金余额 */}
              <div className="flex-1">
                <div className="mt-1 text-xl font-semibold tabular-nums">
                  {formatMoneyCent(remainCommission)}
                </div>
                <div className="text-sm text-muted-foreground">佣金余额</div>
              </div>

              {/* 箭头 */}
              <div className="flex items-center justify-center">
                <ArrowRightLeft className="h-7 w-7 text-muted-foreground" />
              </div>

              {/* 账户余额 */}
              <div className="flex-1 text-right">
                <div className="mt-1 text-xl font-semibold tabular-nums">
                  {formatMoneyCent(balance)}
                </div>
                <div className="text-sm text-muted-foreground">账户余额</div>
              </div>
            </div>
          </div>

          {/* 第二行：划转金额 */}
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label>划转金额</Label>

              {/* 快捷按钮（可选） */}
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-lg px-3 text-xs cursor-pointer"
                  disabled={submitting || !maxYuan}
                  onClick={() => setQuick(Number((maxYuan * 0.5).toFixed(2)))}
                >
                  50%
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-lg px-3 text-xs cursor-pointer"
                  disabled={submitting || !maxYuan}
                  onClick={() => setQuick(Number(maxYuan.toFixed(2)))}
                >
                  全部
                </Button>
              </div>
            </div>

            <div className="relative">
              <Input
                placeholder="例如：100"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={submitting}
                autoFocus
                className={cn(!underMax ? "border-destructive focus-visible:ring-destructive/30" : "")}
              />
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                元
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              {typeof remainCommission === "number" ? (
                <div className="text-muted-foreground">
                  最大可划转：<span className="tabular-nums">{formatMoneyCent(remainCommission)}</span>
                </div>
              ) : null}
            </div>

            {!underMax && (
              <div className="text-xs text-destructive">金额超出最大可转范围</div>
            )}
            {!validNumber && amount.trim() !== "" && (
              <div className="text-xs text-destructive">请输入大于 0 的数字</div>
            )}
          </div>

          <DialogFooter className="gap-2 sm:gap-0 flex justify-end space-x-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              取消
            </Button>

            <Button
              type="submit"
              className={cn(
                "gap-2 cursor-pointer",
                canSubmit ? "" : "disabled:pointer-events-auto cursor-not-allowed"
              )}
              disabled={!canSubmit}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  提交中
                </>
              ) : (
                <>
                  <ArrowRightLeft className="h-4 w-4" />
                  确认划转
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
