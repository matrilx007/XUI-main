import { CheckSquare, Activity, Crown, Wallet } from "lucide-react"
import { fetchUserInfo, fetchUserConfig, fetchUserSubscribe, fetchUserStat } from "@/api/user";
import { useEffect, useState } from "react";
import { format, differenceInDays } from 'date-fns';
import { Badge } from "@/components/ui/badge"
import { formatBytes } from "@/utils/byte-format"

import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function SectionCards() {
  const [userInfo, setUserInfo] = useState<any>(null)
  const [config, setConfig] = useState<any>(null)
  const [subscribe, setSubscribe] = useState<any>(null)
  const [stat, setStat] = useState<number[]>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [infoRes, configRes, subscribeRes, statRes] = await Promise.all([
          fetchUserInfo(),
          fetchUserConfig(),
          fetchUserSubscribe(),
          fetchUserStat(),
        ]);

        setUserInfo(infoRes.data)
        setConfig(configRes.data)
        setSubscribe(subscribeRes.data)
        setStat(statRes.data)
      } catch (err: any) {
        setError(err.message || "加载失败")
      } finally {
        setLoading(false)
      }
    };

    loadData();
  }, []);

  if (loading) return <div className="p-4">加载中...</div>;
  if (error) return <div className="text-red-500 p-4">{error}</div>;

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>会员到期</CardDescription>

          {/* ---- 判断是否订阅 ---- */}
          {subscribe.plan_id ? (
            <>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {subscribe.expired_at && subscribe.expired_at > 0
                  ? format(new Date(subscribe.expired_at * 1000), 'yyyy-MM-dd')
                  : '永不过期'
                }
              </CardTitle>
              <CardAction>
                <Badge variant="default">
                  <Crown />
                </Badge>
              </CardAction>
            </>
          ) : (
            <>
              {/* 未订阅状态 */}
              <CardTitle className="text-2xl font-semibold text-muted-foreground tabular-nums @[250px]/card:text-3xl">
                暂无订阅
              </CardTitle>
              <CardAction>
                <Badge variant="outline">
                  <Crown />
                </Badge>
              </CardAction>
            </>
          )}
        </CardHeader>

        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          {subscribe.plan_id ? (
            <>
              <div className="line-clamp-1 flex gap-2 font-medium">
                您已加入 {Math.abs(differenceInDays(userInfo.created_at * 1000, Date.now()))} 天
              </div>
              <div className="text-muted-foreground">
                {subscribe.expired_at && subscribe.expired_at > 0
                  ? `距离会员到期时间 ${Math.max(0, differenceInDays(subscribe.expired_at * 1000, Date.now()))} 天`
                  : '永久会员，享受无限制服务'
                }
              </div>
            </>
          ) : (
            <>
              <div className="line-clamp-1 flex gap-2 font-medium">
                当前未订阅任何套餐
              </div>
              <div className="text-muted-foreground">
                订阅套餐以解锁更多高级功能
              </div>
            </>
          )}
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>账户余额</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            ¥ {(userInfo.balance / 100).toFixed(2)}
          </CardTitle>
          <CardAction>
            <Badge variant="default">
              <Wallet />
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            佣金金额 ¥ {(userInfo.commission_balance / 100).toFixed(2)}
          </div>
          <div className="text-muted-foreground">
            余额充值
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>已用流量</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {formatBytes(subscribe.u + subscribe.d)}
          </CardTitle>
          <CardAction>
            <Badge variant="default">
              <Activity />
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            总流量 {formatBytes(subscribe.transfer_enable)}
          </div>
          <div className="text-muted-foreground">
            剩余流量 {formatBytes(subscribe.transfer_enable - subscribe.u - subscribe.d)}
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>待办工单</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {stat[1]}
          </CardTitle>
          <CardAction>
            <Badge variant="default">
              <CheckSquare />
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            已关闭工单：{stat[2]}
          </div>
          <div className="text-muted-foreground">
            查看工单
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
