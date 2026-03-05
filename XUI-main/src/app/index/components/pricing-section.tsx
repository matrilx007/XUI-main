"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Check, ArrowRight } from "lucide-react"
import { cn } from '@/lib/utils'
import { fetchGuestPlans, type GuestPlanItem } from "@/api/guest"
import { formatBytes } from "@/utils/byte-format.tsx"
import { DotPattern } from '@/components/dot-pattern'

export function PricingSection() {
  const [plans, setPlans] = useState<GuestPlanItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchGuestPlans()
        if (res.status === "success") {
          setPlans(res.data)
        }
      } catch (err) {
        console.error("Failed to load plans:", err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const getPlanFeatures = (plan: GuestPlanItem): string[] => {
    const features: string[] = []

    if (plan.transfer_enable) {
      features.push(`${formatBytes(plan.transfer_enable * 1024 * 1024 * 1024)} 流量`)
    }

    if (plan.speed_limit) {
      features.push(`限速 ${formatBytes(plan.speed_limit)}/s`)
    } else {
      features.push("不限速")
    }

    if (plan.device_limit) {
      features.push(`${plan.device_limit} 台设备`)
    } else {
      features.push("不限设备")
    }

    return features
  }

  const getLowestPrice = (plan: GuestPlanItem): { price: string; period: string } => {
    const prices = [
      { value: plan.onetime_price, period: "一次性" },
      { value: plan.month_price, period: "/ 月" },
      { value: plan.quarter_price, period: "/ 季" },
      { value: plan.half_year_price, period: "/ 半年" },
      { value: plan.year_price, period: "/ 年" },
      { value: plan.two_year_price, period: "/ 两年" },
      { value: plan.three_year_price, period: "/ 三年" },
      { value: plan.reset_price, period: "流量重置" },
    ]

    for (const p of prices) {
      if (p.value) {
        return {
          price: `¥${((p.value || 0) / 100).toFixed(1)}`,
          period: p.period
        }
      }
    }

    return { price: "—", period: "" }
  }

  return (
    <section id="pricing" className="relative py-24 sm:py-32 bg-gradient-to-b from-background to-background/80 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <DotPattern className="opacity-100" size="md" fadeStyle="ellipse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge variant="default" className="mb-4">套餐价格</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            选择适合您的套餐
          </h2>
          <p className="text-lg text-muted-foreground">
            灵活的定价方案，满足不同的需求。所有套餐均支持全球节点，享受高速稳定的网络服务。
          </p>
        </div>

        {loading ? (
          <div className='flex justify-center items-center py-12'>
            <p className='text-muted-foreground'>加载中...</p>
          </div>
        ) : plans.length === 0 ? (
          <div className='flex justify-center items-center py-12'>
            <p className='text-muted-foreground'>暂无可用套餐</p>
          </div>
        ) : (
          <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto'>
            {plans.map((plan) => {
              const features = getPlanFeatures(plan)
              const { price, period } = getLowestPrice(plan)
              const isPopular = plan.tags?.includes("推荐")

              return (
                <Card
                  key={plan.id}
                  className={cn(
                    'group relative flex flex-col pt-0 transition-all duration-300 hover:shadow-xl',
                    {
                      'border-primary shadow-lg scale-105': isPopular,
                      'hover:border-primary/50': !isPopular
                    }
                  )}
                  aria-labelledby={`plan-${plan.id}-title`}
                >
                  {isPopular && (
                    <>
                      <div className='absolute start-0 -top-3 w-full z-10'>
                        <Badge className='mx-auto flex w-fit gap-1.5 rounded-full font-medium shadow-md'>
                          <Sparkles className='!size-4' />
                          <span>推荐套餐</span>
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 rounded-lg pointer-events-none" />
                    </>
                  )}

                  <CardHeader className='space-y-3 pt-8 text-center relative'>
                    <CardTitle id={`plan-${plan.id}-title`} className='text-2xl font-bold'>
                      {plan.name}
                    </CardTitle>
                    <div className='flex items-baseline justify-center gap-1'>
                      <span className='text-5xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent'>
                        {price}
                      </span>
                      <span className='text-muted-foreground text-base font-medium'>{period}</span>
                    </div>
                  </CardHeader>

                  <CardContent className='flex flex-1 flex-col space-y-4 relative'>
                    <div className='space-y-3 pt-2'>
                      {features.map((feature, i) => (
                        <div
                          key={i}
                          className='flex items-center gap-3 text-sm transition-transform duration-200 hover:translate-x-1'
                        >
                          <div className='bg-primary/10 text-primary rounded-full p-1 shrink-0'>
                            <Check className='size-4 stroke-[3]' />
                          </div>
                          <span className='text-foreground/90'>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className='relative pt-4'>
                    <Button
                      className='w-full cursor-pointer group/btn'
                      size='lg'
                      variant='default'
                      asChild
                    >
                      <a href="/shop" className='flex items-center justify-center'>
                        立即购买
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        )}

        <div className="mt-12 text-center">
          <Button size="lg" variant="outline" className="cursor-pointer" asChild>
            <a href="/shop">
              查看所有套餐
              <ArrowRight className="ml-2 size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
