import { BaseLayout } from "@/components/layouts/base-layout"
import { ChartAreaInteractive } from "./components/chart-area-interactive"
import { TrafficUsage } from "./components/traffic-usage"

export default function Page() {
    return (
    <BaseLayout 
      title="流量记录" 
      description="订阅流量统计"
    >
      <div className="px-4 lg:px-6 space-y-6">
        <TrafficUsage />
        <ChartAreaInteractive />
      </div>
    </BaseLayout>
    )
}