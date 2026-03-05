import { useState, useEffect } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "@/components/ui/popover"
import {
  Copy,
  ExternalLink,
  Smartphone,
  Laptop,
  Router,
  Globe,
  ChevronDown,
  ChevronUp
} from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { fetchUserSubscribe } from "@/api/user"
import type { UserSubscribeResponse } from "@/api/user"

interface SubscriptionSectionProps {
  className?: string
}

interface SubscriptionType {
  name: string
  icon: React.ReactNode
  flag?: string
  oneClickPrefix?: string
  description: string
}

const subscriptionTypes: SubscriptionType[] = [
  {
    name: "Clash",
    icon: <Laptop className="h-4 w-4" />,
    flag: "clash",
    oneClickPrefix: "clash://install-config?url=",
    description: "适用于全平台"
  },
  {
    name: "FLClash",
    icon: <Laptop className="h-4 w-4" />,
    flag: "flclash",
    oneClickPrefix: "flclash://install-config?url=",
    description: "适用于全平台"
  },
  {
    name: "V2Ray",
    icon: <Globe className="h-4 w-4" />,
    flag: "v2ray",
    description: "通用 V2Ray 格式"
  },
  {
    name: "Shadowrocket",
    icon: <Smartphone className="h-4 w-4" />,
    flag: "shadowrocket",
    oneClickPrefix: "shadowrocket://add/sub://",
    description: "iOS 小火箭"
  },
  {
    name: "QuantumultX",
    icon: <Smartphone className="h-4 w-4" />,
    oneClickPrefix:
      "quantumult-x:///update-configuration?remote-resource=%7B%22server_remote%22:%5B%22",
    description: "iOS QuantumultX"
  },
  {
    name: "Sing-box",
    icon: <Router className="h-4 w-4" />,
    flag: "sing",
    oneClickPrefix: "sing-box://import-remote-profile?url=",
    description: "新一代通用代理工具"
  },
  {
    name: "Surge",
    icon: <Laptop className="h-4 w-4" />,
    flag: "surge",
    description: "iOS/macOS Surge"
  },
  {
    name: "Surfboard",
    icon: <Smartphone className="h-4 w-4" />,
    flag: "surfboard",
    oneClickPrefix: "surfboard:///install-config?url=",
    description: "Android Surfboard"
  },
  {
    name: "Shadowsocks",
    icon: <Globe className="h-4 w-4" />,
    flag: "shadowsocks",
    description: "Shadowsocks 格式"
  },
  {
    name: "SSR",
    icon: <Globe className="h-4 w-4" />,
    flag: "shadowsocks",
    oneClickPrefix: "sub://",
    description: "ShadowsocksR 格式"
  },
  {
    name: "Passwall",
    icon: <Router className="h-4 w-4" />,
    flag: "passwall",
    description: "OpenWrt Passwall"
  },
  {
    name: "Karing",
    icon: <Globe className="h-4 w-4" />,
    flag: "Karing",
    oneClickPrefix: "karing://install-config?url=",
    description: "全平台通用工具"
  }
]

export function SubscriptionSection({ className }: SubscriptionSectionProps) {
  const [openPopover, setOpenPopover] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [subscribeData, setSubscribeData] =
    useState<UserSubscribeResponse["data"] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchUserSubscribe()
        setSubscribeData(res.data)
      } catch (e) {
        setError("订阅信息加载失败")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const getSubscriptionConfig = () => {
    if (!subscribeData?.subscribe_url) return { baseUrl: "" }
    return { baseUrl: subscribeData.subscribe_url }
  }

  const generateSubscriptionUrl = (flag?: string) => {
    const { baseUrl } = getSubscriptionConfig()
    if (!baseUrl) return ""

    try {
      const url = new URL(baseUrl.startsWith("http") ? baseUrl : `https://${baseUrl}`)
      if (flag) url.searchParams.set("flag", flag)
      return url.toString()
    } catch {
      const sep = baseUrl.includes("?") ? "&" : "?"
      return flag ? `${baseUrl}${sep}flag=${flag}` : baseUrl
    }
  }

  const generateOneClickUrl = (type: SubscriptionType) => {
    if (!type.oneClickPrefix) return null
    const url = generateSubscriptionUrl(type.flag)
    if (!url) return null

    if (type.name === "Shadowrocket" || type.name === "SSR") {
      return `${type.oneClickPrefix}${btoa(url)}`
    }

    if (type.name === "QuantumultX") {
      return `${type.oneClickPrefix}${encodeURIComponent(url)},tag=V2FLUX%20Network%22%5D%7D`
    }

    return `${type.oneClickPrefix}${encodeURIComponent(url)}`
  }

  const copyToClipboard = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text)
    toast.success(`${label} 已复制`)
  }

  const handleOneClick = (url: string) => {
    const iframe = document.createElement("iframe")
    iframe.style.display = "none"
    iframe.src = url
    document.body.appendChild(iframe)
    setTimeout(() => iframe.remove(), 1000)
  }

  if (loading || error || !subscribeData) return null

  /** 🔽 订阅列表本体（复用） */
  const SubscriptionGrid = (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {subscriptionTypes.map((type) => (
        <Popover
          key={type.name}
          open={openPopover === type.name}
          onOpenChange={(o) => setOpenPopover(o ? type.name : null)}
        >
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="h-auto flex-col gap-2 p-4"
            >
              {type.icon}
              <div className="text-center">
                <div className="font-medium text-sm">{type.name}</div>
                <div className="text-xs text-muted-foreground">
                  {type.description}
                </div>
              </div>
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-80">
            <div className="space-y-3">
              <div className="text-xs font-mono break-all p-2 bg-muted rounded">
                {generateSubscriptionUrl(type.flag)}
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  copyToClipboard(
                    generateSubscriptionUrl(type.flag),
                    type.name
                  )
                }
              >
                <Copy className="h-3 w-3 mr-1" />
                复制订阅
              </Button>

              {generateOneClickUrl(type) && (
                <Button
                  className="w-full"
                  onClick={() =>
                    handleOneClick(generateOneClickUrl(type)!)
                  }
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  一键导入
                </Button>
              )}
            </div>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Router className="h-5 w-5" />
          我的订阅
        </CardTitle>
        <CardDescription>
          选择适合你设备的订阅格式
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="sm:hidden">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <>
                <ChevronUp className="h-4 w-4 mr-2" />
                收起订阅列表
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4 mr-2" />
                查看订阅列表
              </>
            )}
          </Button>
        </div>

        {/* ✅ 订阅列表：只渲染一次 */}
        <div
          className={cn(
            "mt-4",
            "hidden sm:block",
            mobileOpen && "block sm:block"
          )}
        >
          {SubscriptionGrid}
        </div>
      </CardContent>
    </Card>
  )
}
