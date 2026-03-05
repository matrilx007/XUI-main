"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { format } from "date-fns"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeHighlight from "rehype-highlight"
import { X, Copy, FileText, BookCheck, CalendarClock, Wallet, Repeat, Package, Activity, CreditCard, Loader } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

import type { UserOrderDetail } from "@/api/user"
import { getPaymentMethod, checkoutOrder, cancelUserOrder, fetchUserOrderDetail, checkOrderStatus } from "@/api/user"

interface OrderDetailViewerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  data: UserOrderDetail | null
  className?: string
  onPaymentSuccess?: () => void
  onOrderUpdated?: (updatedOrder: UserOrderDetail) => void
}

function formatMoneyCent(cents: number | null | undefined) {
  if (cents == null) return "¥ 0.00"
  return `¥ ${(cents / 100).toFixed(2)}`
}

function formatTs(sec: number | null | undefined) {
  if (!sec) return "-"
  return format(new Date(sec * 1000), "yyyy-MM-dd HH:mm")
}

function periodLabel(period: string) {
  const map: Record<string, string> = {
    month_price: "月付",
    quarter_price: "季付",
    half_year_price: "半年",
    year_price: "年付",
    two_year_price: "两年",
    three_year_price: "三年",
    onetime_price: "一次性",
    reset_price: "重置包",
  }
  return map[period] ?? "-"
}

const PERIOD_KEYS = [
  "month_price",
  "quarter_price",
  "half_year_price",
  "year_price",
  "two_year_price",
  "three_year_price",
  "onetime_price",
  "reset_price",
] as const

type OrderPeriodKey = (typeof PERIOD_KEYS)[number]

function getOrderAmount(data: UserOrderDetail) {
  return (PERIOD_KEYS as readonly string[]).includes(data.period)
    ? data.plan?.[data.period as OrderPeriodKey]
    : null
}

function typeLabel(type: number) {
  const map: Record<number, string> = { 1: "新购", 2: "续费", 3: "升级", 4: "流量重置" }
  return map[type] ?? "-"
}

function statusMeta(status: number): {
  text: string
  variant: "default" | "secondary" | "destructive" | "outline"
} {
  const map: Record<
    number,
    { text: string; variant: "default" | "secondary" | "destructive" | "outline" }
  > = {
    0: { text: "待支付", variant: "secondary" },
    1: { text: "开通中", variant: "outline" },
    2: { text: "已取消", variant: "destructive" },
    3: { text: "已完成", variant: "default" },
    4: { text: "已折抵", variant: "default" },
  }
  return map[status] ?? { text: "-", variant: "outline" }
}

function InfoRow({
  label,
  value,
}: {
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-sm font-medium tabular-nums text-right">{value}</div>
    </div>
  )
}

function StatCard({
  title,
  value,
  sub,
  icon: Icon,
}: {
  title: string
  value: React.ReactNode
  sub?: React.ReactNode
  icon?: LucideIcon
}) {
  return (
    <div
      data-slot="card"
      className="
        relative
        rounded-xl border p-4
        bg-linear-to-t from-primary/5 to-card
        dark:bg-card
        shadow-xs
      "
    >
      {/* 右上角图标 */}
      {Icon ? (
        <Badge className="absolute right-3 top-3">
          <Icon />
        </Badge>
      ) : null}

      <div className="text-xs text-muted-foreground">{title}</div>

      <div className="mt-1 text-xl font-semibold tabular-nums">
        {value}
      </div>

      {sub ? (
        <div className="mt-1 text-xs text-muted-foreground">
          {sub}
        </div>
      ) : null}
    </div>
  )
}


/**
 * 订单详情全屏查看器（优化版：顶栏更简洁 + 内容布局更清爽）
 */
export function OrderDetailViewer({
  open,
  onOpenChange,
  data,
  className,
  onPaymentSuccess,
  onOrderUpdated,
}: OrderDetailViewerProps) {
  const [copied, setCopied] = React.useState(false)
  const [paymentMethods, setPaymentMethods] = React.useState<any[]>([])
  const [selectedPayment, setSelectedPayment] = React.useState<string>("")
  const [loadingPayments, setLoadingPayments] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const [canceling, setCanceling] = React.useState(false)
  const [isPolling, setIsPolling] = React.useState(false)
  const [hasNotifiedStatusChange, setHasNotifiedStatusChange] = React.useState(false)

  React.useEffect(() => {
    if (open && data?.status === 0) {
      loadPaymentMethods()
      setHasNotifiedStatusChange(false) // 重置通知状态
    }
  }, [open, data?.status])

  // 轮询订单状态
  React.useEffect(() => {
    let intervalId: number | null = null

    if (open && data && data.status === 0) {
      setIsPolling(true)

      const pollOrderStatus = async () => {
        try {
          const statusRes = await checkOrderStatus(data.trade_no)

          // 如果状态不为0，表示订单已支付，获取最新订单详情
          if (statusRes.data !== 0) {
            setIsPolling(false)

            // 只在第一次状态变化时显示通知
            if (!hasNotifiedStatusChange) {
              setHasNotifiedStatusChange(true)

              const updatedOrderRes = await fetchUserOrderDetail(data.trade_no)

              if (updatedOrderRes.status === "success") {
                onOrderUpdated?.(updatedOrderRes.data)
                toast.success("订单状态已更新")
              }
            }
          }
        } catch (err: any) {
          console.error("轮询订单状态失败:", err)
          // 轮询失败时继续尝试，不中断轮询
        }
      }

      // 立即执行一次检查
      pollOrderStatus()

      // 设置2秒间隔轮询
      intervalId = window.setInterval(pollOrderStatus, 2000)
    } else {
      setIsPolling(false)
    }

    return () => {
      if (intervalId) {
        window.clearInterval(intervalId)
      }
      setIsPolling(false)
    }
  }, [open, data?.trade_no, data?.status, onOrderUpdated, hasNotifiedStatusChange])

  const loadPaymentMethods = async () => {
    try {
      setLoadingPayments(true)
      const res = await getPaymentMethod()
      if (res.status === "success" && res.data) {
        setPaymentMethods(res.data)
        if (res.data.length > 0) {
          setSelectedPayment(res.data[0].id || res.data[0].name || "")
        }
      }
    } catch (err: any) {
      toast.error(err.message || "加载支付方式失败")
    } finally {
      setLoadingPayments(false)
    }
  }

  const handlePayment = async () => {
    if (!data || !selectedPayment) {
      toast.error("请选择支付方式")
      return
    }

    try {
      setSubmitting(true)
      const res = await checkoutOrder(data.trade_no, selectedPayment)

      // 检查返回的数据格式
      if (res.type === 1 && typeof res.data === "string") {
        // 新格式：需要跳转到支付链接
        window.location.href = res.data
        toast.success("已打开支付页面，请完成支付")
        onPaymentSuccess?.()
      } else if (res.status === "success" || res.data === true) {
        // 原格式：直接支付成功
        toast.success("支付成功")
        onPaymentSuccess?.()
      } else {
        toast.error(res.message || "支付失败")
      }
    } catch (err: any) {
      toast.error(err.message || "支付失败")
    } finally {
      setSubmitting(false)
    }
  }

  const handleCancel = async () => {
    if (!data) return

    try {
      setCanceling(true)
      const res = await cancelUserOrder(data.trade_no)

      if (res.status === "success") {
        toast.success("订单已取消")
        onPaymentSuccess?.()
      } else {
        toast.error(res.message || "取消失败")
      }
    } catch (err: any) {
      toast.error(err.message || "取消失败")
    } finally {
      setCanceling(false)
    }
  }

  if (!data) return null

  const s = statusMeta(data.status)

  const copyTradeNo = async () => {
    try {
      await navigator.clipboard?.writeText(data.trade_no)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1200)
    } catch {
      // ignore
    }
  }

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        // 关闭时清掉"已复制"的视觉态和通知状态
        if (!next) {
          setCopied(false)
          setHasNotifiedStatusChange(false)
        }
        onOpenChange(next)
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          aria-describedby={undefined}
          className={cn(
            "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
          )}
        />

        <DialogPrimitive.Content
          aria-describedby={undefined}
          className={cn(
            `
            fixed inset-0 z-50
            m-0 w-screen h-screen
            flex flex-col
            bg-background
            outline-none
            rounded-none
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0
          `,
            className
          )}
        >
          <DialogPrimitive.DialogTitle className="hidden"/>
          {/* 顶栏：更简洁 */}
          <header className="shrink-0 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="px-6 py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <BookCheck className="h-5 w-5 text-muted-foreground" />
                  <h1 className="text-base sm:text-lg font-semibold truncate">
                    订单详情
                  </h1>
                  <Badge
                    variant={s.variant}
                    className={cn(
                      "ml-1 h-5 px-2",
                      s.variant === "outline" ? "text-muted-foreground" : ""
                    )}
                  >
                    {s.text}
                  </Badge>
                </div>

                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-mono truncate max-w-[48vw] sm:max-w-none">
                    {data.trade_no}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-muted-foreground hover:text-foreground"
                    onClick={copyTradeNo}
                    title="复制订单号"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                  {copied ? <span className="text-foreground">已复制</span> : null}
                </div>
              </div>

              <DialogPrimitive.Close
                className="
                  inline-flex items-center justify-center
                  rounded-full border bg-background/80
                  h-9 w-9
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

          {/* 内容区：更清爽的层级与布局 */}
          <main className="flex-1 min-h-0 overflow-auto">
            <div className="px-6 py-5">
              <div className="mx-auto max-w-6xl space-y-5">
                {/* 顶部 KPI */}
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <StatCard
                    title="套餐价格"
                    value={formatMoneyCent(getOrderAmount(data))}
                    sub={`实付金额：${formatMoneyCent(data.total_amount)}`}
                    icon={Wallet}
                  />
                  <StatCard
                    title="套餐名称"
                    value={<span className="truncate">{data.plan?.name ?? "-"}</span>}
                    sub={`类型：${typeLabel(data.type)}`}
                    icon={Package}
                  />
                  <StatCard
                    title="套餐周期"
                    value={periodLabel(data.period)}
                    sub={`设备限制：${data.plan.device_limit ?? "-"}`}
                    icon={Repeat}
                  />
                  <StatCard
                    title="套餐流量"
                    value={<span>{data.plan?.transfer_enable ?? "-"} GB</span>}
                    sub={`速率限制：${data.plan.speed_limit ?? "-"}`}
                    icon={Activity}
                  />
                </div>

                {/* 下方：左右分栏（小屏上下） */}
                <div className="grid gap-4 lg:grid-cols-12">
                  {/* 左：订单信息 */}
                  <section className="lg:col-span-4 rounded-2xl border bg-card shadow-sm max-h-[690px]">
                    <div className="p-4 border-b flex items-center gap-2">
                      <CalendarClock className="h-4 w-4 text-muted-foreground" />
                      <div className="text-sm font-medium">订单信息</div>
                    </div>

                    <div className="p-4">
                      <div className="divide-y">
                        <InfoRow label="订单号" value={<span className="font-mono">{data.trade_no}</span>} />
                        <InfoRow label="状态" value={s.text} />
                        <InfoRow label="下单时间" value={formatTs(data.created_at)} />
                        <InfoRow label="支付时间" value={formatTs(data.paid_at)} />
                      </div>

                      <div className="mt-4 rounded-2xl border bg-muted/30 p-4">
                        {/* 标题 */}
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-xs font-medium text-muted-foreground">
                            金额明细
                          </span>
                        </div>

                        {/* 明细列表 */}
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">套餐价格</span>
                            <span className="font-medium tabular-nums">
                              {formatMoneyCent(getOrderAmount(data))}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">余额支付</span>
                            <span className="font-medium tabular-nums text-emerald-600">
                              − {formatMoneyCent(data.balance_amount)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">优惠金额</span>
                            <span className="font-medium tabular-nums text-emerald-600">
                              − {formatMoneyCent(data.discount_amount)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">手续费</span>
                            <span className="font-medium tabular-nums text-orange-600">
                              + {formatMoneyCent(data.handling_amount)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">现有套餐折抵</span>
                            <span className="font-medium tabular-nums text-emerald-600">
                              − {formatMoneyCent(data.refund_amount)}
                            </span>
                          </div>

                          {/* 分割线 */}
                          <div className="my-2 h-px bg-border/60" />

                          {/* 实付金额 */}
                          <div className="flex items-end justify-between">
                            <span className="text-sm font-medium text-foreground">
                              实付金额
                            </span>
                            <span className="text-2xl font-bold text-primary tabular-nums">
                              {formatMoneyCent(data.total_amount)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {data.status === 0 && (
                        <div className="mt-4 space-y-3">
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                            支付方式
                            {isPolling && (
                              <div className="ml-auto flex items-center gap-1 text-xs text-blue-600">
                                <Loader className="h-3 w-3 animate-spin" />
                                等待支付中...
                              </div>
                            )}
                          </div>

                          {loadingPayments ? (
                            <div className="text-sm text-muted-foreground">加载中...</div>
                          ) : paymentMethods.length > 0 ? (
                            <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
                              <div className="space-y-2">
                                {paymentMethods.map((method, index) => (
                                  <Label
                                    key={method.id || index}
                                    htmlFor={`payment-${method.id || index}`}
                                    className={cn(
                                      "flex items-center rounded-md border p-2.5 cursor-pointer transition-all",
                                      selectedPayment === (method.id || method.name) ? "border-primary bg-primary/5" : "hover:border-primary/50"
                                    )}
                                  >
                                    <RadioGroupItem value={method.id || method.name || ""} id={`payment-${method.id || index}`} />
                                    <span className="ml-2 text-sm font-medium">{method.name || method.label}</span>
                                  </Label>
                                ))}
                              </div>
                            </RadioGroup>
                          ) : (
                            <div className="text-sm text-muted-foreground">暂无支付方式</div>
                          )}

                          <div className="grid grid-cols-2 gap-2">
                            <Button
                              variant="outline"
                              className="cursor-pointer"
                              onClick={handleCancel}
                              disabled={canceling || submitting}
                            >
                              {canceling ? "取消中..." : "取消订单"}
                            </Button>
                            <Button
                              className="cursor-pointer"
                              onClick={handlePayment}
                              disabled={submitting || loadingPayments || !selectedPayment || canceling}
                            >
                              {submitting ? "支付中..." : "立即支付"}
                            </Button>
                          </div>
                        </div>
                      )}

                    </div>
                  </section>

                  {/* 右：Markdown 内容 */}
                  <section className="lg:col-span-8 rounded-2xl border bg-card shadow-sm min-h-[320px]">
                    <div className="p-4 border-b flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <div className="text-sm font-medium">套餐内容</div>
                      <div className="ml-auto text-xs text-muted-foreground truncate max-w-[50%]">
                        {data.plan?.name ?? "-"}
                      </div>
                    </div>

                    <div className="p-4">
                      {data.plan?.content ? (
                        <article className="prose prose-sm sm:prose-base lg:prose-lg dark:prose-invert max-w-none">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[rehypeHighlight]}
                          >
                            {data.plan.content}
                          </ReactMarkdown>
                        </article>
                      ) : (
                        <div className="text-sm text-muted-foreground">
                          暂无套餐内容
                        </div>
                      )}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </main>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
