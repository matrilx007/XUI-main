"use client"

import { useEffect, useState, type FormEvent } from "react"
import { format } from "date-fns"
import { Search } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import { fetchUserKnowledge } from "@/api/user"
import type { UserKnowledgeItem } from "@/api/user"
import { MarkdownViewer } from "@/components/markdown-viewer"

// data 结构：{ [category: string]: UserKnowledgeItem[] }
type KnowledgeByCategory = Record<string, UserKnowledgeItem[]>

export function KnowledgeCards() {
  const [knowledge, setKnowledge] = useState<KnowledgeByCategory | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 搜索关键词
  const [keyword, setKeyword] = useState("")

  // 当前选中的知识文档
  const [activeItem, setActiveItem] = useState<UserKnowledgeItem | null>(null)
  const [viewerOpen, setViewerOpen] = useState(false)

  // 抽一个通用的加载函数，支持传 keyword
  const loadData = async (searchKeyword: string = "") => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetchUserKnowledge(searchKeyword) // language 用默认 zh-CN
      setKnowledge(res.data)
    } catch (err: any) {
      setError(err.message || "加载失败")
      setKnowledge(null)
    } finally {
      setLoading(false)
    }
  }

  // 首次加载（不带关键词）
  useEffect(() => {
    loadData()
  }, [])

  const handleOpenItem = (item: UserKnowledgeItem) => {
    setActiveItem(item)
    setViewerOpen(true)
  }

  const handleViewerOpenChange = (open: boolean) => {
    setViewerOpen(open)
    if (!open) {
      setActiveItem(null)
    }
  }

  // 搜索提交
  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // 去掉前后空格再搜索
    const k = keyword.trim()
    loadData(k)
  }

  if (loading) return <div className="p-4">加载中...</div>
  if (error) return <div className="p-4 text-red-500">{error}</div>

  const hasKnowledge = knowledge && Object.keys(knowledge).length > 0

  return (
    <>
      <div className="space-y-6">
        {/* 搜索栏 */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          {/* 输入框部分 */}
          <div className="relative flex-1">
            {/* 左侧图标按钮 */}
            <button
              type="submit"
              className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* 输入框 */}
            <Input
              placeholder="输入关键字搜索文档（支持标题和正文）"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full pl-8"  // 给左图标留空间
            />
          </div>

          {/* 右侧按钮：仍然保留放大镜 + 搜索文字 */}
          <Button type="submit" className="sm:w-auto flex items-center gap-2 cursor-pointer">
            <Search className="h-4 w-4" />
            搜索
          </Button>
        </form>

        {/* 内容区域 */}
        {!hasKnowledge ? (
          <div className="p-4 text-sm text-muted-foreground">
            {keyword ? "未找到匹配的知识文档" : "暂无知识库内容"}
          </div>
        ) : (
          Object.entries(knowledge).map(([category, items]) => (
            <div key={category} className="space-y-3">
              {/* 分类标题 */}
              <h3 className="text-xl font-semibold">{category}</h3>

              {/* 当前分类下的文章卡片 */}
              <div
                className={`grid gap-4 ${
                  items.length === 1
                    ? "grid-cols-1"
                    : "sm:grid-cols-2 lg:grid-cols-2"
                }`}
              >

                {items.map((item) => (
                  <Card
                    key={item.id}
                    className="border cursor-pointer hover:shadow-sm transition-shadow"
                    onClick={() => handleOpenItem(item)}
                  >
                    <CardContent className="space-y-3 pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-lg font-bold truncate">
                          {item.title}
                        </div>
                        <Badge
                          variant="default"
                          className="text-xs flex-shrink-0"
                        >
                          {item.category}
                        </Badge>
                      </div>
                      <div className="text-muted-foreground flex items-center gap-2 text-sm">
                        更新时间：
                        {format(item.updated_at * 1000, "yyyy-MM-dd HH:mm")}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Markdown 全屏查看器 */}
      <MarkdownViewer
        open={viewerOpen}
        onOpenChange={handleViewerOpenChange}
        item={activeItem}
      />
    </>
  )
}
