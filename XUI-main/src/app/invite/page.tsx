import { BaseLayout } from "@/components/layouts/base-layout"
import { InvitePanel } from "./components/invite-panel"
export default function Page() {
    return (
    <BaseLayout 
      title="我的邀请" 
      description="邀请用户以获取佣金"
    >
      <div className="px-4 lg:px-6">
        <InvitePanel />
      </div>
    </BaseLayout>
    )
}