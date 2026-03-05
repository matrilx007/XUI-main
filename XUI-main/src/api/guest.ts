import { request } from "./fetchInstance";

export interface GuestConfigResponse {
  status: string
  message: string
  data: {
    tos_url: string
    is_email_verify: number
    is_invite_force: number
    email_whitelist_suffix: number | string[]
    is_captcha: number
    captcha_type: string
    recaptcha_site_key: string
    recaptcha_v3_site_key: string
    recaptcha_v3_score_threshold: number
    turnstile_site_key: string
    app_description: string
    app_url: string
    logo: string
    is_recaptcha: number
  }
  error: any
}

export interface GuestPlanItem {
  id: number
  group_id: number
  name: string
  tags: any[]
  content: string
  month_price: number | null
  quarter_price: number | null
  half_year_price: number | null
  year_price: number | null
  two_year_price: number | null
  three_year_price: number | null
  onetime_price: number | null
  reset_price: number | null
  capacity_limit: number | null
  transfer_enable: number
  speed_limit: number | null
  device_limit: number | null
  show: boolean
  sell: boolean
  renew: boolean
  reset_traffic_method: any
  sort: number | null
  created_at: number
  updated_at: number
}

export interface GuestPlanFetchResponse {
  status: string
  message: string
  data: GuestPlanItem[]
  error: any
}

/**
 * 获取访客配置
 * GET /v1/guest/comm/config
 */
export const fetchGuestConfig = async (): Promise<GuestConfigResponse> => {
  return request<GuestConfigResponse>("/v1/guest/comm/config", {
    method: "GET",
    params: {
      t: Date.now(),
    },
  })
}

/**
 * 获取访客可见的套餐列表
 * GET /v1/guest/plan/fetch
 */
export const fetchGuestPlans = async (): Promise<GuestPlanFetchResponse> => {
  return request<GuestPlanFetchResponse>("/v1/guest/plan/fetch", {
    method: "GET",
    params: {
      t: Date.now(),
    },
  })
}
