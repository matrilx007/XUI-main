"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Logo } from "@/components/logo"
import { forgetPassword, sendEmailVerify } from "@/api/auth"
import { useNavigate } from "react-router-dom"
import { appConfig } from "@/config/app-config"

export function ForgotPasswordForm({ className, ...props }: React.ComponentProps<"div">) {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [emailCode, setEmailCode] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")
  const [loading, setLoading] = useState(false)
  const [sendingCode, setSendingCode] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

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

    if (!emailCode) {
      setError("请输入邮箱验证码")
      setLoading(false)
      return
    }

    try {
      const res = await forgetPassword(email, emailCode, password)
      if (res.status === "success") {
        setSuccess(true)
        setTimeout(() => {
          navigate("/signin")
        }, 2000)
      } else {
        setError(res.message || "重置密码失败")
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
                <h1 className="text-2xl font-bold">重置密码</h1>
                <p className="text-muted-foreground text-balance">
                  输入邮箱和验证码重置密码
                </p>
              </div>

              {success ? (
                <div className="text-center py-8">
                  <p className="text-green-500 text-lg mb-2">密码重置成功！</p>
                  <p className="text-muted-foreground text-sm">
                    正在跳转到登录页面...
                  </p>
                </div>
              ) : (
                <>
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

                  <div className="grid gap-3">
                    <Label htmlFor="emailCode">邮箱验证码</Label>
                    <div className="flex gap-2">
                      <Input
                        id="emailCode"
                        type="text"
                        placeholder="请输入验证码"
                        value={emailCode}
                        onChange={(e) => setEmailCode(e.target.value)}
                        required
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

                  <div className="grid gap-3">
                    <Label htmlFor="password">新密码</Label>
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

                  {error && <p className="text-red-500 text-sm">{error}</p>}

                  <Button
                    type="submit"
                    className="w-full cursor-pointer"
                    disabled={loading}
                  >
                    {loading ? "重置中..." : "重置密码"}
                  </Button>

                  <div className="text-center text-sm">
                    记起密码了？{" "}
                    <a href="/signin" className="underline underline-offset-4">
                      返回登录
                    </a>
                  </div>
                </>
              )}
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
