import { BaseLayout } from "@/components/layouts/base-layout"
import { ChartAreaInteractive } from "./components/chart-area-interactive"
import { SectionCards } from "./components/section-cards"
import { NoticeList } from "./components/notice-cards"
import { CurrentSubscriptionCard } from "./components/subscription-card"
import { SubscriptionSection } from "./components/subscription-section"

export default function Page() {
  return (
    <BaseLayout title="我的面板" description="欢迎回来">
      <div className="@container/main px-4 lg:px-6 space-y-6">

        {/* 第一行 */}
        <SectionCards />

        {/* 第二行：订阅卡片 + 公告，NoticeList 控制高度 + 滚动 */}
        <div className="relative grid gap-6 xl:grid-cols-3 h-[800px] xl:h-[450px]">
          {/* 左侧：订阅卡片，占 1 列（1/3） */}
          <div className="h-full">
            <CurrentSubscriptionCard className="h-full"/>
          </div>

          {/* 右侧：公告，占 2 列（2/3） + 滚动条 */}
          <div className="xl:col-span-2 h-full overflow-y-auto pr-2">
            <NoticeList className="h-full"/>
          </div>
        </div>

        {/* 第三行：我的订阅 */}
        <SubscriptionSection />

        {/* 第四行：流量图 */}
        <ChartAreaInteractive />

      </div>
    </BaseLayout>
  )
}
