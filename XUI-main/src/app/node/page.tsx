import { BaseLayout } from "@/components/layouts/base-layout"
import { ServerNodeList } from "./components/node-card"

export default function Page() {
    return (
    <BaseLayout 
      title="节点状态" 
      description="没有合适的节点？通过联系客服定制"
    >
      <div className="px-4 lg:px-6">
        <ServerNodeList />
      </div>
    </BaseLayout>
    )
}