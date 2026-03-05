"use client"

import { useEffect, useState } from "react"
import { format } from "date-fns"
import { Sparkles, Check, LinkIcon, ShoppingCart, Gem } from "lucide-react"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useNavigate } from "react-router-dom"

import { fetchUserSubscribe } from "@/api/user"
import type { UserSubscribeResponse } from "@/api/user"
import { formatBytes } from "@/utils/byte-format"

export function CurrentSubscriptionCard({ className }: { className?: string }) {
  const [sub, setSub] = useState<UserSubscribeResponse["data"] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const [panPrice, setPanPrice] = useState<string | number>("")
  const [panTime, setPanTime] = useState<string>("")

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchUserSubscribe()
        setSub(res.data)
        getSubAmount(res.data)
      } catch (err: any) {
        setError(err.message || "订阅信息加载失败")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="p-4">加载中...</div>
  if (error) return <div className="p-4 text-red-500">{error}</div>
  if (!sub) return <div className="p-4 text-muted-foreground">暂无订阅信息</div>

  // 是否有有效订阅计划
  const hasPlan = !!sub.plan_id && !!sub.plan

  // “没有订阅”的 UI
  if (!hasPlan) {
    return (
      <Card
        className={cn(
          "flex flex-col pt-0 border-dashed border-muted-foreground/40 relative shadow-sm",
          className
        )}
        aria-label="当前订阅信息（未订阅）"
      >
        <div className="absolute start-0 -top-3 w-full">
          <Badge className="mx-auto flex w-fit gap-1.5 rounded-full font-medium">
            <Sparkles className="!size-4" />
            <span>未订阅</span>
          </Badge>
        </div>

        <CardHeader className="space-y-2 pt-8 text-center">
          <CardTitle className="text-2xl">您当前没有订阅套餐</CardTitle>
          <p className="text-muted-foreground text-sm text-balance">
            订阅邮箱：{sub.email}
          </p>
        </CardHeader>

        {/* ✨ 新增的内容 */}
        <CardContent className="flex flex-1 flex-col items-center justify-center space-y-4 text-center">
          {/* 大图标 */}
          <div className="bg-muted/40 rounded-full p-5 shadow-sm">
            <ShoppingCart className="size-12 text-primary/70" />
          </div>

          <div className="space-y-2 text-muted-foreground text-sm">
            <p>您当前尚未购买任何订阅计划，暂无法享受会员权益与高配流量。</p>
            <p>升级订阅即可体验更快的服务与更多高级能力。</p>
          </div>
        </CardContent>

        <CardFooter>
          <Button
            className="w-full cursor-pointer flex items-center justify-center gap-2"
            size="lg"
            variant="default"
            onClick={() => navigate("/shop")}
          >
            <Gem className="size-4" />
            订阅套餐
          </Button>
        </CardFooter>
      </Card>
    )
  }

  function getSubAmount(s: UserSubscribeResponse["data"]) {
    if (s.plan?.prices?.three_yearly){
      setPanPrice(s.plan?.prices?.three_yearly)
      setPanTime("元 / 三年")
    }
    if (s.plan?.prices?.two_yearly){
      setPanPrice(s.plan?.prices?.two_yearly)
      setPanTime("元 / 两年")
    }
    if (s.plan?.prices?.yearly) {
      setPanPrice(s.plan?.prices?.yearly)
      setPanTime("元 / 年")
    }
    if (s.plan?.prices?.half_yearly){
      setPanPrice(s.plan?.prices?.half_yearly)
      setPanTime("元 / 半年")
    }
    if (s.plan?.prices?.quarterly){
      setPanPrice(s.plan?.prices?.quarterly)
      setPanTime("元 / 季")
    }
    if (s.plan?.prices?.monthly) {
      setPanPrice(s.plan?.prices?.monthly)
      setPanTime("元 / 月")
    }
  }

  // 有订阅计划时的展示
  const planName = sub.plan?.name || "未命名订阅"

  const totalTraffic = sub.transfer_enable || 0
  const usedTraffic = (sub.u || 0) + (sub.d || 0)
  const remainTraffic = Math.max(totalTraffic - usedTraffic, 0)

  const expiredAtText = sub.expired_at
    ? format(sub.expired_at * 1000, "yyyy-MM-dd HH:mm")
    : "—"

  const nextResetText = sub.next_reset_at
    ? format(sub.next_reset_at * 1000, "yyyy-MM-dd")
    : "—"

  const features: { label: string; value: string }[] = [
    {
      label: "流量总数",
      value: totalTraffic > 0 ? formatBytes(totalTraffic) : "—",
    },
    {
      label: "已用流量",
      value: usedTraffic > 0 ? formatBytes(usedTraffic) : "—",
    },
    {
      label: "剩余流量",
      value: totalTraffic > 0 ? formatBytes(remainTraffic) : "—",
    },
    {
      label: "到期时间",
      value: expiredAtText,
    },
    {
      label: "下次流量重置",
      value: nextResetText,
    },
  ]

  return (
    <Card
      className={cn(
        "flex flex-col pt-0 border-primary relative shadow-lg",
        className
      )}
      aria-label="当前订阅信息"
    >
      {/* 顶部 Badge，风格参考 PricingPlans 的 popular */}
      <div className="absolute start-0 -top-3 w-full">
        <Badge className="mx-auto flex w-fit gap-1.5 rounded-full font-medium">
          <Sparkles className="!size-4" />
          <span>当前订阅</span>
        </Badge>
      </div>

      <CardHeader className="space-y-2 pt-8 text-center">
        <CardTitle className="text-2xl">
          {planName}
        </CardTitle>
        <p className="text-muted-foreground text-sm text-balance">
          订阅邮箱：{sub.email}
        </p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col space-y-6">
        {/* 价格区：参考 PricingPlans 的 price/frequency */}
        <div className="flex items-baseline justify-center">
          <span className="text-4xl font-bold">
            {panPrice}
          </span>
          <span className="text-muted-foreground text-sm ml-1">
            {panTime}
          </span>
        </div>

        {/* 特性列表：参考 features 的样式 */}
        <div className="space-y-2">
          {features.map((feature) => (
            <div key={feature.label} className="flex items-center gap-2">
              <div className="bg-muted rounded-full p-1">
                <Check className="size-3.5" />
              </div>
              <span className="text-sm">
                <span className="text-muted-foreground mr-1">
                  {feature.label}：
                </span>
                <span className="font-medium">{feature.value}</span>
              </span>
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full cursor-pointer flex items-center justify-center gap-2"
          size="lg"
          variant="default"
          onClick={() => {
            const url = new URL(sub.subscribe_url.startsWith('http') ? sub.subscribe_url : `https://${sub.subscribe_url}`)
            const finalUrl = url.toString()
            navigator.clipboard.writeText(finalUrl)
            toast.success("订阅链接已复制")
          }}
        >
          <LinkIcon className="size-4" />
          复制订阅地址
        </Button>
      </CardFooter>
    </Card>
  )
}
