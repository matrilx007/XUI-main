"use client"

import { useState } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { format } from "date-fns"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeHighlight from "rehype-highlight"
import { X, Maximize2, Minimize2 } from "lucide-react"
import rehypeRaw from "rehype-raw"

import type { UserKnowledgeItem } from "@/api/user"
import { cn } from "@/lib/utils"

interface MarkdownViewerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  item: UserKnowledgeItem | null
  className?: string
}

/**
 * 知识库文档 Markdown 查看器（支持全屏切换）
 */
export function MarkdownViewer({
  open,
  onOpenChange,
  item,
  className,
}: MarkdownViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  if (!item) return null

  // 关闭时退出全屏，避免下次打开仍是全屏
  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setIsFullscreen(false)
    }
    onOpenChange(nextOpen)
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Portal>
        {/* 背景遮罩 */}
        <DialogPrimitive.Overlay
          aria-describedby={undefined}
          className={cn(
            "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
          )}
        />

        {/* 内容容器 */}
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className={cn(
            `
            fixed z-50
            flex flex-col
            bg-background
            outline-none
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0
          `,
            isFullscreen
              ? `
                inset-0
                m-0
                w-screen h-screen
                rounded-none
              `
              : `
                left-1/2 top-1/2
                -translate-x-1/2 -translate-y-1/2
                w-full max-w-4xl
                max-h-[80vh]
                rounded-lg
                border
                shadow-lg
              `,
            className
          )}
        >
          <DialogPrimitive.DialogTitle className="hidden"/>
          {/* 顶部栏 */}
          <header className="shrink-0 border-b px-6 py-3 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-lg font-semibold truncate">
                {item.title}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>
                  更新时间：
                  {format(item.updated_at * 1000, "yyyy-MM-dd HH:mm")}
                </span>
                <span className="text-border">|</span>
                <span>分类：{item.category}</span>
              </div>
            </div>

            {/* 右侧操作：全屏切换 + 关闭 */}
            <div className="flex items-center gap-2">
              {/* 全屏切换按钮 */}
              <button
                type="button"
                onClick={() => setIsFullscreen((v) => !v)}
                className="
                  inline-flex items-center justify-center
                  rounded-full border bg-background/80
                  h-8 w-8
                  text-muted-foreground hover:text-foreground
                  shadow-sm hover:shadow
                  transition
                  cursor-pointer
                "
                aria-label={isFullscreen ? "退出全屏" : "全屏查看"}
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>

              {/* 关闭按钮 */}
              <DialogPrimitive.Close
                className="
                  inline-flex items-center justify-center
                  rounded-full border bg-background/80
                  h-8 w-8
                  text-muted-foreground hover:text-foreground
                  shadow-sm hover:shadow
                  transition
                  cursor-pointer
                "
                aria-label="关闭"
              >
                <X className="h-4 w-4" />
              </DialogPrimitive.Close>
            </div>
          </header>

          {/* 内容区域：注意 min-h-0，保证 flex 下可滚动 */}
          <main className="flex-1 min-h-0 overflow-auto px-6 py-4">
            <article className="prose prose-sm sm:prose base lg:prose-lg dark:prose-invert max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, rehypeHighlight]}
                urlTransform={(url) => url}
              >
                {item.body || ""}
              </ReactMarkdown>
            </article>
          </main>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
