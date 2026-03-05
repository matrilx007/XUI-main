"use client"

import * as React from "react"
import {
  LayoutDashboard,
  FileText,
  Scroll,
  CreditCard,
  Users,
  ShoppingCart,
  Layers,
  User,
  Ticket,
  BarChart2,
  Download,
} from "lucide-react"
import { Link } from "react-router-dom"
import { Logo } from "@/components/logo"
import { SidebarNotification } from "@/components/sidebar-notification"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { appConfig } from "@/config/app-config"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useUserInfo } from "@/hooks/use-user-info"

const data = {
  navGroups : [
    {
      label: "仪表盘",
      items: [
        {
          title: "我的面板",
          url: "/dashboard",
          icon: LayoutDashboard,
        },
        {
          title: "使用文档",
          url: "/document",
          icon: FileText, // 更像文档
        },
      ],
    },
    {
      label: "财务",
      items: [
        {
          title: "我的订单",
          url: "/order",
          icon: Scroll, // 类似账单/订单
        },
        {
          title: "我的邀请",
          url: "/invite",
          icon: Users, // 邀请 → 用户/好友
        },
      ],
    },
    {
      label: "订阅",
      items: [
        {
          title: "购买套餐",
          url: "/shop",
          icon: ShoppingCart, // 购买 → 购物车
        },
        {
          title: "节点状态",
          url: "/node",
          icon: Layers, // 节点 → 层级/结构
        },
        {
          title: "客户端下载",
          url: "/download",
          icon: Download, // 下载
        },
      ],
    },
    {
      label: "用户",
      items: [
        {
          title: "个人中心",
          url: "/profile",
          icon: User, // 用户中心→个人icon
        },
        {
          title: "服务工单",
          url: "/ticket",
          icon: Ticket, // 工单
        },
        {
          title: "流量记录",
          url: "/traffic",
          icon: BarChart2, // 流量→监控图表
        },
      ],
    },
    // {
    //   label: "Dashboards",
    //   items: [
    //     {
    //       title: "Dashboard 1",
    //       url: "/dashboard",
    //       icon: LayoutDashboard,
    //     },
    //     {
    //       title: "Dashboard 2",
    //       url: "/dashboard-2",
    //       icon: LayoutPanelLeft,
    //     },
    //   ],
    // },
    // {
    //   label: "Apps",
    //   items: [
    //     {
    //       title: "Mail",
    //       url: "/mail",
    //       icon: Mail,
    //     },
    //     {
    //       title: "Tasks",
    //       url: "/tasks",
    //       icon: CheckSquare,
    //     },
    //     {
    //       title: "Chat",
    //       url: "/chat",
    //       icon: MessageCircle,
    //     },
    //     {
    //       title: "Calendar",
    //       url: "/calendar",
    //       icon: Calendar,
    //     },
    //     {
    //       title: "Users",
    //       url: "/users",
    //       icon: Users,
    //     },
    //   ],
    // },
    // {
    //   label: "Pages",
    //   items: [
    //     {
    //       title: "Landing",
    //       url: "/landing",
    //       target: "_blank",
    //       icon: LayoutTemplate,
    //     },
    //     {
    //       title: "Auth Pages",
    //       url: "#",
    //       icon: Shield,
    //       items: [
    //         {
    //           title: "Sign In 1",
    //           url: "/auth/sign-in",
    //         },
    //         {
    //           title: "Sign In 2",
    //           url: "/auth/sign-in-2",
    //         },
    //         {
    //           title: "Sign In 3",
    //           url: "/auth/sign-in-3",
    //         },
    //         {
    //           title: "Sign Up 1",
    //           url: "/auth/sign-up",
    //         },
    //         {
    //           title: "Sign Up 2",
    //           url: "/auth/sign-up-2",
    //         },
    //         {
    //           title: "Sign Up 3",
    //           url: "/auth/sign-up-3",
    //         },
    //         {
    //           title: "Forgot Password 1",
    //           url: "/auth/forgot-password",
    //         },
    //         {
    //           title: "Forgot Password 2",
    //           url: "/auth/forgot-password-2",
    //         },
    //         {
    //           title: "Forgot Password 3",
    //           url: "/auth/forgot-password-3",
    //         }
    //       ],
    //     },
    //     {
    //       title: "Errors",
    //       url: "#",
    //       icon: AlertTriangle,
    //       items: [
    //         {
    //           title: "Unauthorized",
    //           url: "/errors/unauthorized",
    //         },
    //         {
    //           title: "Forbidden",
    //           url: "/errors/forbidden",
    //         },
    //         {
    //           title: "Not Found",
    //           url: "/errors/not-found",
    //         },
    //         {
    //           title: "Internal Server Error",
    //           url: "/errors/internal-server-error",
    //         },
    //         {
    //           title: "Under Maintenance",
    //           url: "/errors/under-maintenance",
    //         },
    //       ],
    //     },
    //     {
    //       title: "Settings",
    //       url: "#",
    //       icon: Settings,
    //       items: [
    //         {
    //           title: "User Settings",
    //           url: "/settings/user",
    //         },
    //         {
    //           title: "Account Settings",
    //           url: "/settings/account",
    //         },
    //         {
    //           title: "Plans & Billing",
    //           url: "/settings/billing",
    //         },
    //         {
    //           title: "Appearance",
    //           url: "/settings/appearance",
    //         },
    //         {
    //           title: "Notifications",
    //           url: "/settings/notifications",
    //         },
    //         {
    //           title: "Connections",
    //           url: "/settings/connections",
    //         },
    //       ],
    //     },
    //     {
    //       title: "FAQs",
    //       url: "/faqs",
    //       icon: HelpCircle,
    //     },
    //     {
    //       title: "Pricing",
    //       url: "/pricing",
    //       icon: CreditCard,
    //     },
    //   ],
    // },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { userInfo, loading, error } = useUserInfo()

  // 默认用户信息，用于加载时或出错时显示
  const defaultUser = {
    name: "用户",
    email: "user@example.com",
    avatar: "",
  }

  const displayUser = userInfo || defaultUser

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/index">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg text-primary-foreground">
                  <Logo size={24} className="text-current" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{appConfig.app.name}</span>
                  <span className="truncate text-xs">让世界互联</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {data.navGroups.map((group) => (
          <NavMain key={group.label} label={group.label} items={group.items} />
        ))}
      </SidebarContent>
      <SidebarFooter>
        {/* <SidebarNotification /> */}
        <NavUser user={displayUser} />
      </SidebarFooter>
    </Sidebar>
  )
}
