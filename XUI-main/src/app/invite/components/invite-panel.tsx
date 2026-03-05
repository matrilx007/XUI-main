"use client"

import { useEffect, useMemo, useState } from "react"
import { format } from "date-fns"
import {
  Users,
  Coins,
  Hourglass,
  Percent,
  Wallet,
  Copy,
  Link2,
  Ticket,
  CalendarClock,
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight,
  Plus,
} from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {
  fetchUserInviteInfo,
  fetchUserInviteDetails,
  fetchUserInviteSave,
  fetchUserConfig,
  fetchUserInfo,
  type UserInviteFetchResponse,
  type UserInviteDetailItem,
  type UserInviteSaveResponse,
} from "@/api/user"

import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { WithdrawDialog } from "./withdraw-dialog"
import { TransferDialog } from "./transfer-dialog"

function formatMoneyCent(v?: number | null) {
  return `¥ ${((v ?? 0) / 100).toFixed(2)}`
}

function formatTsSeconds(ts: number) {
  // 后端给的是秒
  return format(new Date(ts * 1000), "yyyy-MM-dd HH:mm")
}

function buildRegisterUrl(code: string) {
  // 从当前地址获取 origin + hash 路由前缀（你示例是 /#/register?code=xxx）
  // Vite/HashRouter 场景：location.origin + "/#/" + ...
  // 如果你不是 HashRouter，也能工作（只是不带 #）
  const origin = window.location.origin
  // 尽量保持你给的结构：/register
  return `${origin}/register?code=${encodeURIComponent(code)}`
}

function StatCard({
  title,
  value,
  sub,
  icon,
  actions,
}: {
  title: string
  value: React.ReactNode
  sub?: React.ReactNode
  icon: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>{title}</CardDescription>

        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {value}
        </CardTitle>

        <CardAction>
          <Badge variant="default">{icon}</Badge>
        </CardAction>
      </CardHeader>

      {(sub || actions) ? (
        <CardFooter className="flex-col items-start gap-2 text-sm">
          {sub ? <div className="text-muted-foreground">{sub}</div> : null}

          {actions ? (
            <div className="grid w-full grid-cols-2 gap-2">
              {actions}
            </div>
          ) : null}
        </CardFooter>
      ) : null}
    </Card>
  )
}


export function InvitePanel({ className }: { className?: string }) {
  const [inviteInfo, setInviteInfo] = useState<UserInviteFetchResponse["data"] | null>(null)
  const [userInfo, setUserInfo] = useState<any>(null)
  const [detail, setDetail] = useState<{ data: UserInviteDetailItem[]; total: number } | null>(null)
  const [genLoading, setGenLoading] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [openWithdraw, setOpenWithdraw] = useState(false)
  const [openTransfer, setOpenTransfer] = useState(false)
  const [config, setConfig] = useState<any>(null)

  // 你可以后续把分页做成可控，这里先按你抓包参数：current=1 page_size=10
  const [pageIndex, setPageIndex] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [pagingLoading, setPagingLoading] = useState(false)

  // 根据 total 算总页数
  const pageCount = useMemo(() => {
  const total = detail?.total ?? 0
    return Math.max(1, Math.ceil(total / pageSize))
  }, [detail?.total, pageSize])

  const loadDetailPage = async (
    nextPageIndex: number,
    nextPageSize: number = pageSize
  ) => {
    const safePageIndex = Math.min(
      Math.max(nextPageIndex, 0),
      Math.max(0, Math.ceil((detail?.total ?? 0) / nextPageSize) - 1)
    )

    if (pagingLoading) return

    try {
      setPagingLoading(true)

      const res = await fetchUserInviteDetails({
        current: safePageIndex + 1, // 后端从 1 开始
        page_size: nextPageSize,
      })

      setDetail(res)
      setPageIndex(safePageIndex)
      setPageSize(nextPageSize)
    } catch (err: any) {
      toast.error(err?.message || "加载失败")
    } finally {
      setPagingLoading(false)
    }
  }

  const refreshInviteData = async () => {
    // 详情按当前页刷新（如果你希望生成后回第一页：current 改 1 + setPageIndex(0)）
    const current = pageIndex + 1

    const [userInfoRes, infoRes, detailRes] = await Promise.all([
      fetchUserInfo(),
      fetchUserInviteInfo(),
      fetchUserInviteDetails({ current, page_size: pageSize }),
    ])
    setUserInfo(userInfoRes.data)
    setInviteInfo(infoRes.data)
    setDetail(detailRes)
  }

  const refreshAll = async () => {
    await refreshInviteData()
  }

  const handleGenerateInviteCode = async () => {
    if (genLoading) return

    try {
      setGenLoading(true)

      const res: UserInviteSaveResponse = await fetchUserInviteSave()
      if (res.status !== "success" || !res.data) {
        toast.error(res.message || "生成失败")
        return
      }

      toast.success("邀请码已生成")
      await refreshInviteData()
    } catch (err: any) {
      toast.error(err?.message || "生成失败")
    } finally {
      setGenLoading(false)
    }
  }

  useEffect(() => {
    const load = async () => {
      try {
        const [userInfoRes, infoRes, detailRes, configRes] = await Promise.all([
          fetchUserInfo(),
          fetchUserInviteInfo(),
          fetchUserInviteDetails({ current: 1, page_size: pageSize }),
          fetchUserConfig(),
        ])
        setUserInfo(userInfoRes.data)
        setInviteInfo(infoRes.data)
        setDetail(detailRes)
        setConfig(configRes.data)
      } catch (e: any) {
        setError(e?.message || "加载失败")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const stat = useMemo(() => {
    const s = inviteInfo?.stat
    if (!s) return null
    const [registeredUsers, totalCommission, confirmingCommission, commissionRate, remainCommission] = s
    return {
      registeredUsers,
      totalCommission,
      confirmingCommission,
      commissionRate,
      remainCommission,
    }
  }, [inviteInfo])

  if (loading) return <div className={cn("p-4", className)}>加载中...</div>
  if (error) return <div className={cn("p-4 text-red-500", className)}>{error}</div>
  if (!inviteInfo || !stat) return <div className={cn("p-4", className)}>暂无数据</div>

  return (
    <div className={cn("space-y-6", className)}>
      {/* 统计卡片（风格对齐你现有 SectionCards） */}
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
				<StatCard
          title="当前剩余佣金"
          value={formatMoneyCent(stat.remainCommission)}
          icon={<Wallet className="h-4 w-4" />}
          actions={
            <>
              <Button
                size="sm"
                variant="outline"
                className="h-8 rounded-lg mx-1 cursor-pointer"
                onClick={() => {
                  setOpenTransfer(true)
                }}
              >
                划转
              </Button>

              <Button
                size="sm"
                className="h-8 rounded-lg mx-1 cursor-pointer"
                onClick={() => {
                  setOpenWithdraw(true)
                }}
              >
                提现
              </Button>
            </>
          }
        />
        <StatCard
          title="累计获得佣金"
          value={formatMoneyCent(stat.totalCommission)}
          sub="历史已累计到账"
          icon={<Coins className="h-4 w-4" />}
        />
        <StatCard
          title="确认中的佣金"
          value={formatMoneyCent(stat.confirmingCommission)}
          sub="待佣金确认后划转到佣金余额"
          icon={<Hourglass className="h-4 w-4" />}
        />
        <StatCard
          title="佣金比例"
          value={`${stat.commissionRate}%`}
          sub="当前分佣比例"
          icon={<Percent className="h-4 w-4" />}
        />
				<StatCard
          title="已注册用户数"
          value={stat.registeredUsers}
          sub="通过你的邀请码注册的用户数量"
          icon={<Users className="h-4 w-4" />}
        />
      </div>

      {/* 邀请码列表 */}
      <Card className="rounded-2xl">
        <CardHeader className="flex items-start justify-between gap-4">
          {/* 左侧：标题 + 数量 + 描述 */}
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Ticket className="h-4 w-4 text-muted-foreground" />
                邀请码
              </CardTitle>

              {/* 邀请码数量放这里 */}
              <Badge variant="outline" className="tabular-nums">
                {inviteInfo.codes.length} 个
              </Badge>
            </div>

            <CardDescription>
              复制邀请链接，分享给好友，好友通过链接注册，您将获得佣金
            </CardDescription>
          </div>

          {/* 右侧：仅操作按钮 */}
          <div className="shrink-0">
            <Button
              size="sm"
              className="gap-2 cursor-pointer"
              onClick={handleGenerateInviteCode}
              disabled={genLoading}
            >
              <Plus className="h-4 w-4" />
              {genLoading ? "生成中..." : "生成邀请码"}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="overflow-hidden rounded-xl border">
            <Table>
              <TableHeader className="bg-muted sticky top-0 z-10">
                <TableRow>
                  <TableHead className="w-[240px] pl-3">邀请码</TableHead>
                  <TableHead className="w-[200px]">创建时间</TableHead>
                  <TableHead className="w-[120px]">状态</TableHead>
                  <TableHead>邀请链接</TableHead>
                  <TableHead className="w-[120px] pr-3">复制链接</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inviteInfo.codes.map((c) => {
                  const url = buildRegisterUrl(c.code)
                  return (
                    <TableRow key={`${c.user_id}-${c.code}`}>
                      <TableCell className="pl-3">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 cursor-pointer"
                            onClick={async () => {
                              await navigator.clipboard.writeText(c.code)
                              toast.success("已复制邀请码")
                            }}
                            title="复制邀请码"
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <span className="font-mono font-medium">{c.code}</span>
                        </div>
                      </TableCell>

                      <TableCell className="tabular-nums">
                        <div className="flex items-center gap-2 text-sm">
                          <CalendarClock className="h-4 w-4 text-muted-foreground" />
                          {formatTsSeconds(c.created_at)}
                        </div>
                      </TableCell>

                      <TableCell>
                        {c.status ? (
                          <Badge variant="default">已使用</Badge>
                        ) : (
                          <Badge variant="secondary">未使用</Badge>
                        )}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Link2 className="h-4 w-4 text-muted-foreground" />
                          <span className="truncate text-sm text-muted-foreground">{url}</span>
                        </div>
                      </TableCell>

                      <TableCell className="pr-3">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 cursor-pointer"
                          onClick={async () => {
                            await navigator.clipboard.writeText(url)
                            toast.success("已复制注册链接")
                          }}
                        >
                          <Copy className="h-4 w-4" />
                          复制链接
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}

                {!inviteInfo.codes.length ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      暂无邀请码
                    </TableCell>
                  </TableRow>
                ) : null}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* 佣金发放记录 */}
      <Card className="rounded-2xl">
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Coins className="h-4 w-4 text-muted-foreground" />
              佣金发放记录
            </CardTitle>
            <CardDescription>显示订单金额、发放佣金与发放时间</CardDescription>
          </div>

          <Badge variant="outline" className="tabular-nums">
            共 {detail?.total ?? 0} 条
          </Badge>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <div className="overflow-hidden rounded-xl border mb-5">
            <Table>
              <TableHeader className="bg-muted sticky top-0 z-10">
                <TableRow>
                  <TableHead className="pl-3">订单号</TableHead>
                  <TableHead className="w-[160px]">订单金额</TableHead>
                  <TableHead className="w-[160px]">发放佣金</TableHead>
                  <TableHead className="w-[200px]">发放时间</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {detail?.data?.map((it) => (
                  <TableRow key={it.id}>
                    <TableCell className="pl-3">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 cursor-pointer"
                          onClick={async () => {
                            await navigator.clipboard.writeText(it.trade_no)
                            toast.success("已复制订单号")
                          }}
                          title="复制订单号"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <span className="font-mono text-sm">{it.trade_no}</span>
                      </div>
                    </TableCell>

                    <TableCell className="tabular-nums">
                      {formatMoneyCent(it.order_amount)}
                    </TableCell>

                    <TableCell className="tabular-nums">
                      {formatMoneyCent(it.get_amount)}
                    </TableCell>

                    <TableCell className="tabular-nums">
                      {formatTsSeconds(it.created_at)}
                    </TableCell>
                  </TableRow>
                ))}

                {!detail?.data?.length ? (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                      暂无发放记录
                    </TableCell>
                  </TableRow>
                ) : null}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
              
            </div>
            <div className="flex items-center justify-between px-1">
              <div className="flex w-full items-center gap-8 lg:w-fit">
                {/* ✅ 每页条数选择 */}
                <div className="hidden items-center gap-2 lg:flex">
                  <Label htmlFor="rows-per-page" className="text-sm font-medium">
                    每页显示
                  </Label>

                  <Select
                    value={`${pageSize}`}
                    onValueChange={(value) => {
                      const nextSize = Number(value)
                      // 切换 pageSize：回到第一页
                      loadDetailPage(0, nextSize)
                    }}
                  >
                    <SelectTrigger
                      size="sm"
                      className="w-20 cursor-pointer"
                      id="rows-per-page"
                    >
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent side="top">
                      {[10, 20, 30, 50].map((size) => (
                        <SelectItem key={size} value={`${size}`}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Label className="text-sm font-medium">条</Label>
                </div>

                {/* 当前页 */}
                <div className="flex w-fit items-center justify-center text-sm font-medium">
                  第 {pageIndex + 1} / {pageCount} 页
                </div>

                {/* 翻页按钮 */}
                <div className="ml-auto flex items-center gap-2 lg:ml-0">
                  <Button
                    variant="outline"
                    className="hidden h-8 w-8 p-0 lg:flex cursor-pointer"
                    onClick={() => loadDetailPage(0)}
                    disabled={pagingLoading || pageIndex === 0}
                  >
                    <ChevronsLeft className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="outline"
                    className="size-8 cursor-pointer"
                    size="icon"
                    onClick={() => loadDetailPage(pageIndex - 1)}
                    disabled={pagingLoading || pageIndex === 0}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="outline"
                    className="size-8 cursor-pointer"
                    size="icon"
                    onClick={() => loadDetailPage(pageIndex + 1)}
                    disabled={pagingLoading || pageIndex >= pageCount - 1}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="outline"
                    className="hidden size-8 lg:flex cursor-pointer"
                    size="icon"
                    onClick={() => loadDetailPage(pageCount - 1)}
                    disabled={pagingLoading || pageIndex >= pageCount - 1}
                  >
                    <ChevronsRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
            
          </div>
        </CardContent>
      </Card>

      <WithdrawDialog
        open={openWithdraw}
        onOpenChange={setOpenWithdraw}
        methods={config?.withdraw_methods ?? ["Paypal"]}
        onSuccess={refreshAll}
      />

      <TransferDialog
        open={openTransfer}
        onOpenChange={setOpenTransfer}
        remainCommission={stat.remainCommission}
        balance={userInfo.balance}
        onSuccess={refreshAll}
      />
    </div>
  )
}
