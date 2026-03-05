import { BaseLayout } from "@/components/layouts/base-layout"
import { TicketDataTable } from "./components/ticket-data-table"
export default function Page() {
    return (
    <BaseLayout 
      title="工单历史" 
      description="有任何问题，请创建工单联系我们"
    >
      <div className="px-4 lg:px-6">
        <TicketDataTable />
      </div>
    </BaseLayout>
    )
}