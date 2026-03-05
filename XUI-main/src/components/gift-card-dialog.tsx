"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { checkGiftCard, redeemGiftCard } from "@/api/user"
import type { GiftCardCheckResponse, GiftCardRedeemResponse } from "@/api/user"

interface GiftCardDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function GiftCardDialog({ open, onOpenChange }: GiftCardDialogProps) {
  const [code, setCode] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [checkResult, setCheckResult] = React.useState<GiftCardCheckResponse["data"] | null>(null)
  const [redeemResult, setRedeemResult] = React.useState<GiftCardRedeemResponse["data"] | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  const handleCheck = async () => {
    if (!code.trim()) {
      toast.error("请输入兑换码")
      return
    }

    setLoading(true)
    setError(null)
    setCheckResult(null)
    setRedeemResult(null)

    try {
      const response = await checkGiftCard(code.trim())
      if (response.status === "success") {
        setCheckResult(response.data)
        toast.success("验证成功")
      } else {
        toast.error(response.message || "验证失败")
      }
    } catch (err) {
      toast.error("验证失败，请稍后重试")
    } finally {
      setLoading(false)
    }
  }

  const handleRedeem = async () => {
    if (!code.trim()) {
      toast.error("请输入兑换码")
      return
    }

    setLoading(true)
    setError(null)
    setRedeemResult(null)

    try {
      const response = await redeemGiftCard(code.trim())
      if (response.status === "success") {
        // setRedeemResult(response.data)
        setCheckResult(null)
        toast.success("兑换成功")
      } else {
        toast.error(response.message || "兑换失败")
      }
    } catch (err) {
      toast.error("兑换失败，请稍后重试")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setCode("")
    setCheckResult(null)
    setRedeemResult(null)
    setError(null)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>礼品卡兑换</DialogTitle>
          <DialogDescription>
            输入礼品卡兑换码，验证信息或立即兑换
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="code">兑换码</Label>
            <Input
              id="code"
              placeholder="请输入兑换码"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={loading}
            />
          </div>

          {error && (
            <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          {checkResult && (
            <div className="rounded-lg border bg-muted/50 p-4 space-y-3">
              <div className="space-y-1">
                <div className="text-sm font-medium">礼品卡信息</div>
                <div className="text-sm text-muted-foreground">
                  模板名称: {checkResult.code_info.template_name}
                </div>
                {checkResult.code_info.plan_info && (
                  <div className="text-sm text-muted-foreground">
                    套餐: {checkResult.code_info.plan_info.name}
                  </div>
                )}
              </div>

              {Object.keys(checkResult.reward_preview).length > 0 && (
                <div className="space-y-1">
                  <div className="text-sm font-medium">奖励预览</div>
                  {checkResult.reward_preview.balance !== undefined && (
                    <div className="text-sm text-muted-foreground">
                      余额: {checkResult.reward_preview.balance}
                    </div>
                  )}
                  {checkResult.reward_preview.commission_balance !== undefined && (
                    <div className="text-sm text-muted-foreground">
                      佣金余额: {checkResult.reward_preview.commission_balance}
                    </div>
                  )}
                  {checkResult.reward_preview.transfer_enable !== undefined && (
                    <div className="text-sm text-muted-foreground">
                      流量: {(checkResult.reward_preview.transfer_enable / 1073741824).toFixed(2)} GB
                    </div>
                  )}
                  {checkResult.reward_preview.plan_id !== undefined && (
                    <div className="text-sm text-muted-foreground">
                      套餐ID: {checkResult.reward_preview.plan_id}
                    </div>
                  )}
                </div>
              )}

              {!checkResult.can_redeem && (
                <div className="rounded-lg bg-destructive/10 p-2 text-sm text-destructive">
                  {checkResult.reason || "暂时无法兑换"}
                </div>
              )}
            </div>
          )}

          {redeemResult && (
            <div className="rounded-lg border bg-green-500/10 p-4 space-y-3">
              <div className="text-sm font-medium text-green-600 dark:text-green-400">
                {redeemResult.message}
              </div>

              {redeemResult.rewards && redeemResult.rewards.length > 0 && (
                <div className="space-y-1">
                  <div className="text-sm font-medium">获得奖励</div>
                  {redeemResult.rewards.map((reward, index) => (
                    <div key={index} className="text-sm text-muted-foreground">
                      {reward.label}: {reward.value}
                    </div>
                  ))}
                </div>
              )}

              {redeemResult.invite_rewards && redeemResult.invite_rewards.length > 0 && (
                <div className="space-y-1">
                  <div className="text-sm font-medium">邀请人奖励</div>
                  {redeemResult.invite_rewards.map((reward, index) => (
                    <div key={index} className="text-sm text-muted-foreground">
                      {reward.label}: {reward.value}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button className="cursor-pointer" variant="outline" onClick={handleClose} disabled={loading}>
            关闭
          </Button>
          <Button className="cursor-pointer" onClick={handleCheck} disabled={loading || !code.trim()}>
            {loading ? "验证中..." : "验证"}
          </Button>
          <Button
            onClick={handleRedeem}
            className="cursor-pointer"
            disabled={loading || !code.trim() || (checkResult !== null && !checkResult.can_redeem)}
          >
            {loading ? "兑换中..." : "兑换"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
