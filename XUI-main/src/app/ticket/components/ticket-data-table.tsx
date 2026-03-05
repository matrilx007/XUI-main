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
  Ellipsis,
  Eye,
  X,
  Loader2,
} from "lucide-react"
import { format } from "date-fns"
import { toast } from "sonner"

import { fetchUserTickets, closeUserTicket } from "@/api/user"
import type { UserTicketItem } from "@/api/user"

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
import { cn } from "@/lib/utils"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { CreateTicketDialog } from "./create-ticket-dialog"
import { useNavigate } from "react-router-dom"

function formatTs(sec: number | null | undefined) {
  if (!sec) return "-"
  return format(new Date(sec * 1000), "yyyy-MM-dd HH:mm")
}

function levelMeta(level: number): {
  text: string
  variant: "default" | "secondary" | "destructive" | "outline"
} {
  const map: Record<
    number,
    { text: string; variant: "default" | "secondary" | "destructive" | "outline" }
  > = {
    0: { text: "普通", variant: "outline" },
    1: { text: "一般", variant: "secondary" },
    2: { text: "紧急", variant: "destructive" },
  }
  return map[level] ?? { text: `L${level}`, variant: "outline" }
}

function statusMeta(status: number): {
  text: string
  variant: "default" | "secondary" | "destructive" | "outline"
} {
  const map: Record<
    number,
    { text: string; variant: "default" | "secondary" | "destructive" | "outline" }
  > = {
    0: { text: "进行中", variant: "default" },
    1: { text: "已关闭", variant: "secondary" },
  }
  return map[status] ?? { text: `状态${status}`, variant: "outline" }
}

function replyMeta(replyStatus: number): {
  text: string
  variant: "default" | "secondary" | "destructive" | "outline"
} {
  const map: Record<
    number,
    { text: string; variant: "default" | "secondary" | "destructive" | "outline" }
  > = {
    1: { text: "待回复", variant: "destructive" },
    0: { text: "已回复", variant: "outline" },
  }
  return map[replyStatus] ?? { text: `回复${replyStatus}`, variant: "outline" }
}

export function TicketDataTable({ className }: { className?: string }) {
  const [createOpen, setCreateOpen] = React.useState(false)
  const [data, setData] = React.useState<UserTicketItem[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const navigate = useNavigate()

  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  })

  // ✅ 关闭工单的局部 loading（按 id）
  const [closingId, setClosingId] = React.useState<number | null>(null)

  const load = React.useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetchUserTickets()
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

  const handleCloseTicket = React.useCallback(
    async (id: number) => {
      if (!id) return
      if (closingId != null) return // 避免并发关闭

      try {
        setClosingId(id)
        const res = await closeUserTicket(id)

        if (res.status === "success") {
          toast.success("关闭成功")
          await load()
        } else {
          toast.error(res.message || "关闭失败")
        }
      } catch (err: any) {
        toast.error(err?.message || "请求出错")
      } finally {
        setClosingId(null)
      }
    },
    [closingId, load]
  )

  const columns = React.useMemo<ColumnDef<UserTicketItem>[]>(() => {
    return [
      {
        id: "subject",
        header: () => <div className="ml-3">工单主题</div>,
        cell: ({ row }) => {
          const t = row.original
          return (
            <div className="ml-3 min-w-[320px]">
              <div className="font-medium line-clamp-1">{t.subject || "-"}</div>
            </div>
          )
        },
      },
      {
        id: "level",
        header: "级别",
        cell: ({ row }) => {
          const m = levelMeta(row.original.level)
          return (
            <div className="w-20 whitespace-nowrap">
              <Badge
                variant={m.variant}
                className={m.variant === "outline" ? "text-muted-foreground" : ""}
              >
                {m.text}
              </Badge>
            </div>
          )
        },
      },
      {
        id: "status",
        header: "工单状态",
        cell: ({ row }) => {
          const m = statusMeta(row.original.status)
          return (
            <div className="min-w-[110px] whitespace-nowrap">
              <Badge
                variant={m.variant}
                className={m.variant === "outline" ? "text-muted-foreground" : ""}
              >
                {m.text}
              </Badge>
            </div>
          )
        },
      },
      {
        id: "reply_status",
        header: "回复状态",
        cell: ({ row }) => {
          const m = replyMeta(row.original.reply_status)
          return (
            <div className="min-w-[110px] whitespace-nowrap">
              <Badge
                variant={m.variant}
                className={m.variant === "outline" ? "text-muted-foreground" : ""}
              >
                {m.text}
              </Badge>
            </div>
          )
        },
      },
      {
        id: "created_at",
        header: "创建时间",
        cell: ({ row }) => (
          <div className="whitespace-nowrap tabular-nums">
            {formatTs(row.original.created_at)}
          </div>
        ),
      },
      {
        id: "updated_at",
        header: "最后回复时间",
        cell: ({ row }) => (
          <div className="whitespace-nowrap tabular-nums">
            {formatTs(row.original.updated_at)}
          </div>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right mr-3">操作</div>,
        cell: ({ row }) => {
          const t = row.original
          const canClose = t.status === 0
          const isClosing = closingId === t.id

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
                    className="cursor-pointer"
                    onClick={() => navigate(`/ticket/${t.id}`)}
                  >
                    <Eye className="mr-2 size-4" />
                    查看
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    disabled={!canClose || isClosing}
                    className={cn(
                      "flex items-center gap-2",
                      canClose
                        ? "cursor-pointer text-destructive focus:text-destructive"
                        : "data-[disabled]:pointer-events-auto cursor-not-allowed opacity-50",
                      isClosing ? "opacity-70" : ""
                    )}
                    onClick={async () => {
                      if (!canClose || isClosing) return
                      await handleCloseTicket(t.id)
                    }}
                  >
                    {isClosing ? (
                      <Loader2 className="mr-2 size-4 animate-spin text-destructive" />
                    ) : (
                      <X className="mr-2 size-4 text-destructive" />
                    )}
                    {isClosing ? "关闭中..." : "关闭"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )
        },
      },
    ]
  }, [closingId, handleCloseTicket])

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
    <div className={cn("flex flex-col", className)}>
      <Button 
        onClick={() => setCreateOpen(true)} 
        className="absolute right-6 top-25 cursor-pointer"
      >
          创建工单
      </Button>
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
                  没有工单数据
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between px-4 pt-3">
        <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">共 {data.length} 条</div>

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
      <CreateTicketDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onSuccess={async () => {
          await load()
        }}
      />
    </div>
  )
}
