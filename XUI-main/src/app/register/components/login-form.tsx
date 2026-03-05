"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Logo } from "@/components/logo"
import { register, sendEmailVerify } from "@/api/auth"
import { fetchGuestConfig } from "@/api/guest"
import { useNavigate, useSearchParams } from "react-router-dom"
import { appConfig } from "@/config/app-config"

export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")
  const [inviteCode, setInviteCode] = useState("")
  const [emailCode, setEmailCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [sendingCode, setSendingCode] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [isEmailVerifyEnabled, setIsEmailVerifyEnabled] = useState(false)
  const [isInviteForce, setIsInviteForce] = useState(false)

  useEffect(() => {
    const code = searchParams.get("code")
    if (code) {
      setInviteCode(code)
    }
  }, [searchParams])


  useEffect(() => {
    fetchGuestConfig().then((res) => {
      if (res.status === "success") {
        setIsEmailVerifyEnabled(res.data.is_email_verify === 1)
        setIsInviteForce(res.data.is_invite_force === 1)
      }
    })
  }, [])

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleSendCode = async () => {
    if (!email) {
      setError("请输入邮箱地址")
      return
    }

    setSendingCode(true)
    setError(null)

    try {
      const res = await sendEmailVerify(email)
      if (res.status === "success") {
        setCountdown(60)
      } else {
        setError(res.message || "发送验证码失败")
      }
    } catch (err: any) {
      setError(err.message || "请求出错")
    } finally {
      setSendingCode(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (password !== passwordConfirm) {
      setError("两次输入的密码不一致")
      setLoading(false)
      return
    }

    if (isEmailVerifyEnabled && !emailCode) {
      setError("请输入邮箱验证码")
      setLoading(false)
      return
    }

    if (isInviteForce && !inviteCode) {
      setError("请输入邀请码")
      setLoading(false)
      return
    }

    try {
      const res = await register(
        email,
        password,
        inviteCode || undefined,
        emailCode || undefined
      )
      if (res.status === "success") {
        navigate("/dashboard")
      } else {
        setError(res.message || "注册失败")
      }
    } catch (err: any) {
      setError(err.message || "请求出错")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="flex justify-center mb-2">
                <a href="/" className="flex items-center gap-2 font-medium">
                  <div className="text-primary-foreground flex size-8 items-center justify-center rounded-md">
                    <Logo size={24} />
                  </div>
                  <span className="text-xl">{appConfig.app.name}</span>
                </a>
              </div>

              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">创建账户</h1>
                <p className="text-muted-foreground text-balance">
                  注册您的{appConfig.app.name}账户
                </p>
              </div>

              <div className="grid gap-3">
                <Label htmlFor="email">邮箱</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="test@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {isEmailVerifyEnabled && (
                <div className="grid gap-3">
                  <Label htmlFor="emailCode">邮箱验证码</Label>
                  <div className="flex gap-2">
                    <Input
                      id="emailCode"
                      type="text"
                      placeholder="请输入验证码"
                      value={emailCode}
                      onChange={(e) => setEmailCode(e.target.value)}
                      required={isEmailVerifyEnabled}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleSendCode}
                      disabled={sendingCode || countdown > 0}
                      className="whitespace-nowrap cursor-pointer"
                    >
                      {countdown > 0 ? `${countdown}s` : sendingCode ? "发送中..." : "获取验证码"}
                    </Button>
                  </div>
                </div>
              )}

              <div className="grid gap-3">
                <Label htmlFor="password">密码</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="passwordConfirm">确认密码</Label>
                <Input
                  id="passwordConfirm"
                  type="password"
                  value={passwordConfirm}
                  onChange={(e) => setPasswordConfirm(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="inviteCode">
                  邀请码{isInviteForce && <span className="text-red-500">*</span>}
                </Label>
                <Input
                  id="inviteCode"
                  type="text"
                  placeholder="请输入邀请码（选填）"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  required={isInviteForce}
                  disabled={!!searchParams.get("code")}
                />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <Button
                type="submit"
                className="w-full cursor-pointer"
                disabled={loading}
              >
                {loading ? "注册中..." : "注册"}
              </Button>

              <div className="text-center text-sm">
                已有账户？{" "}
                <a href="/signin" className="underline underline-offset-4">
                  登录
                </a>
              </div>
            </div>
          </form>

          <div className="bg-muted relative hidden md:block">
            <img
              src="/kun.png"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.95] dark:invert"
            />
          </div>
        </CardContent>
      </Card>

      <div className="text-muted-foreground text-center text-xs text-balance">
        点击继续，即表示您同意我们的 <a href="#">服务条款</a> 和 <a href="#">隐私政策</a> 。
      </div>
    </div>
  )
}
