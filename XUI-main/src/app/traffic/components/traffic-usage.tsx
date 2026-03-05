import { useEffect, useState } from "react"
import { Activity, Calendar } from "lucide-react"
import { fetchUserSubscribe } from "@/api/user"
import { formatBytes } from "@/utils/byte-format"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { format } from 'date-fns';

export function TrafficUsage() {
  const [subscribe, setSubscribe] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const subscribeRes = await fetchUserSubscribe()
        setSubscribe(subscribeRes.data)
      } catch (err: any) {
        setError(err.message || "加载失败")
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) return <div className="p-4">加载中...</div>
  if (error) return <div className="text-red-500 p-4">{error}</div>

  const usedTraffic = subscribe.u + subscribe.d
  const totalTraffic = subscribe.transfer_enable
  const remainingTraffic = totalTraffic - usedTraffic
  const usagePercentage = totalTraffic > 0 ? (usedTraffic / totalTraffic) * 100 : 0

  return (
    <Card className="
      @container/card
      relative
      border
      bg-linear-to-t from-primary/5 to-card
      dark:bg-card
      shadow-xs
    ">
      <CardHeader>
        <CardDescription className="text-sm">流量使用情况</CardDescription>
        <CardTitle className="flex items-baseline gap-3">
          <span className="text-sm font-medium text-muted-foreground">
            已用流量
          </span>
          <span className="text-3xl font-semibold tabular-nums @[250px]/card:text-4xl">
            {formatBytes(usedTraffic)}
          </span>
        </CardTitle>
        <CardAction className="flex gap-2">
          <Badge variant="default" className="text-xs">
            <Calendar />
            <span>{format(new Date(subscribe.expired_at * 1000), 'yyyy-MM-dd')} 到期</span>
          </Badge>
          <Badge variant="default">
            <Activity className="h-4 w-4" />
          </Badge>
        </CardAction>
      </CardHeader>

      <CardFooter className="flex-col items-start gap-4">
        <div className="w-full space-y-2.5">
          <Progress value={usagePercentage} className="h-2.5" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span className="font-medium">{usagePercentage.toFixed(1)}% 已使用</span>
            <span className="font-medium">{(100 - usagePercentage).toFixed(1)}% 剩余</span>
          </div>
        </div>

        <div className="w-full text-sm">
          <span className="text-muted-foreground">剩余流量 </span>
          <span className="font-semibold text-base">{formatBytes(remainingTraffic)}</span>
          <span className="mx-2 text-muted-foreground">/</span>
          <span className="text-muted-foreground">总流量 </span>
          <span className="font-semibold text-base">{formatBytes(totalTraffic)}</span>
        </div>
      </CardFooter>
    </Card>
  )
}
