import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { PlanItem } from "@/api/user"

interface PlanCardProps {
  plan: PlanItem
  isSelected: boolean
  price: string
  period: string
  features: string[]
  onSelect: (plan: PlanItem) => void
}

export function PlanCard({ plan, isSelected, price, period, features, onSelect }: PlanCardProps) {
  return (
    <div
      className={cn(
        "flex-shrink-0 w-[calc(100vw-8rem)] sm:w-[200px] lg:w-[220px] cursor-pointer transition-all",
        "rounded-lg border bg-card text-card-foreground shadow-sm",
        "hover:shadow-md relative",
        isSelected ? "border-primary ring-2 ring-primary" : "hover:border-primary/50"
      )}
      onClick={() => onSelect(plan)}
    >
      {plan.tags && plan.tags.length > 0 && (
        <div className="absolute top-2 right-2 flex gap-2 flex-wrap justify-end">
          {plan.tags.map((tag, i) => (
            <Badge key={i} variant="default" className="text-xs px-2 py-0">
              {tag}
            </Badge>
          ))}
        </div>
      )}
      <div className="p-3 lg:p-4 pb-0 lg:pb-1">
        <h3 className="text-sm lg:text-base font-semibold leading-none tracking-tight">{plan.name}</h3>
        <div className="mt-2 lg:mt-3 flex items-baseline">
          <span className="text-xl lg:text-2xl font-bold">{price}</span>
          <span className="text-xs text-muted-foreground ml-1">{period}</span>
        </div>
      </div>
      <div className="p-3 lg:p-4 lg:pt-1 pt-0 space-y-1 lg:space-y-1.5">
        {features.map((feature, i) => (
          <div key={i} className="flex items-center gap-1.5 text-xs">
            <Check className="size-3 text-primary shrink-0" />
            <span>{feature}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
