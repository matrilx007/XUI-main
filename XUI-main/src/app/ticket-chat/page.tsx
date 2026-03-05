"use client"

import * as React from "react"
import { useNavigate, useParams } from "react-router-dom"
import { format } from "date-fns"
import { ChevronLeft, RefreshCw } from "lucide-react"
import { toast } from "sonner"

import { BaseLayout } from "@/components/layouts/base-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import { fetchUserTicketDetail, replyUserTicket } from "@/api/user"
import type { UserTicketDetailData } from "@/api/user"

import { TicketMessageList } from "./components/message-list"
import { MessageInput } from "./components/message-input"

function formatTs(sec?: number | null) {
  if (!sec) return "-"
  return format(new Date(sec * 1000), "yyyy-MM-dd HH:mm")
}

function levelMeta(level: number) {
  const map: Record<
    number,
    { text: string; variant: "default" | "secondary" | "destructive" | "outline" }
  > = {
    0: { text: "普通", variant: "outline" },
    1: { text: "一般", variant: "secondary" },
    2: { text: "紧急", variant: "destructive" },
  }
  return map[level] ?? { text: `L${level}`, variant: "outline" }
}

function statusMeta(status: number) {
  const map: Record<
    number,
    { text: string; variant: "default" | "secondary" | "destructive" | "outline" }
  > = {
    0: { text: "进行中", variant: "default" },
    1: { text: "已关闭", variant: "secondary" },
  }
  return map[status] ?? { text: `状态${status}`, variant: "outline" }
}

function replyMeta(replyStatus: number) {
  const map: Record<
    number,
    { text: string; variant: "default" | "secondary" | "destructive" | "outline" }
  > = {
    1: { text: "待回复", variant: "destructive" },
    0: { text: "已回复", variant: "outline" },
  }
  return map[replyStatus] ?? { text: `回复${replyStatus}`, variant: "outline" }
}

export default function TicketChat() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [detail, setDetail] = React.useState<UserTicketDetailData | null>(null)

  const [input, setInput] = React.useState("")
  const [sending, setSending] = React.useState(false)

  const load = React.useCallback(async () => {
    if (!id) return
    try {
      setLoading(true)
      setError(null)

      const res = await fetchUserTicketDetail(id)
      if (res.status !== "success") throw new Error(res.message || "加载失败")

      setDetail(res.data)
    } catch (e: any) {
      setError(e?.message || "加载失败")
      toast.error(e?.message || "加载失败")
    } finally {
      setLoading(false)
    }
  }, [id])

  React.useEffect(() => {
    load()
  }, [load])

  const handleSend = React.useCallback(async () => {
    if (!detail) return
    if (detail.status === 1) {
      toast.error("工单已关闭，无法回复")
      return
    }

    const content = input.trim()
    if (!content) return
    if (sending) return

    try {
      setSending(true)

      const res = await replyUserTicket({
        id: detail.id,
        message: content,
      })

      if (res.status !== "success") {
        throw new Error(res.message || "发送失败")
      }

      // 清空输入框
      setInput("")

      // 刷新详情
      await load()
    } catch (err: any) {
      toast.error(err?.message || "发送失败")
    } finally {
      setSending(false)
    }
  }, [detail, input, sending, load])

  const title = detail?.subject ? `工单 ${detail.subject}` : "工单详情"

  return (
    <BaseLayout title={title} description="工单沟通记录">
      <div className="px-4 lg:px-6">
        <div className="flex h-[calc(100vh-300px)] min-h-0 flex-col rounded-2xl border bg-background overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 h-16 px-4 border-b bg-background">
            <Button
              variant="ghost"
              size="icon"
              className="cursor-pointer"
              onClick={() => navigate("/ticket")}
              title="返回"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 min-w-0">
                <div className="font-semibold truncate">
                  {detail?.subject || (loading ? "加载中..." : "未找到工单")}
                </div>

                {detail ? (
                  <>
                    <Badge
                      variant={levelMeta(detail.level).variant}
                      className="hidden sm:inline-flex"
                    >
                      {levelMeta(detail.level).text}
                    </Badge>
                    <Badge
                      variant={statusMeta(detail.status).variant}
                      className="hidden sm:inline-flex"
                    >
                      {statusMeta(detail.status).text}
                    </Badge>
                    <Badge
                      variant={replyMeta(detail.reply_status).variant}
                      className="hidden sm:inline-flex"
                    >
                      {replyMeta(detail.reply_status).text}
                    </Badge>
                  </>
                ) : null}
              </div>

              {detail ? (
                <div className="text-xs text-muted-foreground mt-0.5">
                  创建：{formatTs(detail.created_at)}　|　更新：{formatTs(detail.updated_at)}
                </div>
              ) : null}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="cursor-pointer"
              onClick={load}
              title="刷新"
              disabled={loading}
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>

          {/* Body */}
          <div className="flex-1 flex flex-col min-h-0">
            {loading ? (
              <div className="p-4 text-muted-foreground">加载中...</div>
            ) : error ? (
              <div className="p-4 text-destructive">{error}</div>
            ) : (
              <TicketMessageList
                subject={detail?.subject || ""}
                messages={detail?.message || []}
              />
            )}

            {/* Footer */}
            <div className="relative">
              <MessageInput
                value={input}
                onValueChange={setInput}
                onSendMessage={handleSend}
                disabled={sending || detail?.status === 1}
                placeholder={
                  detail?.status === 1
                    ? "工单已关闭，无法回复"
                    : sending
                    ? "发送中..."
                    : "输入回复内容，Enter 发送"
                }
                showExtras={false}
              />
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  )
}
