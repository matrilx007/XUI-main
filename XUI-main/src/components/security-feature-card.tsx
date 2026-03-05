"use client"

import { cn } from "@/lib/utils"
import { Shield, Lock, Eye, Server, Zap, Globe } from "lucide-react"

interface SecurityFeatureCardProps {
  className?: string
  direction?: "left" | "right"
}

const securityFeatures = [
  { icon: Shield, label: "AES-256 加密", color: "text-blue-500" },
  { icon: Lock, label: "零日志政策", color: "text-green-500" },
  { icon: Eye, label: "隐私保护", color: "text-purple-500" },
  { icon: Server, label: "专用服务器", color: "text-orange-500" },
  { icon: Zap, label: "智能路由", color: "text-yellow-500" },
  { icon: Globe, label: "全球加速", color: "text-cyan-500" },
]

export function SecurityFeatureCard({
  className,
  direction = "right"
}: SecurityFeatureCardProps) {
  const isRight = direction === "right"

  return (
    <div className={cn("group relative aspect-[4/3] w-full max-h-[500px]", className)}>
      <div className="perspective-distant transform-3d h-full">
        {/* Animated background glow */}
        <div className="absolute sm:-inset-8 rounded-3xl bg-gradient-to-r from-primary/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-all duration-1000 blur-2xl" />

        {/* Main 3D container */}
        <div className="relative size-full transform-3d group-hover:rotate-x-8 group-hover:-rotate-y-12 group-hover:translate-z-16 transition-all duration-700 ease-out">

          {/* Depth layers for 3D effect */}
          <div className="absolute inset-0 translate-y-4 translate-x-2 -translate-z-8 rounded-2xl -z-10">
            <div className="size-full rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-background/40 to-secondary/10 shadow-xl" />
          </div>

          {/* Main content container */}
          <div className="relative z-10 size-full rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 bg-gradient-to-br from-card via-card to-primary/5">
            {/* Shimmer effect */}
            <div className={cn(
              "absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transition-transform duration-1000 ease-out pointer-events-none",
              isRight
                ? "translate-x-full group-hover:-translate-x-full"
                : "-translate-x-full group-hover:translate-x-full"
            )} />

            {/* Security features grid */}
            <div className="relative h-full p-6 flex flex-col justify-center">
              {/* Title */}
              <div className="mb-4 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">安全保障</h3>
                <p className="text-xs text-muted-foreground mt-1">企业级加密 · 零日志策略</p>
              </div>

              {/* Features grid */}
              <div className="grid grid-cols-2 gap-3">
                {securityFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="group/item relative p-3 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-accent/30 transition-all duration-300"
                  >
                    {/* Animated gradient background on hover */}
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />

                    <div className="relative flex flex-col items-center text-center gap-1.5">
                      <div className={cn(
                        "p-1.5 rounded-lg bg-background/80 transition-transform duration-300 group-hover/item:scale-110",
                        feature.color
                      )}>
                        <feature.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-foreground leading-tight">{feature.label}</span>
                    </div>

                    {/* Pulse effect on hover */}
                    <div className="absolute inset-0 rounded-lg ring-1 ring-primary/0 group-hover/item:ring-primary/30 transition-all duration-300" />
                  </div>
                ))}
              </div>

              {/* Bottom stats */}
              <div className="mt-4 grid grid-cols-3 gap-3 pt-4 border-t border-border/50">
                <div className="text-center">
                  <div className="text-xl font-bold text-primary">256-bit</div>
                  <div className="text-[10px] text-muted-foreground">加密强度</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-primary">99.9%</div>
                  <div className="text-[10px] text-muted-foreground">安全性</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-primary">24/7</div>
                  <div className="text-[10px] text-muted-foreground">监控</div>
                </div>
              </div>
            </div>

            {/* Border highlight */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-white/20 dark:ring-white/10 group-hover:ring-primary/40 transition-all duration-500" />
          </div>
        </div>
      </div>
    </div>
  )
}
