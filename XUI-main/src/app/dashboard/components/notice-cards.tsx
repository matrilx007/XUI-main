"use client"

import { useEffect, useState } from "react"
import { format } from "date-fns"
import { Megaphone } from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import { fetchUserNotices } from "@/api/user"
import type { UserNoticeItem, UserKnowledgeItem } from "@/api/user"
import { MarkdownViewer } from "../../../components/markdown-viewer" // 路径按你项目实际调整

interface NoticeListProps {
  className?: string
}

export function NoticeList({ className }: NoticeListProps) {
  const [notices, setNotices] = useState<UserNoticeItem[] | null>(null)
  const [total, setTotal] = useState<number>(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 当前选中的公告（转换成 MarkdownViewer 需要的结构）
  const [activeItem, setActiveItem] = useState<UserKnowledgeItem | null>(null)
  const [viewerOpen, setViewerOpen] = useState(false)

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)

      const res = await fetchUserNotices()
      setNotices(res.data || [])
      setTotal(res.total ?? 0)
    } catch (err: any) {
      setError(err.message || "加载失败")
      setNotices(null)
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  // 将公告转换为 MarkdownViewer 使用的 UserKnowledgeItem 结构
  const mapNoticeToKnowledgeItem = (notice: UserNoticeItem): UserKnowledgeItem => {
    return {
      id: notice.id,
      category: "公告", // 也可以用 notice.tags.join(",") 或其他分类逻辑
      title: notice.title,
      body: notice.content, // markdown 内容
      updated_at: notice.updated_at || notice.created_at,
    }
  }

  const handleOpenNotice = (notice: UserNoticeItem) => {
    const item = mapNoticeToKnowledgeItem(notice)
    setActiveItem(item)
    setViewerOpen(true)
  }

  const handleViewerOpenChange = (open: boolean) => {
    setViewerOpen(open)
    if (!open) {
      setActiveItem(null)
    }
  }

  return (
    <>
      <Card className={cn("flex flex-col h-full", className)}>
        {/* 头部标题放进卡片 */}
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Megaphone className="h-5 w-5" />
            <span>公告通知（{total}）</span>
          </CardTitle>
        </CardHeader>

        {/* 内容区域可滚动：只显示列表，不显示正文 */}
        <CardContent className="flex-1 overflow-y-auto space-y-4 pr-2">
          {loading && (
            <div className="text-sm text-muted-foreground">加载中...</div>
          )}

          {error && !loading && (
            <div className="text-sm text-red-500">{error}</div>
          )}

          {!loading && !error && (!notices || notices.length === 0) && (
            <div className="text-sm text-muted-foreground">暂无公告内容</div>
          )}

          {!loading && !error && notices && notices.length > 0 && (
            <div className="space-y-3">
              {notices.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenNotice(item)}
                  className="w-full text-left border rounded-md p-4 space-y-2 bg-background hover:bg-accent/40 transition-colors cursor-pointer"
                >
                  {/* 标题 + 标签 */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-base font-semibold line-clamp-1">
                      {item.title}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {item.tags?.map((tag, index) => (
                        <Badge key={index} variant="default" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* 时间 */}
                  <div className="text-muted-foreground text-xs">
                    发布时间：{format(item.created_at * 1000, "yyyy-MM-dd HH:mm")}
                  </div>

                  {/* 简短摘要（从 Markdown 文本里简单截取） */}
                  <div className="text-xs text-muted-foreground line-clamp-2">
                    {item.content.replace(/[#>*_`[\]]/g, "").slice(0, 80)}…
                  </div>
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Markdown 全屏查看器（复用你现有的组件） */}
      <MarkdownViewer
        open={viewerOpen}
        onOpenChange={handleViewerOpenChange}
        item={activeItem}
      />
    </>
  )
}
