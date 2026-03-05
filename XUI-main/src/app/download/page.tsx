import { BaseLayout } from "@/components/layouts/base-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Smartphone, Monitor, Apple, HardDrive, Rocket, Copy, Eye, EyeOff, Loader2, AlertTriangle, ChevronLeft, ChevronRight } from "lucide-react"
import { accountTypeDescriptions, type SharedAccount } from "@/data/shared-accounts"
import { fetchSharedAccounts } from "@/api/shared-accounts"
import { useState, useEffect } from "react"
import { toast } from "sonner"

interface DownloadItem {
  name: string
  url: string
  variant?: string
  password?: string
}

interface ClientSection {
  title: string
  description: string
  icon: React.ReactNode
  platforms: {
    name: string
    items: DownloadItem[]
  }[]
}

const downloadData: ClientSection[] = [
  {
    title: "FlClash",
    description: "全平台通用的现代化代理客户端",
    icon: <HardDrive className="h-6 w-6" />,
    platforms: [
      {
        name: "Android",
        items: [
          {
            name: "ARM64-v8a",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-android-arm64-v8a.apk",
            variant: "推荐"
          },
          {
            name: "ARMv7",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-android-armeabi-v7a.apk"
          },
          {
            name: "x86_64",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-android-x86_64.apk"
          }
        ]
      },
      {
        name: "Windows",
        items: [
          {
            name: "安装包 (x64)",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-windows-amd64-setup.exe",
            variant: "推荐"
          },
          {
            name: "便携版 (x64)",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-windows-amd64.zip"
          }
        ]
      },
      {
        name: "macOS",
        items: [
          {
            name: "Apple Silicon (M芯片)",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-macos-arm64.dmg",
            variant: "推荐"
          },
          {
            name: "Intel (x64)",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-macos-amd64.dmg"
          }
        ]
      },
      {
        name: "Linux",
        items: [
          {
            name: "AppImage (x64)",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-linux-amd64.AppImage"
          },
          {
            name: "Deb包 (x64)",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-linux-amd64.deb"
          },
          {
            name: "RPM包 (x64)",
            url: "https://github.com/chen08209/FlClash/releases/download/v0.8.91/FlClash-0.8.91-linux-amd64.deb"
          }
        ]
      }
    ]
  },
  {
    title: "Clash Meta",
    description: "专业代理客户端",
    icon: <Smartphone className="h-6 w-6" />,
    platforms: [
      {
        name: "Android",
        items: [
          {
            name: "ARM64-v8a",
            url: "https://wwsg.lanzouk.com/iStua2npzqli",
            variant: "推荐",
            password: "2znu"
          },
          {
            name: "ARM64-v8a (备用)",
            url: "https://github.com/MetaCubeX/ClashMetaForAndroid/releases/download/v2.11.6/cmfa-2.11.6-meta-arm64-v8a-release.apk"
          },
          {
            name: "ARMv7",
            url: "https://wwsg.lanzouk.com/i7Vh12npqefg",
            password: "93d3"
          },
          {
            name: "ARMv7 (备用)",
            url: "https://github.com/MetaCubeX/ClashMetaForAndroid/releases/download/v2.11.6/cmfa-2.11.6-meta-armeabi-v7a-release.apk"
          }
        ]
      },
      {
        name: "macOS",
        items: [
          {
            name: "Intel/AMD 处理器",
            url: "https://wwsg.lanzouk.com/iEjNd2npxmde",
            password: "1py8"
          },
          {
            name: "Apple M 处理器",
            url: "https://wwsg.lanzouk.com/irnXw2nptvfg",
            variant: "推荐",
            password: "bzw5"
          }
        ]
      }
    ]
  },
  {
    title: "Clash Verge Rev",
    description: "Windows 专用代理客户端",
    icon: <Monitor className="h-6 w-6" />,
    platforms: [
      {
        name: "Windows",
        items: [
          {
            name: "64位版本",
            url: "https://wwsg.lanzoup.com/iJp4m2npuwjc",
            variant: "推荐",
            password: "e1cx"
          },
          {
            name: "32位版本",
            url: "https://wwsg.lanzouk.com/iIaHE2npvzjg",
            password: "3gob"
          }
        ]
      }
    ]
  }
]

// 分页组件
function Pagination({
  currentPage,
  totalPages,
  onPageChange
}: {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}) {
  if (totalPages <= 1) return null

  const pages = []
  // 移动端显示更少的页码按钮
  const maxVisiblePages = 3

  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1)
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
      {/* 移动端：简化的导航按钮 */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-8 w-8 p-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {/* 桌面端：显示首页按钮 */}
        {startPage > 1 && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(1)}
              className="hidden sm:flex h-8 w-8 p-0"
            >
              1
            </Button>
            {startPage > 2 && (
              <span className="hidden sm:inline text-sm text-muted-foreground px-2">...</span>
            )}
          </>
        )}

        {/* 页码按钮 */}
        {pages.map((page) => (
          <Button
            key={page}
            variant={currentPage === page ? "default" : "outline"}
            size="sm"
            onClick={() => onPageChange(page)}
            className="h-8 w-8 p-0"
          >
            {page}
          </Button>
        ))}

        {/* 桌面端：显示末页按钮 */}
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && (
              <span className="hidden sm:inline text-sm text-muted-foreground px-2">...</span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(totalPages)}
              className="hidden sm:flex h-8 w-8 p-0"
            >
              {totalPages}
            </Button>
          </>
        )}

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="h-8 w-8 p-0"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* 页面信息 */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span>第 {currentPage} 页，共 {totalPages} 页</span>
        {/* 移动端：快速跳转按钮 */}
        <div className="sm:hidden flex gap-1">
          {currentPage > 2 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPageChange(1)}
              className="h-6 px-2 text-xs"
            >
              首页
            </Button>
          )}
          {currentPage < totalPages - 1 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPageChange(totalPages)}
              className="h-6 px-2 text-xs"
            >
              末页
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

function AccountCard({ account }: { account: SharedAccount }) {
  const [showPassword, setShowPassword] = useState(false)

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success(`${type}已复制到剪贴板`)
    } catch (err) {
      toast.error(`复制${type}失败`)
    }
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <Rocket className="h-4 w-4 text-muted-foreground flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="font-medium text-sm break-all">{account.email}</span>
            <div className="flex gap-1">
              {account.country === '美国' && (
                <Badge variant="secondary" className="text-xs">
                  美区
                </Badge>
              )}
              {account.status === '正常' && (
                <Badge variant="default" className="text-xs">
                  可用
                </Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground font-mono break-all">
              {showPassword ? account.password : '••••••••'}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 flex-shrink-0"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </Button>
          </div>
          {account.time && (
            <span className="text-xs text-muted-foreground block mt-1">
              更新: {account.time.split(' ')[0]}
            </span>
          )}
        </div>
      </div>
      <div className="flex gap-2 sm:ml-4 flex-shrink-0">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 sm:flex-initial"
          onClick={() => copyToClipboard(account.email, '账号')}
        >
          <Copy className="h-3 w-3 sm:mr-1" />
          <span className="hidden sm:inline">复制账号</span>
          <span className="sm:hidden">账号</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 sm:flex-initial"
          onClick={() => copyToClipboard(account.password, '密码')}
        >
          <Copy className="h-3 w-3 sm:mr-1" />
          <span className="hidden sm:inline">复制密码</span>
          <span className="sm:hidden">密码</span>
        </Button>
      </div>
    </div>
  )
}

function SharedAccountsContent() {
  const [accounts, setAccounts] = useState<SharedAccount[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPageUS, setCurrentPageUS] = useState(1)
  const [currentPageOther, setCurrentPageOther] = useState(1)
  const typeInfo = accountTypeDescriptions.shadowrocket

  // 分页配置
  const itemsPerPage = 10

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchSharedAccounts()
        setAccounts(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "加载账号失败")
      } finally {
        setLoading(false)
      }
    }

    loadAccounts()
  }, [])

  // 按地区分组账号
  const accountsByRegion = {
    '美国区': accounts.filter(acc => acc.country === '美国'),
    '其他区域': accounts.filter(acc => acc.country !== '美国')
  }

  // 分页逻辑
  const getPaginatedAccounts = (accounts: SharedAccount[], currentPage: number) => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return accounts.slice(startIndex, endIndex)
  }

  const getTotalPages = (accounts: SharedAccount[]) => {
    return Math.ceil(accounts.length / itemsPerPage)
  }

  const usAccounts = accountsByRegion['美国区']
  const otherAccounts = accountsByRegion['其他区域']
  const paginatedUSAccounts = getPaginatedAccounts(usAccounts, currentPageUS)
  const paginatedOtherAccounts = getPaginatedAccounts(otherAccounts, currentPageOther)
  const totalPagesUS = getTotalPages(usAccounts)
  const totalPagesOther = getTotalPages(otherAccounts)

  if (loading) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-center space-x-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-sm text-muted-foreground">正在加载共享账号...</span>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-center space-x-2 text-destructive">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm">加载失败: {error}</span>
            </div>
            <div className="mt-4 text-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.reload()}
              >
                重试
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 使用说明 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Rocket className="h-5 w-5" />
            {typeInfo.name} 共享账号使用说明
          </CardTitle>
          <CardDescription className="text-sm">
            请严格按照以下步骤操作，避免账号被锁定
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {typeInfo.instructions.map((instruction, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-medium flex-shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-sm text-muted-foreground leading-relaxed">{instruction}</span>
              </div>
            ))}
          </div>

          <div className="p-4 bg-destructive/10 rounded-lg space-y-2">
            <p className="text-sm text-destructive font-medium flex items-center gap-1">
              ⚠️ 重要提醒
            </p>
            <div className="text-sm text-destructive/80 space-y-2">
              <p>• 请勿在iCloud、Game Center等处登录共享账号</p>
              <p>• 仅在App Store中使用，下载完成后立即退出</p>
              <p>• 违反使用规则可能导致设备被封，概不负责</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 美区账号 */}
      {usAccounts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Apple className="h-5 w-5" />
              美区账号 ({usAccounts.length} 个)
            </CardTitle>
            <CardDescription className="text-sm">
              美国区Apple ID，可下载美区独有应用
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {paginatedUSAccounts.map((account, index) => (
                <AccountCard key={account.id || index} account={account} />
              ))}
            </div>
            <Pagination
              currentPage={currentPageUS}
              totalPages={totalPagesUS}
              onPageChange={setCurrentPageUS}
            />
          </CardContent>
        </Card>
      )}

      {/* 其他区域账号 */}
      {otherAccounts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Smartphone className="h-5 w-5" />
              通用账号 ({otherAccounts.length} 个)
            </CardTitle>
            <CardDescription className="text-sm">
              通用Apple ID账号
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {paginatedOtherAccounts.map((account, index) => (
                <AccountCard key={account.id || index} account={account} />
              ))}
            </div>
            <Pagination
              currentPage={currentPageOther}
              totalPages={totalPagesOther}
              onPageChange={setCurrentPageOther}
            />
          </CardContent>
        </Card>
      )}

      {/* 没有账号时的提示 */}
      {accounts.length === 0 && (
        <Card>
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">暂无可用的共享账号</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.reload()}
              >
                刷新
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function DownloadButton({ item }: { item: DownloadItem }) {
  return (
    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-3">
        <Download className="h-4 w-4 text-muted-foreground" />
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium">{item.name}</span>
            {item.variant && (
              <Badge variant="default" className="text-xs">
                {item.variant}
              </Badge>
            )}
          </div>
          {item.password && (
            <span className="text-sm text-muted-foreground">
              提取码: {item.password}
            </span>
          )}
        </div>
      </div>
      <Button
        asChild
        size="sm"
        className="ml-4"
      >
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          下载
        </a>
      </Button>
    </div>
  )
}

export default function DownloadPage() {
  return (
    <BaseLayout
      title="客户端下载"
      description="选择合适的客户端下载"
    >
      <div className="@container/main px-4 lg:px-6 space-y-6">
        <Tabs defaultValue="apps" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="apps" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              客户端下载
            </TabsTrigger>
            <TabsTrigger value="accounts" className="flex items-center gap-2">
              <Rocket className="h-4 w-4" />
              小火箭共享账号
            </TabsTrigger>
          </TabsList>

          <TabsContent value="apps" className="space-y-8 mt-6">
            {downloadData.map((section, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    {section.icon}
                    {section.title}
                  </CardTitle>
                  <CardDescription>
                    {section.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {section.platforms.map((platform, platformIndex) => (
                      <div key={platformIndex} className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2 border-b pb-2">
                          {platform.name === "Android" && <Smartphone className="h-5 w-5" />}
                          {platform.name === "Windows" && <Monitor className="h-5 w-5" />}
                          {platform.name === "macOS" && <Apple className="h-5 w-5" />}
                          {platform.name === "Linux" && <HardDrive className="h-5 w-5" />}
                          {platform.name}
                        </h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                          {platform.items.map((item, itemIndex) => (
                            <DownloadButton key={itemIndex} item={item} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="mt-8 p-6 bg-muted/50 rounded-lg">
              <h3 className="font-semibold mb-2">使用说明</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• 推荐优先选择标有"推荐"标签的版本</li>
                <li>• 对于蓝奏云下载链接，请使用提供的提取码</li>
                <li>• Android设备通常选择ARM64-v8a版本</li>
                <li>• macOS设备请根据处理器类型选择对应版本</li>
                <li>• 如遇下载问题，可尝试备用下载通道</li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="accounts" className="mt-6">
            <SharedAccountsContent />
          </TabsContent>
        </Tabs>
      </div>
    </BaseLayout>
  )
}