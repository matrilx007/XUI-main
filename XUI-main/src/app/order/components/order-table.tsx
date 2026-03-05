"use client"

import * as React from "react"
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleCheckBig,
  Loader,
  CircleX,
  Copy,
  Ellipsis,
  BookSearch,
  X,
} from "lucide-react"
import { format } from "date-fns"
import { useNavigate } from "react-router-dom"

import { fetchUserOrders, cancelUserOrder, fetchUserOrderDetail } from "@/api/user"
import type { UserOrderItem } from "@/api/user"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// 👇 这是你刚刚让写的订单详情展示组件（你需要按你的实际路径修改）
import { OrderDetailViewer } from "./order-detail"
// 👇 如果你在 OrderDetailViewer 里导出了类型，也可以直接 import 类型
// import type { UserOrderDetailData } from "@/components/order/order-detail-card"

function formatMoneyCent(cents: number | null | undefined) {
  if (cents == null) return "-"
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

function typeLabel(type: number) {
  const map: Record<number, string> = { 1: "新购", 2: "续费", 3: "升级", 4: "流量重置" }
  return map[type] ?? `-`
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
  return map[status] ?? { text: `-`, variant: "outline" }
}

export function OrdersDataTable({
  className,
  initialTradeNo,
  onClearTradeNo
}: {
  className?: string
  initialTradeNo?: string | null
  onClearTradeNo?: () => void
}) {
  const navigate = useNavigate()
  const [data, setData] = React.useState<UserOrderItem[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  })

  // =========================
  // ✅ 订单详情：弹窗 + 数据状态
  // =========================
  const [detailOpen, setDetailOpen] = React.useState(false)
  const [detailLoading, setDetailLoading] = React.useState(false)
  const [detailError, setDetailError] = React.useState<string | null>(null)
  const [detailData, setDetailData] = React.useState<any>(null)
  const [activeTradeNo, setActiveTradeNo] = React.useState<string | null>(null)

  const closeDetail = React.useCallback(() => {
    setDetailOpen(false)
    setDetailLoading(false)
    setDetailError(null)
    setDetailData(null)
    setActiveTradeNo(null)

    if (onClearTradeNo) {
      onClearTradeNo()
    }
  }, [onClearTradeNo])

  const openDetailByTradeNo = React.useCallback(async (tradeNo: string) => {
    if (!tradeNo) return

    // 避免重复触发
    if (detailLoading) return

    try {
      setActiveTradeNo(tradeNo)
      setDetailError(null)
      setDetailData(null)
      setDetailLoading(true)

      // 先打开弹窗也可以（立即反馈），这里选择：先请求成功后再打开
      const res = await fetchUserOrderDetail(tradeNo)

      if (res.status !== "success") {
        throw new Error(res.message || "获取订单详情失败")
      }

      setDetailData(res.data)
      setDetailOpen(true)
    } catch (err: any) {
      setDetailError(err?.message || "获取订单详情失败")
      toast.error(err?.message || "获取订单详情失败")
    } finally {
      setDetailLoading(false)
    }
  }, [detailLoading])

  // ✅ 抽成可复用 load：取消成功后直接调用它刷新列表
  const load = React.useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetchUserOrders()
      setData(res.data ?? [])
      setError(null)
    } catch (err: any) {
      setError(err?.message || "加载失败")
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    load()
  }, [load])

  React.useEffect(() => {
    if (initialTradeNo && data.length > 0 && !detailOpen && !detailLoading) {
      openDetailByTradeNo(initialTradeNo)
    }
  }, [initialTradeNo, data.length, detailOpen, detailLoading, openDetailByTradeNo])

  // ✅ 取消订单：成功后刷新列表
  const cancleOrder = React.useCallback(
    async (tradeNo: string) => {
      try {
        const res = await cancelUserOrder(tradeNo)
        if (res.status === "success") {
          toast.success("取消成功")
          await load() // ✅ 刷新列表
        } else {
          toast.error(res.message || "取消失败")
        }
      } catch (err: any) {
        toast.error(err.message || "请求出错")
      }
    },
    [load]
  )

  // ✅ columns 挪进组件里：用 useMemo 避免每次 render 重新创建
  const columns = React.useMemo<ColumnDef<UserOrderItem>[]>(() => {
    return [
      {
        id: "trade_no",
        header: () => <div className="ml-3">订单号</div>,
        cell: ({ row }) => {
          const o = row.original
          return (
            <div className="ml-3 min-w-[260px] flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="size-7 text-muted-foreground hover:bg-transparent cursor-pointer"
                onClick={() => {
                  toast.success("已复制订单号")
                  navigator.clipboard?.writeText(o.trade_no)
                }}
                title="复制订单号"
              >
                <Copy className="size-4" />
                <span className="sr-only">Copy trade no</span>
              </Button>

              <div className="font-mono font-medium">{o.trade_no}</div>
            </div>
          )
        },
      },
      {
        id: "plan",
        header: "套餐",
        cell: ({ row }) => {
          const o = row.original
          return (
            <div className="min-w-[110px]">
              <Badge variant="default">
                <div className="font-medium">{o.plan?.name ?? "-"}</div>
              </Badge>
            </div>
          )
        },
      },
      {
        id: "type",
        header: "类型",
        cell: ({ row }) => (
          <div className="w-20">
            <Badge variant="outline" className="text-muted-foreground">
              {typeLabel(row.original.type)}
            </Badge>
          </div>
        ),
      },
      {
        id: "period",
        header: "周期",
        cell: ({ row }) => (
          <div className="w-20 whitespace-nowrap">
            <Badge variant="outline" className="text-muted-foreground">
              {periodLabel(row.original.period)}
            </Badge>
          </div>
        ),
      },
      {
        id: "amount",
        header: "实付金额",
        cell: ({ row }) => (
          <div className="w-20 tabular-nums whitespace-nowrap">
            {formatMoneyCent(row.original.total_amount)}
          </div>
        ),
      },
      {
        id: "status",
        header: "状态",
        cell: ({ row }) => {
          const s = statusMeta(row.original.status)
          return (
            <Badge
              variant={s.variant}
              className={s.variant === "outline" ? "text-muted-foreground" : ""}
            >
              {row.original.status === 3 && <CircleCheckBig />}
              {row.original.status === 2 && <CircleX />}
              {(row.original.status === 1 || row.original.status === 0) && <Loader />}
              {s.text}
            </Badge>
          )
        },
      },
      {
        id: "created_at",
        header: "下单时间",
        cell: ({ row }) => (
          <div className="whitespace-nowrap">{formatTs(row.original.created_at)}</div>
        ),
      },
      {
        id: "paid_at",
        header: "支付时间",
        cell: ({ row }) => (
          <div className="whitespace-nowrap">{formatTs(row.original.paid_at)}</div>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right mr-3">操作</div>,
        cell: ({ row }) => {
          const o = row.original
          const canCancel = [0, 1].includes(o.status)

          return (
            <div className="flex justify-end mr-3">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="data-[state=open]:bg-muted text-muted-foreground flex size-8 cursor-pointer"
                    title="操作"
                  >
                    <Ellipsis className="size-4" />
                    <span className="sr-only">操作</span>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className={cn(
                      "cursor-pointer",
                      detailLoading ? "opacity-60 pointer-events-none" : ""
                    )}
                    onClick={() => openDetailByTradeNo(o.trade_no)}
                  >
                    <BookSearch />
                    {detailLoading && activeTradeNo === o.trade_no ? "加载中..." : "查看详情"}
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    variant="destructive"
                    disabled={!canCancel}
                    className={cn(
                      "flex items-center gap-2",
                      canCancel
                        ? "cursor-pointer text-destructive focus:text-destructive"
                        : "data-[disabled]:pointer-events-auto cursor-not-allowed opacity-50"
                    )}
                    onClick={async () => {
                      if (!canCancel) return
                      await cancleOrder(o.trade_no)
                    }}
                  >
                    <X className="text-destructive" />
                    取消订单
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )
        },
      },
    ]
  }, [cancleOrder, detailLoading, activeTradeNo, openDetailByTradeNo])

  const table = useReactTable({
    data,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  if (loading) return <div className="p-4">加载中...</div>
  if (error) return <div className="text-red-500 p-4">{error}</div>

  return (
    <>
      <div className={cn("flex flex-col", className)}>
        <div className="flex h-full rounded-lg border overflow-hidden">
          <Table className="h-full">
            <TableHeader className="bg-muted sticky top-0 z-10">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} colSpan={header.colSpan}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody className="**:data-[slot=table-cell]:first:w-8">
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    没有订单数据
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between px-4 pt-3">
          <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
            共 {data.length} 条
          </div>

          <div className="flex w-full items-center gap-8 lg:w-fit">
            <div className="hidden items-center gap-2 lg:flex">
              <Label htmlFor="rows-per-page" className="text-sm font-medium">
                每页显示
              </Label>
              <Select
                value={`${table.getState().pagination.pageSize}`}
                onValueChange={(value) => table.setPageSize(Number(value))}
              >
                <SelectTrigger size="sm" className="w-20 cursor-pointer" id="rows-per-page">
                  <SelectValue placeholder={table.getState().pagination.pageSize} />
                </SelectTrigger>
                <SelectContent side="top">
                  {[10, 20, 30, 50].map((pageSize) => (
                    <SelectItem key={pageSize} value={`${pageSize}`}>
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Label htmlFor="rows-per-page" className="text-sm font-medium">
                条
              </Label>
            </div>

            <div className="flex w-fit items-center justify-center text-sm font-medium">
              第 {table.getState().pagination.pageIndex + 1} / {table.getPageCount()} 页
            </div>

            <div className="ml-auto flex items-center gap-2 lg:ml-0">
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex cursor-pointer"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">回到第一页</span>
                <ChevronsLeft />
              </Button>

              <Button
                variant="outline"
                className="size-8 cursor-pointer"
                size="icon"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">上一页</span>
                <ChevronLeft />
              </Button>

              <Button
                variant="outline"
                className="size-8 cursor-pointer"
                size="icon"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">下一页</span>
                <ChevronRight />
              </Button>

              <Button
                variant="outline"
                className="hidden size-8 lg:flex cursor-pointer"
                size="icon"
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">最后一页</span>
                <ChevronsRight />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ 订单详情弹窗：拿到 data 后才 open */}
      <OrderDetailViewer
        open={detailOpen}
        onOpenChange={(open) => (open ? setDetailOpen(true) : closeDetail())}
        data={detailData}
        onPaymentSuccess={async () => {
          await load()
          if (detailData?.trade_no) {
            const res = await fetchUserOrderDetail(detailData.trade_no)
            if (res.status === "success") {
              setDetailData(res.data)
            }
          }
        }}
        onOrderUpdated={async (updatedOrder) => {
          setDetailData(updatedOrder)
          await load() // 刷新订单列表
        }}
      />
    </>
  )
}
