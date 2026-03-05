"use client"

import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/logo'
import { Github, Heart, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { appConfig } from '@/config/app-config'

const footerLinks = {
  product: [
    { name: '套餐价格', href: '#pricing' },
    { name: '节点状态', href: '/node' },
    { name: '使用文档', href: '/document' },
  ],
  support: [
    { name: '工单系统', href: '/ticket' },
    { name: '常见问题', href: '#faq' },
    { name: '联系我们', href: '#contact' },
  ],
  legal: [
    { name: '服务条款', href: '#terms' },
    { name: '隐私政策', href: '#privacy' },
  ],
}

const socialLinks = [
  // { name: 'GitHub', href: '#', icon: Github },
  // { name: 'Email', href: '#', icon: Mail },
]

export function LandingFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="col-span-2 max-w-2xl">
            <div className="flex items-center space-x-2 mb-4 max-lg:justify-center">
              <a href="/" className="flex items-center space-x-2 cursor-pointer">
                <Logo size={32} />
                <span className="font-bold text-xl">{appConfig.app.name}</span>
              </a>
            </div>
            <p className="text-muted-foreground mb-6 max-lg:text-center">
              覆盖全球的高速节点网络，为您提供稳定、快速、安全的网络代理服务。
            </p>
            <div className="flex space-x-4 max-lg:justify-center">
              {socialLinks.map((social) => (
                <Button key={social.name} variant="ghost" size="icon" asChild>
                  <a
                    href={social.href}
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className='max-md:col-span-1 lg:col-span-1'>
            <h4 className="font-semibold mb-4">产品</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className='max-md:col-span-1 lg:col-span-1'>
            <h4 className="font-semibold mb-4">支持</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className='max-md:col-span-2 lg:col-span-1'>
            <h4 className="font-semibold mb-4">法律</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="px-2 py-4 lg:px-4">
          <div className="flex flex-col items-center justify-center space-y-2 text-center">
            {/* <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Made with</span>
              <Heart className="h-4 w-4 fill-red-500 text-red-500" />
              <span>by</span>
              <Link
                to="https://baike.baidu.com/item/%E8%94%A1%E5%BE%90%E5%9D%A4/8511458"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-primary transition-colors"
              >
                XuKun Cai
              </Link>
            </div> */}
            <p className="text-xs text-muted-foreground">
              ©2026 {appConfig.app.name} Inc. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
