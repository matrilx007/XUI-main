import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Check, X, BookCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import { checkCoupon } from "@/api/user"
import { toast } from "sonner"

interface PeriodOption {
  key: string
  label: string
  value: number | null
}

interface PaymentMethod {
  id?: string
  name?: string
  label?: string
}

interface OrderSummaryProps {
  planId: number
  availablePeriods: PeriodOption[]
  selectedPeriod: string | null
  onPeriodChange: (period: string) => void
  paymentMethods: PaymentMethod[]
  selectedPayment: string
  onPaymentChange: (payment: string) => void
  planName: string
  periodLabel: string
  paymentName: string
  totalPrice: number
  submitting: boolean
  disabled: boolean
  onSubmit: (couponCode?: string) => void
}

export function OrderSummary({
  planId,
  availablePeriods,
  selectedPeriod,
  onPeriodChange,
  paymentMethods,
  selectedPayment,
  onPaymentChange,
  planName,
  periodLabel,
  paymentName,
  totalPrice,
  submitting,
  disabled,
  onSubmit,
}: OrderSummaryProps) {
  const [couponCode, setCouponCode] = useState("")
  const [couponChecking, setCouponChecking] = useState(false)
  const [couponValid, setCouponValid] = useState<boolean | null>(null)
  const [couponDiscount, setCouponDiscount] = useState(0)
  const [validCouponCode, setValidCouponCode] = useState("")

  const handleCheckCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error("请输入优惠码")
      return
    }

    setCouponChecking(true)
    try {
      const res = await checkCoupon(couponCode.trim(), planId)
      if (res.status === "success") {
        setCouponValid(true)
        setCouponDiscount(res.data.value)
        setValidCouponCode(couponCode.trim())
        toast.success("优惠码验证成功")
      } else {
        setCouponValid(false)
        setCouponDiscount(0)
        setValidCouponCode("")
        toast.error(res.message || "优惠码无效")
      }
    } catch (err: any) {
      setCouponValid(false)
      setCouponDiscount(0)
      setValidCouponCode("")
      toast.error(err.message || "优惠码验证失败")
    } finally {
      setCouponChecking(false)
    }
  }

  const handleRemoveCoupon = () => {
    setCouponCode("")
    setCouponValid(null)
    setCouponDiscount(0)
    setValidCouponCode("")
  }

  const getFinalPrice = () => {
    if (!couponValid || couponDiscount === 0) return totalPrice
    return Math.max(0, totalPrice - couponDiscount)
  }

  const handleSubmit = () => {
    onSubmit(validCouponCode || undefined)
  }

  return (
    <div className="xl:sticky xl:top-4 rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="px-4 pt-4 lg:px-6 lg:pt-6">
        <h3 className="text-lg lg:text-xl font-semibold leading-none tracking-tight flex items-center gap-2">
          <BookCheck className="h-5 w-5 text-muted-foreground" />
          确认订单
        </h3>
      </div>
      <div className="px-4 pt-2 pb-4 lg:px-6 lg:pt-4 lg:pb-6 space-y-4">
        {availablePeriods.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-3">选择周期</h4>
            <RadioGroup value={selectedPeriod || ""} onValueChange={onPeriodChange}>
              <div className="space-y-2">
                {availablePeriods.map((period) => (
                  <Label
                    key={period.key}
                    htmlFor={`summary-${period.key}`}
                    className={cn(
                      "flex items-center justify-between rounded-md border p-2.5 cursor-pointer transition-all",
                      selectedPeriod === period.key ? "border-primary bg-primary/5" : "hover:border-primary/50"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value={period.key} id={`summary-${period.key}`} />
                      <span className="ml-1 text-sm font-medium">{period.label}</span>
                    </div>
                    <span className="text-sm font-bold">
                      ¥{((period.value || 0) / 100).toFixed(2)}
                    </span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </div>
        )}

        {paymentMethods.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-3">支付方式</h4>
            <RadioGroup value={selectedPayment} onValueChange={onPaymentChange}>
              <div className="space-y-2">
                {paymentMethods.map((method, index) => (
                  <Label
                    key={method.id || index}
                    htmlFor={`summary-payment-${method.id || index}`}
                    className={cn(
                      "flex items-center rounded-md border p-2.5 cursor-pointer transition-all",
                      selectedPayment === (method.id || method.name) ? "border-primary bg-primary/5" : "hover:border-primary/50"
                    )}
                  >
                    <RadioGroupItem value={method.id || method.name || ""} id={`summary-payment-${method.id || index}`} />
                    <span className="ml-1 text-sm font-medium">{method.name || method.label}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </div>
        )}

        <div>
          <h4 className="text-sm font-medium mb-3">优惠码</h4>
          <div className="flex gap-3">
            <Input
              placeholder="请输入优惠码"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              disabled={couponValid === true}
              className={cn(
                "flex-1",
                couponValid === true && "border-green-500",
                couponValid === false && "border-red-500"
              )}
            />
            {couponValid === true ? (
              <Button
                type="button"
                variant="default"
                size="default"
                onClick={handleRemoveCoupon}
                className="shrink-0 cursor-pointer"
              >
                <X className="size-4" />
              </Button>
            ) : (
              <Button
                type="button"
                variant="default"
                size="default"
                onClick={handleCheckCoupon}
                disabled={couponChecking || !couponCode.trim()}
                className={cn(
                  "shrink-0 cursor-pointer",
                  (!couponChecking && couponCode.trim()) ? "" : "disabled:pointer-events-auto cursor-not-allowed"
                )}
              >
                {couponChecking ? "验证中..." : "验证"}
              </Button>
            )}
          </div>
          {couponValid === true && (
            <div className="mt-2 flex items-center gap-1 text-sm text-green-600">
              <Check className="size-4" />
              <span>优惠码已应用，优惠 ¥{(couponDiscount / 100).toFixed(2)}</span>
            </div>
          )}
          {couponValid === false && (
            <div className="mt-2 flex items-center gap-1 text-sm text-red-600">
              <X className="size-4" />
              <span>优惠码无效</span>
            </div>
          )}
        </div>

        <Separator />

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">套餐名称</span>
            <span className="font-medium truncate ml-2">{planName}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">套餐周期</span>
            <span className="font-medium">{periodLabel}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">支付方式</span>
            <span className="font-medium truncate ml-2">{paymentName}</span>
          </div>

          {couponValid && couponDiscount > 0 && (
            <>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">套餐价格</span>
                <span className="font-medium">¥{(totalPrice / 100).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-green-600">
                <span>优惠金额</span>
                <span>- ¥{(couponDiscount / 100).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-muted-foreground">实付金额</span>
                <span className="text-xl lg:text-2xl font-bold text-primary">
                  ¥{(getFinalPrice() / 100).toFixed(2)}
                </span>
              </div>
            </>
          )}

          {(!couponValid || couponDiscount === 0) && (
            <div className="flex justify-between items-baseline">
              <span className="text-muted-foreground">套餐价格</span>
              <span className="text-xl lg:text-2xl font-bold">
                ¥{(totalPrice / 100).toFixed(2)}
              </span>
            </div>
          )}
        </div>

        <Button
          className="w-full cursor-pointer"
          size="lg"
          onClick={handleSubmit}
          disabled={disabled}
        >
          <ShoppingCart className="size-4 mr-2" />
          {submitting ? "提交中..." : "立即购买"}
        </Button>
      </div>
    </div>
  )
}
