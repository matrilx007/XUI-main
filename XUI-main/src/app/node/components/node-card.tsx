"use client"

import { useEffect, useMemo, useState } from "react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import { Server, Wifi, WifiOff, Clock, Tag } from "lucide-react"
import { Icon } from '@iconify/react'

import { fetchUserServers } from "@/api/user"
import type { UserServerItem } from "@/api/user"

// 将emoji国旗转换为国家代码
function emojiToCountryCode(emoji: string): string | null {
  const emojiToCode: Record<string, string> = {
    '🇺🇸': 'us', '🇭🇰': 'hk', '🇯🇵': 'jp', '🇸🇬': 'sg', '🇬🇧': 'gb',
    '🇩🇪': 'de', '🇫🇷': 'fr', '🇨🇦': 'ca', '🇦🇺': 'au', '🇰🇷': 'kr',
    '🇹🇼': 'tw', '🇳🇱': 'nl', '🇮🇹': 'it', '🇪🇸': 'es', '🇸🇪': 'se',
    '🇨🇭': 'ch', '🇮🇳': 'in', '🇧🇷': 'br', '🇷🇺': 'ru', '🇹🇭': 'th',
    '🇲🇾': 'my', '🇻🇳': 'vn', '🇵🇭': 'ph', '🇮🇩': 'id', '🇦🇪': 'ae',
    '🇸🇦': 'sa', '🇹🇷': 'tr', '🇮🇱': 'il', '🇪🇬': 'eg', '🇿🇦': 'za',
    '🇦🇷': 'ar', '🇲🇽': 'mx', '🇨🇱': 'cl', '🇨🇴': 'co', '🇵🇪': 'pe',
    '🇳🇿': 'nz', '🇳🇴': 'no', '🇩🇰': 'dk', '🇫🇮': 'fi', '🇦🇹': 'at',
    '🇧🇪': 'be', '🇨🇿': 'cz', '🇭🇺': 'hu', '🇵🇱': 'pl', '🇵🇹': 'pt',
    '🇬🇷': 'gr', '🇺🇦': 'ua', '🇧🇬': 'bg', '🇷🇴': 'ro', '🇭🇷': 'hr',
    '🇮🇪': 'ie', '🇱🇺': 'lu', '🇮🇸': 'is', '🇱🇮': 'li', '🇲🇹': 'mt'
  }
  return emojiToCode[emoji] || null
}

// 解析节点名称，提取emoji国旗并转换为国家代码
function parseNodeName(name: string): { countryCode: string | null; displayName: string } {
  // 匹配开头的emoji国旗字符
  const flagMatch = name.match(/^(🇦🇪|🇦🇷|🇦🇹|🇦🇺|🇧🇪|🇧🇬|🇧🇷|🇨🇦|🇨🇭|🇨🇱|🇨🇴|🇨🇿|🇩🇪|🇩🇰|🇪🇬|🇪🇸|🇫🇮|🇫🇷|🇬🇧|🇬🇷|🇭🇰|🇭🇷|🇭🇺|🇮🇩|🇮🇪|🇮🇱|🇮🇳|🇮🇸|🇮🇹|🇯🇵|🇰🇷|🇱🇮|🇱🇺|🇲🇹|🇲🇽|🇲🇾|🇳🇱|🇳🇴|🇳🇿|🇵🇪|🇵🇭|🇵🇱|🇵🇹|🇷🇴|🇷🇺|🇸🇦|🇸🇪|🇸🇬|🇹🇭|🇹🇷|🇹🇼|🇺🇦|🇺🇸|🇻🇳|🇿🇦)\s*/);

  if (flagMatch) {
    const emoji = flagMatch[1];
    const countryCode = emojiToCountryCode(emoji);
    const displayName = name.replace(flagMatch[0], '').trim(); // 移除emoji和后面的空格
    // 如果移除emoji后没有内容，则使用原名称但不显示emoji（因为会用图标代替）
    return { countryCode, displayName: displayName || name.replace(/^🇦🇪|🇦🇷|🇦🇹|🇦🇺|🇧🇪|🇧🇬|🇧🇷|🇨🇦|🇨🇭|🇨🇱|🇨🇴|🇨🇿|🇩🇪|🇩🇰|🇪🇬|🇪🇸|🇫🇮|🇫🇷|🇬🇧|🇬🇷|🇭🇰|🇭🇷|🇭🇺|🇮🇩|🇮🇪|🇮🇱|🇮🇳|🇮🇸|🇮🇹|🇯🇵|🇰🇷|🇱🇮|🇱🇺|🇲🇹|🇲🇽|🇲🇾|🇳🇱|🇳🇴|🇳🇿|🇵🇪|🇵🇭|🇵🇱|🇵🇹|🇷🇴|🇷🇺|🇸🇦|🇸🇪|🇸🇬|🇹🇭|🇹🇷|🇹🇼|🇺🇦|🇺🇸|🇻🇳|🇿🇦/, '').trim() || 'Server' };
  }

  return { countryCode: null, displayName: name };
}

function formatRate(rate?: string | number | null) {
  const n = typeof rate === "string" ? Number(rate) : (rate ?? 1)
  if (!Number.isFinite(n)) return "×1.00"
  return `×${n.toFixed(2)}`
}

function formatLastCheck(v?: string | null) {
  if (!v) return "暂无"

  let d: Date

  // 纯数字（时间戳）
  if (/^\d+$/.test(v)) {
    const ts = Number(v)
    // 秒级时间戳 → 转毫秒
    d = new Date(ts < 1e12 ? ts * 1000 : ts)
  } else {
    d = new Date(v)
  }

  if (Number.isNaN(d.getTime())) return v

  return format(d, "yyyy-MM-dd HH:mm")
}


function OnlineBadge({ online }: { online: number }) {
  const isOnline = online === 1
  return (
    <Badge
      variant={isOnline ? "default" : "outline"}
      className={cn(
        "gap-1 tabular-nums",
        isOnline ? "border-transparent" : "text-muted-foreground"
      )}
    >
      {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
      {isOnline ? "在线" : "离线"}
    </Badge>
  )
}

function NodeCard({ node }: { node: UserServerItem }) {
  const { countryCode, displayName } = parseNodeName(node.name)

  return (
    <Card className="@container/card rounded-xl">
      <CardHeader className="pb-0">
        <CardDescription className="flex items-center gap-2">
          <Server className="h-4 w-4 text-muted-foreground" />
          节点
        </CardDescription>

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-base font-semibold leading-none tracking-tight truncate">
              <div className="flex items-center gap-2">
                {countryCode && (
                  <Icon icon={`circle-flags:${countryCode}`} className="text-xl shrink-0" />
                )}
                <span className="truncate">{displayName}</span>
              </div>
            </CardTitle>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="rounded-md border bg-muted/40 px-2 py-0.5">
                {node.type}
              </span>
              <span className="font-mono tabular-nums">{formatRate(node.rate)}</span>
            </div>
          </div>

          <CardAction className="flex items-center gap-2">
            <OnlineBadge online={node.is_online} />
          </CardAction>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="mt-2 grid gap-2">
          {/* tags */}
          <div className="flex items-start gap-2">
            <Tag className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
            <div className="flex flex-wrap gap-2">
              {node.tags?.length ? (
                node.tags.map((t: any, i: number) => (
                  <Badge key={i} variant="secondary" className="text-xs px-2 py-0">
                    {String(t)}
                  </Badge>
                ))
              ) : (
                <span className="text-xs text-muted-foreground">无标签</span>
              )}
            </div>
          </div>

          {/* last check */}
          <div className="flex items-center gap-2 text-xs">
            <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground">最近检测</span>
            <span className="font-medium tabular-nums">{formatLastCheck(node.last_check_at)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function ServerNodeList(props: { className?: string }) {
  const [nodes, setNodes] = useState<UserServerItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchUserServers()
        setNodes(res?.data ?? [])
      } catch (e: any) {
        setError(e?.message || "加载失败")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const onlineCount = useMemo(() => nodes.filter((n) => n.is_online === 1).length, [nodes])

  if (loading) return <div className={cn("p-4 text-sm text-muted-foreground", props.className)}>加载中...</div>
  if (error) return <div className={cn("p-4 text-sm text-destructive", props.className)}>{error}</div>

  return (
    <div className={cn("space-y-4", props.className)}>
      {/* 顶部概览条（对齐 SectionCards 的信息密度） */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="text-sm font-medium">节点列表</div>
          <Badge variant="outline" className="tabular-nums">
            共 {nodes.length} 个
          </Badge>
          <Badge variant="outline" className="tabular-nums">
            在线 {onlineCount}
          </Badge>
        </div>
      </div>

      {/* 渐变卡片网格（对齐你 SectionCards 的渐变选择器） */}
      <div className="*:data-[slot=card]:from-primary/5 
				*:data-[slot=card]:to-card 
				dark:*:data-[slot=card]:bg-card 
				*:data-[slot=card]:bg-linear-to-t 
				*:data-[slot=card]:shadow-xs
				grid gap-4
				sm:grid-cols-1
				lg:grid-cols-2
				xl:grid-cols-3
				2xl:grid-cols-4">
				{nodes.map((n) => (
					<NodeCard key={n.id} node={n} />
				))}
			</div>
    </div>
  )
}
