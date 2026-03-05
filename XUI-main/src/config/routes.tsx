import { lazy } from "react"
import { Navigate } from "react-router-dom"
import { ProtectedRoute } from "@/components/router/protected-route"

const Index = lazy(() => import("@/app/index/page"))
const Signin = lazy(() => import("@/app/signin/page"))
const Register = lazy(() => import("@/app/register/page"))
const ForgotPassword = lazy(() => import("@/app/forgot-password/page"))
const Dashboard = lazy(() => import("@/app/dashboard/page"))
const Document = lazy(() => import("@/app/document/page"))
const Order = lazy(() => import("@/app/order/page"))
const Invite = lazy(() => import("@/app/invite/page"))
const Shop = lazy(() => import("@/app/shop/page"))
const NodeStatus = lazy(() => import("@/app/node/page"))
const Profile = lazy(() => import("@/app/profile/page"))
const Ticket = lazy(() => import("@/app/ticket/page"))
const TicketChat = lazy(() => import("@/app/ticket-chat/page"))
const Traffic = lazy(() => import("@/app/traffic/page"))
const Download = lazy(() => import("@/app/download/page"))

export interface RouteConfig {
  path: string
  element: React.ReactNode
  children?: RouteConfig[]
}

export const routes: RouteConfig[] = [
  {
    path: "/",
    element: <Navigate to="index" replace />
  },
  {
    path: "/signin",
    element: <Signin />
  }, 
  {
    path: "/register",
    element: <Register />
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />
  },
  {
    path: "/index",
    element: <Index />
  },  
  // 受保护路由
  {
    path: "/dashboard",
    element: <ProtectedRoute><Dashboard /></ProtectedRoute>
  },
  {
    path: "/document",
    element: <ProtectedRoute><Document /></ProtectedRoute>
  },
  {
    path: "/order",
    element: <ProtectedRoute><Order /></ProtectedRoute>
  },
  {
    path: "/invite",
    element: <ProtectedRoute><Invite /></ProtectedRoute>
  },
  {
    path: "/shop",
    element: <ProtectedRoute><Shop /></ProtectedRoute>
  },
  {
    path: "/node",
    element: <ProtectedRoute><NodeStatus /></ProtectedRoute>
  },
  {
    path: "/profile",
    element: <ProtectedRoute><Profile /></ProtectedRoute>
  },
  {
    path: "/ticket",
    element: <ProtectedRoute><Ticket /></ProtectedRoute>
  },
  {
    path: "/ticket/:id",
    element: <ProtectedRoute><TicketChat /></ProtectedRoute>
  },
  {
    path: "/traffic",
    element: <ProtectedRoute><Traffic /></ProtectedRoute>
  },
  {
    path: "/download",
    element: <ProtectedRoute><Download /></ProtectedRoute>
  },
]
