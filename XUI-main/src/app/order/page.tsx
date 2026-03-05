"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { BaseLayout } from "@/components/layouts/base-layout"
import { OrdersDataTable } from "./components/order-table"

export default function Page() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [initialTradeNo, setInitialTradeNo] = useState<string | null>(null)

  useEffect(() => {
    const tradeNo = searchParams.get("trade_no")
    setInitialTradeNo(tradeNo)
  }, [searchParams])

  const clearTradeNo = () => {
    setInitialTradeNo(null)
    setSearchParams({})
  }

  return (
    <BaseLayout
      title="我的订单"
      description="如果您对订单有疑问，请通过工单联系客服处理"
    >
      <div className="px-4 lg:px-6">
        <OrdersDataTable
          className="h-[calc(100vh-370px)]"
          initialTradeNo={initialTradeNo}
          onClearTradeNo={clearTradeNo}
        />
      </div>
    </BaseLayout>
  )
}