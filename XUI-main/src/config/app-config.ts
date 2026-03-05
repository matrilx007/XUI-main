/**
 * KUN UI 应用配置文件
 * 统一管理应用标题、API地址等配置
 */

export const appConfig = {
  // 应用信息
  app: {
    name: "V2FLUX",
    title: "V2FLUX",
    description: "专业的代理服务平台"
  },

  // Logo 配置
  logo: {
    light: "/v2-light.png", // 亮色模式下的logo
    dark: "/v2-dark.png",   // 暗色模式下的logo
    favicon: "/v2.ico"       // 网站图标
  },

  // API 配置
  api: {
    baseURL: "https://v2flux.com/api",
    sharedAccountsURL: "https://app.darkout.top/api/shared-accounts"
  }
} as const

export default appConfig