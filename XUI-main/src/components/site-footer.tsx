import { Heart } from "lucide-react"
import { Link } from "react-router-dom"
import { appConfig } from "@/config/app-config"

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="px-2 py-4 lg:px-4">
        <div className="flex flex-col items-center justify-center space-y-2 text-center">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
            <span>by</span>
            <Link
              to="https://baike.baidu.com/item/%E8%94%A1%E5%BE%90%E5%9D%A4/8511458"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary transition-colors"
            >
              XuKun Cai
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            ©2026 {appConfig.app.name} Inc. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
