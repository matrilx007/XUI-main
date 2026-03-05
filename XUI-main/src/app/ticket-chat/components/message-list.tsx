"use client"

import * as React from "react"
import { format, isToday, isYesterday } from "date-fns"
import { User, Headset } from "lucide-react"

import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

import type { UserTicketMessageItem } from "@/api/user"

function formatDateHeader(dateString: string) {
  const date = new Date(dateString)
  if (isToday(date)) return "Today"
  if (isYesterday(date)) return "Yesterday"
  return format(date, "EEEE, MMMM d")
}

function formatMessageTime(sec: number) {
  const date = new Date(sec * 1000)
  if (isToday(date)) return format(date, "HH:mm")
  if (isYesterday(date)) return `Yesterday ${format(date, "HH:mm")}`
  return format(date, "MMM d, HH:mm")
}

function groupMessagesByDay(messages: UserTicketMessageItem[]) {
  const groups: { date: string; messages: UserTicketMessageItem[] }[] = []
  messages.forEach((m) => {
    const d = format(new Date(m.created_at * 1000), "yyyy-MM-dd")
    const last = groups[groups.length - 1]
    if (last && last.date === d) last.messages.push(m)
    else groups.push({ date: d, messages: [m] })
  })
  return groups
}

export function TicketMessageList({
  subject,
  messages,
}: {
  subject: string
  messages: UserTicketMessageItem[]
}) {
  const bottomRef = React.useRef<HTMLDivElement>(null)

  const sorted = React.useMemo(() => {
    return [...messages].sort((a, b) => a.created_at - b.created_at)
  }, [messages])

  const groups = React.useMemo(() => groupMessagesByDay(sorted), [sorted])

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "auto" })
  }, [messages.length])

  return (
    <ScrollArea className="flex-1 min-h-0 px-4">
      <div className="space-y-4 py-4">
        {groups.length === 0 ? (
          <div className="text-sm text-muted-foreground">暂无消息</div>
        ) : null}

        {groups.map((g) => (
          <div key={g.date}>
            <div className="flex items-center justify-center py-2">
              <div className="text-xs text-muted-foreground bg-background px-3 py-1 rounded-full border">
                {formatDateHeader(g.date)}
              </div>
            </div>

            <div className="space-y-2">
              {g.messages.map((m, idx) => {
                const isOwn = !!m.is_me
                const content = m.message || ""

                // ✅ 双方都适用：同一方连续消息只在第一条显示头像
                const prev = g.messages[idx - 1]
                const showAvatar = idx === 0 || !!prev?.is_me !== isOwn

                return (
                  <div
                    key={m.id}
                    className={cn("flex gap-3 group mx-5", isOwn && "flex-row-reverse")}
                  >
                    {/* ✅ 头像位：双方都保留 w-8，保证对齐 */}
                    <div className="w-8">
                      {showAvatar ? (
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="text-xs">
                            {isOwn ? (
                              <User className="h-5 w-5" />
                            ) : (
                              <Headset className="h-5 w-5" />
                            )}
                          </AvatarFallback>
                        </Avatar>
                      ) : null}
                    </div>

                    <div className={cn("flex-1 max-w-[65%] mt-1", isOwn && "flex flex-col items-end")}>
                      {/* ✅ 名称：双方都可显示（仅在显示头像时显示，避免重复） */}
                      {showAvatar ? (
                        <div
                          className={cn(
                            "text-sm font-medium mb-1",
                            isOwn ? "text-right" : "text-foreground"
                          )}
                        >
                          {isOwn ? "我" : "客服"}
                        </div>
                      ) : null}

                      <div className="relative">
                        <div
                          className={cn(
                            "rounded-lg px-3 py-2 text-sm break-words",
                            isOwn ? "bg-primary text-primary-foreground" : "bg-muted"
                          )}
                        >
                          <p className={content ? "" : "text-muted-foreground"}>
                            {content || "(空消息)"}
                          </p>

                          <div
                            className={cn(
                              "flex items-center gap-1 mt-1 text-xs",
                              isOwn
                                ? "text-primary-foreground/70 justify-end"
                                : "text-muted-foreground"
                            )}
                          >
                            <span>{formatMessageTime(m.created_at)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}
