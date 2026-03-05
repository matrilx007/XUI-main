import { BaseLayout } from "@/components/layouts/base-layout"
import { KnowledgeCards } from "./components/knowledge-cards"
export default function Page() {
    return (
    <BaseLayout 
      title="使用文档" 
      description="如何使用以及常见问题"
    >
      <div className="@container/main px-4 lg:px-6 space-y-6">
        <KnowledgeCards />
      </div>
    </BaseLayout>
    )
}