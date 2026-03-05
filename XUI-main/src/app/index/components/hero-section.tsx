"use client"

import { ArrowRight, Rocket, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DotPattern } from '@/components/dot-pattern'
import { assetUrl, getAppUrl } from "@/lib/utils"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-background/80 pt-20 sm:pt-32 pb-16">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        {/* Dot pattern overlay using reusable component */}
        <DotPattern className="opacity-100" size="md" fadeStyle="ellipse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="mx-auto max-w-4xl text-center">
          {/* Announcement Badge */}
          <div className="mb-8 flex justify-center">
            <Badge variant="default" className="px-4 py-2 border-foreground">
              <Rocket className="w-3 h-3 mr-2 fill-current" />
              全球节点 · 极速连接 · 安全可靠
              {/* <ArrowRight className="w-3 h-3 ml-2" /> */}
            </Badge>
          </div>

          {/* Main Headline */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            全球加速
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              {" "}网络代理服务{" "}
            </span>
            畅享无界互联
          </h1>

          {/* Subheading */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            覆盖全球的高速节点网络，为您提供稳定、快速、安全的网络代理服务。
            助力您的工作、学习和娱乐，让您的网络体验更加流畅。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="text-base cursor-pointer" asChild>
              <a href={getAppUrl("/dashboard")}>
                立即开始
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="text-base cursor-pointer" asChild>
              <a href="#pricing">
                查看套餐
              </a>
            </Button>
          </div>
        </div>

        {/* Hero Image/Visual - Infinite Scroll */}
        <div className="mx-auto mt-20 mb-10 max-w-6xl">
          <div className="relative group">
            {/* Top background glow effect - positioned above the image */}
            <div className="absolute top-2 lg:-top-8 left-1/2 transform -translate-x-1/2 w-[90%] mx-auto h-24 lg:h-80 bg-primary/50 rounded-full blur-3xl"></div>

            <div className="relative rounded-xl border bg-card shadow-2xl overflow-hidden">
              {/* Horizontal scrolling container - 自适应图片比例 */}
              <div className="relative w-full overflow-hidden">
                {/* Infinite scroll wrapper */}
                <div className="h-100 flex animate-scroll-horizontal-seamless">
                  {/* First copy */}
                  <img
                    src={assetUrl("apps.webp")}
                    alt="应用展示"
                    className="w-auto max-w-none flex-shrink-0"
                  />
                  {/* Second copy for seamless loop */}
                  <img
                    src={assetUrl("apps.webp")}
                    alt="应用展示"
                    className="w-auto max-w-none flex-shrink-0"
                  />
                </div>
              </div>

              {/* Left fade effect */}
              <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-card to-transparent pointer-events-none"></div>

              {/* Right fade effect */}
              <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-card to-transparent pointer-events-none"></div>

              {/* Bottom fade effect - gradient overlay that fades the image to background */}
              <div className="absolute bottom-0 left-0 w-full h-20 md:h-24 lg:h-32 bg-gradient-to-b from-card/0 via-card/70 to-card rounded-b-xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
