"use client"

import { cn } from "@/lib/utils"
import { Icon } from '@iconify/react'

interface CountryNodeCardProps {
  className?: string
  direction?: "left" | "right"
}

const countries = [
  { code: "us", name: "美国" },
  { code: "hk", name: "香港" },
  { code: "jp", name: "日本" },
  { code: "sg", name: "新加坡" },
  { code: "gb", name: "英国" },
  { code: "de", name: "德国" },
  { code: "fr", name: "法国" },
  { code: "ca", name: "加拿大" },
  { code: "au", name: "澳大利亚" },
  { code: "kr", name: "韩国" },
  { code: "tw", name: "台湾" },
  { code: "nl", name: "荷兰" },
  { code: "it", name: "意大利" },
  { code: "es", name: "西班牙" },
  { code: "se", name: "瑞典" },
  { code: "ch", name: "瑞士" },
  { code: "in", name: "印度" },
  { code: "br", name: "巴西" },
  { code: "ru", name: "俄罗斯" },
  { code: "th", name: "泰国" },
]

export function CountryNodeCard({
  className,
  direction = "left"
}: CountryNodeCardProps) {
  const isRight = direction === "right"

  return (
    <div className={cn("group relative aspect-[4/3] w-full max-h-[500px]", className)}>
      <div className="perspective-distant transform-3d h-full">
        {/* Animated background glow */}
        <div className="absolute sm:-inset-8 rounded-3xl bg-gradient-to-r from-primary/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-all duration-1000 blur-2xl" />

        {/* Main 3D container */}
        <div className="relative size-full transform-3d group-hover:rotate-x-8 group-hover:rotate-y-12 group-hover:translate-z-16 transition-all duration-700 ease-out">

          {/* Depth layers for 3D effect */}
          <div className="absolute inset-0 translate-y-4 translate-x-2 -translate-z-8 rounded-2xl">
            <div className="size-full rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-background/40 to-secondary/10 shadow-xl" />
          </div>

          {/* Main content container */}
          <div className="relative z-10 size-full rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 bg-card">
            {/* Shimmer effect */}
            <div className={cn(
              "absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transition-transform duration-1000 ease-out pointer-events-none",
              isRight
                ? "translate-x-full group-hover:-translate-x-full"
                : "-translate-x-full group-hover:translate-x-full"
            )} />

            {/* Content fade mask - 优化为上下渐变 */}
            <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-card to-transparent pointer-events-none z-15" />
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-card to-transparent pointer-events-none z-15" />

            {/* Scrolling country cards */}
            <div className="relative h-full overflow-hidden">
              <div className="grid grid-cols-2 gap-3 p-5 animate-scroll-vertical-slow">
                {/* First copy */}
                {countries.map((country, index) => (
                  <div
                    key={`${country.code}-1-${index}`}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 hover:bg-accent/50 transition-colors flex-shrink-0"
                  >
                    <Icon icon={`circle-flags:${country.code}`} className="text-4xl flex-shrink-0" />
                    <div className="overflow-hidden">
                      <div className="font-semibold text-sm text-foreground truncate">{country.name}</div>
                      <div className="text-xs text-muted-foreground uppercase">{country.code}</div>
                    </div>
                  </div>
                ))}
                {/* Second copy for seamless loop */}
                {countries.map((country, index) => (
                  <div
                    key={`${country.code}-2-${index}`}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 hover:bg-accent/50 transition-colors flex-shrink-0"
                  >
                    <Icon icon={`circle-flags:${country.code}`} className="text-4xl flex-shrink-0" />
                    <div className="overflow-hidden">
                      <div className="font-semibold text-sm text-foreground truncate">{country.name}</div>
                      <div className="text-xs text-muted-foreground uppercase">{country.code}</div>
                    </div>
                  </div>
                ))}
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
