"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { BaseLayout } from "@/components/layouts/base-layout"
import { fetchPlanList, getPaymentMethod, saveOrder, type PlanItem } from "@/api/user"
import { formatBytes } from "@/utils/byte-format.tsx"
import { toast } from "sonner"
import { PlanCard } from "./components/plan-card"
import { OrderSummary } from "./components/order-summary"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeHighlight from "rehype-highlight"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Package } from "lucide-react"

type PeriodKey = "month_price" | "quarter_price" | "half_year_price" | "year_price" | "two_year_price" | "three_year_price" | "onetime_price" | "reset_price"

interface PeriodOption {
  key: PeriodKey
  label: string
  value: number | null
}

export default function Page() {
  const navigate = useNavigate()
  const [plans, setPlans] = useState<PlanItem[]>([])
  const [selectedPlan, setSelectedPlan] = useState<PlanItem | null>(null)
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodKey | null>(null)
  const [selectedPayment, setSelectedPayment] = useState<string>("")
  const [paymentMethods, setPaymentMethods] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const [plansRes, paymentsRes] = await Promise.all([
          fetchPlanList(),
          getPaymentMethod()
        ])

        if (plansRes.status === "success") {
          const filteredPlans = plansRes.data.filter(p => p.show && p.sell)
          setPlans(filteredPlans)
          if (filteredPlans.length > 0) {
            setSelectedPlan(filteredPlans[0])
            const periods = getAvailablePeriods(filteredPlans[0])
            if (periods.length > 0) {
              setSelectedPeriod(periods[0].key)
            }
          }
        }

        if (paymentsRes.status === "success") {
          setPaymentMethods(paymentsRes.data)
          if (paymentsRes.data.length > 0) {
            setSelectedPayment(paymentsRes.data[0].id || paymentsRes.data[0].name)
          }
        }
      } catch (err: any) {
        toast.error(err.message || "加载失败")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const getAvailablePeriods = (plan: PlanItem): PeriodOption[] => {
    const periods: PeriodOption[] = []

    if (plan.month_price) periods.push({ key: "month_price", label: "月付", value: plan.month_price })
    if (plan.quarter_price) periods.push({ key: "quarter_price", label: "季付", value: plan.quarter_price })
    if (plan.half_year_price) periods.push({ key: "half_year_price", label: "半年付", value: plan.half_year_price })
    if (plan.year_price) periods.push({ key: "year_price", label: "年付", value: plan.year_price })
    if (plan.two_year_price) periods.push({ key: "two_year_price", label: "两年付", value: plan.two_year_price })
    if (plan.three_year_price) periods.push({ key: "three_year_price", label: "三年付", value: plan.three_year_price })
    if (plan.onetime_price) periods.push({ key: "onetime_price", label: "一次性", value: plan.onetime_price })
    if (plan.reset_price) periods.push({ key: "reset_price", label: "流量重置", value: plan.reset_price })

    return periods
  }

  const handlePlanSelect = (plan: PlanItem) => {
    setSelectedPlan(plan)
    const periods = getAvailablePeriods(plan)
    if (periods.length > 0) {
      setSelectedPeriod(periods[0].key)
    }
  }

  const getPlanFeatures = (plan: PlanItem): string[] => {
    const features: string[] = []

    if (plan.transfer_enable) {
      features.push(`流量：${formatBytes(plan.transfer_enable * 1024 * 1024 * 1024)}`)
    }

    if (plan.speed_limit) {
      features.push(`速度限制：${formatBytes(plan.speed_limit)}/s`)
    } else {
      features.push("不限速")
    }

    if (plan.device_limit) {
      features.push(`设备限制：${plan.device_limit} 台`)
    } else {
      features.push("不限设备")
    }

    return features
  }

  const getLowestPrice = (plan: PlanItem): { price: string; period: string } => {
    const prices = [
      { key: "onetime_price", value: plan.onetime_price, period: "一次性" },
      { key: "month_price", value: plan.month_price, period: "/ 月" },
      { key: "quarter_price", value: plan.quarter_price, period: "/ 季" },
      { key: "half_year_price", value: plan.half_year_price, period: "/ 半年" },
      { key: "year_price", value: plan.year_price, period: "/ 年" },
      { key: "two_year_price", value: plan.two_year_price, period: "/ 两年" },
      { key: "three_year_price", value: plan.three_year_price, period: "/ 三年" },
      { key: "reset_price", value: plan.reset_price, period: "流量重置" },
    ]

    for (const p of prices) {
      if (p.value) {
        return {
          price: `¥${((p.value || 0) / 100).toFixed(2)}`,
          period: p.period
        }
      }
    }

    return { price: "—", period: "" }
  }

  const getSelectedPrice = (): number => {
    if (!selectedPlan || !selectedPeriod) return 0
    return selectedPlan[selectedPeriod] as number || 0
  }

  const getPeriodLabel = (key: PeriodKey): string => {
    const map: Record<PeriodKey, string> = {
      month_price: "月付",
      quarter_price: "季付",
      half_year_price: "半年付",
      year_price: "年付",
      two_year_price: "两年付",
      three_year_price: "三年付",
      onetime_price: "一次性",
      reset_price: "流量重置"
    }
    return map[key] || ""
  }

  const handleSubmit = async (couponCode?: string) => {
    if (!selectedPlan || !selectedPeriod) {
      toast.error("请选择套餐和周期")
      return
    }

    setSubmitting(true)
    try {
      const res = await saveOrder(selectedPlan.id, selectedPeriod, couponCode)
      if (res.status === "success" && res.data) {
        toast.success("订单创建成功")
        navigate(`/order?trade_no=${res.data}`)
      } else {
        toast.error(res.message || "订单创建失败")
      }
    } catch (err: any) {
      toast.error(err.message || "订单创建失败")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <BaseLayout title="订阅套餐" description="选择适合您的订阅计划">
        <div className="px-4 lg:px-6 flex items-center justify-center py-12">
          <p className="text-muted-foreground">加载中...</p>
        </div>
      </BaseLayout>
    )
  }

  if (plans.length === 0) {
    return (
      <BaseLayout title="订阅套餐" description="选择适合您的订阅计划">
        <div className="px-4 lg:px-6 flex items-center justify-center py-12">
          <p className="text-muted-foreground">暂无可用套餐</p>
        </div>
      </BaseLayout>
    )
  }

  const availablePeriods = selectedPlan ? getAvailablePeriods(selectedPlan) : []

  return (
    <BaseLayout title="订阅套餐" description="选择适合您的订阅计划">
      <div className="px-4 lg:px-6">
        <div className="flex flex-col xl:flex-row gap-6">
          <div className="flex-1">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  选择套餐
                </CardTitle>
                <CardDescription>
                  选择适合您的订阅计划，查看套餐详情
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-3 lg:gap-5 overflow-x-auto p-2">
                  {plans.map((plan) => {
                    const features = getPlanFeatures(plan)
                    const isSelected = selectedPlan?.id === plan.id
                    const { price, period } = getLowestPrice(plan)

                    return (
                      <PlanCard
                        key={plan.id}
                        plan={plan}
                        isSelected={isSelected}
                        price={price}
                        period={period}
                        features={features}
                        onSelect={handlePlanSelect}
                      />
                    )
                  })}
                </div>

                {selectedPlan && selectedPlan.content && (
                  <div className="space-y-3">
                    <div className="border-t pt-4">
                      <h4 className="text-sm font-semibold text-muted-foreground">套餐详情 - {selectedPlan.name}</h4>
                    </div>
                    <article className="prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeHighlight]}
                      >
                        {selectedPlan.content}
                      </ReactMarkdown>
                    </article>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="xl:w-[380px] w-full">
            <OrderSummary
              planId={selectedPlan?.id || 0}
              availablePeriods={availablePeriods}
              selectedPeriod={selectedPeriod}
              onPeriodChange={(val) => setSelectedPeriod(val as PeriodKey)}
              paymentMethods={paymentMethods}
              selectedPayment={selectedPayment}
              onPaymentChange={setSelectedPayment}
              planName={selectedPlan?.name || "—"}
              periodLabel={selectedPeriod ? getPeriodLabel(selectedPeriod) : "—"}
              paymentName={paymentMethods.find(m => (m.id || m.name) === selectedPayment)?.name || selectedPayment || "—"}
              totalPrice={getSelectedPrice()}
              submitting={submitting}
              disabled={!selectedPlan || !selectedPeriod || submitting}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      </div>
    </BaseLayout>
  )
}
