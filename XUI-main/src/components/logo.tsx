import * as React from "react"
import { assetUrl } from "@/lib/utils"
import { useTheme } from "@/hooks/use-theme"
import { appConfig } from "@/config/app-config"

interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  size?: number
}

export function Logo({ size = 24, className, ...props }: LogoProps) {
  const { theme } = useTheme()

  let logoSrc: string

  if (theme === "dark") {
    logoSrc = assetUrl(appConfig.logo.dark)
  } else if (theme === "light") {
    logoSrc = assetUrl(appConfig.logo.light)
  } else {
    const isDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches

    logoSrc = isDark
      ? assetUrl(appConfig.logo.dark)
      : assetUrl(appConfig.logo.light)
  }

  return (
    <img
      src={logoSrc}
      alt={`${appConfig.app.name} Logo`}
      width={size + 20}
      height={size}
      className={className}
      {...props}
    />
  )
}

