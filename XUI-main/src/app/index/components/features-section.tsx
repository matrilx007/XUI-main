"use client"

import {
  Globe,
  Zap,
  Shield,
  ArrowRight,
  Clock,
  Lock,
  Network,
  CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Image3D } from '@/components/image-3d'
import { CountryNodeCard } from '@/components/country-node-card'
import { SecurityFeatureCard } from '@/components/security-feature-card'

const mainFeatures = [
  {
    icon: Globe,
    title: '全球节点覆盖',
    description: '遍布全球的优质节点，让您随时随地享受高速连接。'
  },
  {
    icon: Zap,
    title: '极速连接',
    description: '专线优化，智能路由，提供毫秒级响应的极速体验。'
  },
  {
    icon: Shield,
    title: '安全加密',
    description: '企业级加密技术，保护您的隐私和数据安全。'
  },
  {
    icon: CheckCircle2,
    title: '稳定可靠',
    description: '99.9% 在线率保证，7x24小时监控，确保服务稳定。'
  }
]

const secondaryFeatures = [
  {
    icon: Network,
    title: '智能线路选择',
    description: '自动选择最优节点，确保最佳连接质量。'
  },
  {
    icon: Lock,
    title: '隐私保护',
    description: '无日志记录，完全保护您的在线隐私。'
  },
  {
    icon: Clock,
    title: '流量充足',
    description: '根据套餐提供充足流量，满足您的各种需求。'
  },
  {
    icon: Zap,
    title: '一键连接',
    description: '简单易用的客户端，支持多平台一键连接。'
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge variant="default" className="mb-4">核心优势</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            为什么选择我们的服务
          </h2>
          <p className="text-lg text-muted-foreground">
            我们提供全球覆盖的高速节点网络，让您无论身处何地都能享受流畅、安全的网络体验。
          </p>
        </div>

        {/* First Feature Section */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16 mb-24">
          {/* Left Image */}
          <CountryNodeCard direction="left" />
          {/* Right Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                全球节点 · 极速体验
              </h3>
              <p className="text-muted-foreground text-base text-pretty">
                我们在全球部署了数百个高质量节点，采用专线优化和智能路由技术，为您提供稳定、快速的网络连接服务。
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {mainFeatures.map((feature, index) => (
                <li key={index} className="group hover:bg-accent/5 flex items-start gap-3 p-2 rounded-lg transition-colors">
                  <div className="mt-0.5 flex shrink-0 items-center justify-center">
                    <feature.icon className="size-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-medium">{feature.title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pe-4 pt-2">
              <Button size="lg" className="cursor-pointer" asChild>
                <a href="#pricing" className='flex items-center'>
                  查看套餐
                  <ArrowRight className="ms-2 size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="cursor-pointer" asChild>
                <a href="/register">
                  立即注册
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Second Feature Section - Flipped Layout */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16">
          {/* Left Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                安全可靠 · 极致性能
              </h3>
              <p className="text-muted-foreground text-base text-pretty">
                采用企业级加密技术和智能路由算法，确保您的数据安全和连接稳定。支持多平台客户端，一键即可畅享全球网络。
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {secondaryFeatures.map((feature, index) => (
                <li key={index} className="group hover:bg-accent/5 flex items-start gap-3 p-2 rounded-lg transition-colors">
                  <div className="mt-0.5 flex shrink-0 items-center justify-center">
                    <feature.icon className="size-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-medium">{feature.title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pe-4 pt-2">
              <Button size="lg" className="cursor-pointer" asChild>
                <a href="/document" className='flex items-center'>
                  使用文档
                  <ArrowRight className="ms-2 size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="cursor-pointer" asChild>
                <a href="/node">
                  查看节点
                </a>
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <SecurityFeatureCard
            direction="right"
            className="order-1 lg:order-2"
          />
        </div>
      </div>
    </section>
  )
}
