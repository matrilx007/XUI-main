"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis, ResponsiveContainer } from "recharts"
import { formatBytes } from "@/utils/byte-format"

import { useIsMobile } from "@/hooks/use-mobile"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

import { fetchUserTrafficLog } from "@/api/user" // <- 确保路径正确

export const description = "An interactive area chart (traffic logs)"

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  desktop: {
    label: "Desktop",
    color: "var(--primary)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--primary)",
  },
} satisfies ChartConfig

type TrafficItem = {
  d: number
  u: number
  record_at: number // seconds
  server_rate?: string
  user_id?: number
}

type Metric = "total" | "d" | "u"

function formatDateKey(date: Date) {
  // 返回 YYYY-MM-DD，方便比对和在图表中使用
  const y = date.getFullYear()
  const m = (date.getMonth() + 1).toString().padStart(2, "0")
  const d = date.getDate().toString().padStart(2, "0")
  return `${y}-${m}-${d}`
}

function buildSeriesFromApi(items: TrafficItem[], days: number, referenceDate = new Date()) {
  // referenceDate 作为结束日（包含），向前填充 days 天
  const end = new Date(referenceDate)
  end.setHours(0, 0, 0, 0)

  const map = new Map<string, { d: number; u: number }>()
  for (const it of items) {
    try {
      const dt = new Date(it.record_at * 1000)
      dt.setHours(0, 0, 0, 0)
      const key = formatDateKey(dt)
      // 如果服务器给了多条同一天，合并（累加）
      const prev = map.get(key)
      if (prev) {
        map.set(key, { d: prev.d + (it.d || 0), u: prev.u + (it.u || 0) })
      } else {
        map.set(key, { d: it.d || 0, u: it.u || 0 })
      }
    } catch (e) {
      /* ignore malformed record */
    }
  }

  const out: { date: string; d: number; u: number; total: number }[] = []
  for (let i = days - 1; i >= 0; i--) {
    const day = new Date(end)
    day.setDate(end.getDate() - i)
    const key = formatDateKey(day)
    const val = map.get(key) || { d: 0, u: 0 }
    out.push({
      date: key,
      d: val.d,
      u: val.u,
      total: val.d + val.u,
    })
  }
  return out
}

export function ChartAreaInteractive() {
  const isMobile = useIsMobile()
  const [timeRange, setTimeRange] = React.useState<"30d" | "7d">("30d")
  const [metric, setMetric] = React.useState<Metric>("total")
  const [data, setData] = React.useState<
    { date: string; d: number; u: number; total: number }[] | null
  >(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d")
    }
  }, [isMobile])

  React.useEffect(() => {
    // 依据 timeRange 拉取对应天数的数据
    const days = timeRange === "7d" ? 7 : 30

    let cancelled = false
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        // 我们把 pageSize 设为 days（假设后端按时间倒序返回最近的记录）
        const resp = await fetchUserTrafficLog(1, days)
        // 接口返回格式是 { status,message,data:[...] }，上面给出的示例中 data 是数组
        const items: TrafficItem[] = (resp as any).data || []
        // 以当前日期为参考（也可按后端返回的最晚一条日期为参考；这里用 now）
        const series = buildSeriesFromApi(items, days, new Date())
        if (!cancelled) setData(series)
      } catch (err: any) {
        if (!cancelled) setError(err?.message || "加载流量数据失败")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [timeRange])

  // UI loading / error
  if (loading) {
    return (
      <Card className="@container/card">
        <CardHeader>
          <CardTitle>Total Visitors</CardTitle>
          <CardDescription>加载中...</CardDescription>
        </CardHeader>
        <CardContent className="p-4">加载中...</CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="@container/card">
        <CardHeader>
          <CardTitle>流量细明</CardTitle>
          <CardDescription className="text-red-500">{error}</CardDescription>
        </CardHeader>
        <CardContent className="p-4">加载失败</CardContent>
      </Card>
    )
  }

  const chartData = data ?? [] // 若为空则传空数组（图表显示为空）
  const areaKey = metric === "total" ? "total" : metric // "d" or "u" or "total"

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>流量细明</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">所选范围的总计</span>
          <span className="@[540px]/card:hidden">选择范围</span>
        </CardDescription>
        <CardAction className="flex items-center gap-2">
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={(v) => v && setTimeRange(v as "30d" | "7d")}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
          >
            <ToggleGroupItem value="30d">近30天</ToggleGroupItem>
            <ToggleGroupItem value="7d">近7天</ToggleGroupItem>
          </ToggleGroup>

          <Select value={timeRange} onValueChange={(v) => setTimeRange(v as "30d" | "7d")}>
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 30 days" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="30d" className="rounded-lg">近30天</SelectItem>
              <SelectItem value="7d" className="rounded-lg">近7天</SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>

      <CardContent className="px-2 pt-2 sm:px-4 sm:pt-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex gap-2">
            <ToggleGroup
              type="single"
              value={metric}
              onValueChange={(v) => v && setMetric(v as Metric)}
              className="bg-transparent"
            >
              <ToggleGroupItem value="total">总量</ToggleGroupItem>
              <ToggleGroupItem value="u">上行</ToggleGroupItem>
              <ToggleGroupItem value="d">下行</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div className="text-sm text-muted-foreground">显示：{metric === "total" ? "总量" : metric === "d" ? "上行" : "下行"}</div>
        </div>

        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="fillMetric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-mobile)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-mobile)" stopOpacity={0.1} />
                </linearGradient>
              </defs>

              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(value) => {
                  try {
                    const date = new Date(value)
                    return date.toLocaleDateString("zh-CN", { month: "short", day: "numeric" })
                  } catch {
                    return value
                  }
                }}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(value) => {
                      try {
                        return new Date(value).toLocaleDateString("zh-CN", { month: "short", day: "numeric" })
                      } catch {
                        return String(value)
                      }
                    }}
                    indicator="dot"
                    formatter={(value: any, name: any) => {
                      const labelMap: Record<string, string> = {
                        u: "上行",
                        d: "下行",
                        total: "总量",
                      }

                      const text = labelMap[name] ?? name
                      return `${text}: ${formatBytes(Number(value))}`
                    }}
                  />
                }
              />
              <Area
                dataKey={areaKey}
                type="natural"
                fill="url(#fillMetric)"
                stroke="var(--color-mobile)"
                stackId="a"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
