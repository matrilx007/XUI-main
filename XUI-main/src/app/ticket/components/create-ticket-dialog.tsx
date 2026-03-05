"use client"

import * as React from "react"
import { toast } from "sonner"
import { Loader2, Plus } from "lucide-react"

import { saveUserTicket } from "@/api/user"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function CreateTicketDialog(props: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void // 创建成功后让外部刷新列表用
}) {
  const { open, onOpenChange, onSuccess } = props

  const [subject, setSubject] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [level, setLevel] = React.useState<"0" | "1" | "2">("0")
  const [submitting, setSubmitting] = React.useState(false)

  const reset = React.useCallback(() => {
    setSubject("")
    setMessage("")
    setLevel("0")
    setSubmitting(false)
  }, [])

  const close = React.useCallback(() => {
    onOpenChange(false)
    reset()
  }, [onOpenChange, reset])

  const submit = React.useCallback(async () => {
    const s = subject.trim()
    if (!s) {
      toast.error("请输入工单主题")
      return
    }
    if (!message.trim()) {
      toast.error("请输入工单内容")
      return
    }
    if (submitting) return

    try {
      setSubmitting(true)
      const res = await saveUserTicket({
        subject: s,
        level: Number(level),
        message: message.trim(),
      })

      if (res.status === "success") {
        toast.success("创建成功")
        onSuccess?.()
        close()
      } else {
        toast.error(res.message || "创建失败")
      }
    } catch (err: any) {
      toast.error(err?.message || "请求出错")
    } finally {
      setSubmitting(false)
    }
  }, [subject, message, level, submitting, onSuccess, close])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Plus className="size-4 text-muted-foreground" />
            创建工单
          </DialogTitle>
          <DialogDescription>填写主题、等级与问题描述后提交</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-1">
          <div className="grid gap-2">
            <Label htmlFor="ticket-subject">工单主题</Label>
            <Input
              id="ticket-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="例如：无法提现吗 / 账号无法登录…"
              disabled={submitting}
            />
          </div>

          <div className="grid gap-2">
            <Label>工单等级</Label>
            <Select
              value={level}
              onValueChange={(v) => setLevel(v as "0" | "1" | "2")}
              disabled={submitting}
            >
              <SelectTrigger className="cursor-pointer">
                <SelectValue placeholder="选择等级" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0" className="cursor-pointer">0 - 普通</SelectItem>
                <SelectItem value="1" className="cursor-pointer">1 - 一般</SelectItem>
                <SelectItem value="2" className="cursor-pointer">2 - 紧急</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="ticket-message">问题描述</Label>
            <Textarea
              id="ticket-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="请尽量描述清楚：发生时间、操作步骤、报错信息等（可选）"
              className="min-h-[120px] resize-y"
              disabled={submitting}
            />
          </div>
        </div>

        <DialogFooter className="gap-6 sm:gap-4">
          <Button variant="outline" onClick={close} disabled={submitting} className="cursor-pointer">
            取消
          </Button>
          <Button 
            onClick={submit} 
            disabled={submitting} 
            className={cn(
              "flex items-center gap-2",
              (message.trim() && subject.trim())
                ? "cursor-pointer focus:text-destructive"
                : "data-[disabled]:pointer-events-auto cursor-not-allowed opacity-50",
            )}
          >
            {submitting ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
            提交
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
