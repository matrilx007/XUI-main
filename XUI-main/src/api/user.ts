import { request } from "./fetchInstance";

// 用户配置接口返回类型
export interface UserConfigResponse {
  status: string
  message: string
  data: {
    is_telegram: number
    telegram_discuss_link: string | null
    stripe_pk: string | null
    withdraw_methods: string[]
    withdraw_close: number
    currency: string
    currency_symbol: string
    commission_distribution_enable: number
    commission_distribution_l1: number | null
    commission_distribution_l2: number | null
    commission_distribution_l3: number | null
  }
  error: any
}

// 用户信息接口返回类型
export interface UserInfoResponse {
  status: string
  message: string
  data: {
    email: string
    transfer_enable: number
    last_login_at: number
    created_at: number
    banned: boolean
    remind_expire: boolean
    remind_traffic: boolean
    expired_at: number
    balance: number
    commission_balance: number
    plan_id: number
    discount: number | null
    commission_rate: number | null
    telegram_id: string | null
    uuid: string
    avatar_url: string
  }
  error: any
}

export interface UserSubscribeResponse {
  status: string;
  message: string;
  data: {
    plan_id: number;
    token: string;
    expired_at: number;
    u: number;
    d: number;
    transfer_enable: number;
    email: string;
    uuid: string;
    device_limit: number | null;
    speed_limit: number | null;
    next_reset_at: number;
    subscribe_url: string;
    reset_day: number;

    plan: {
      id: number;
      group_id: number;
      transfer_enable: number;
      name: string;
      prices: Record<string, string | number | null>;
      sell: number;
      speed_limit: number | null;
      device_limit: number | null;
      show: boolean;
      sort: number | null;
      renew: boolean;
      content: string;
      tags: any[];
      reset_traffic_method: any;
      capacity_limit: any;
      created_at: number;
      updated_at: number;
    };
  };
  error: any;
}

// ⭐ 获取用户统计数据接口类型
export interface UserStatResponse {
  status: string;
  message: string;
  data: number[]; // 例如: [1,0,0]
  error: any;
}

// 用户流量日志接口返回类型
export interface UserTrafficLogItem {
  u: number;          // 上传 bytes
  d: number;          // 下载 bytes
  created_at: number; // 时间戳
  user_id: number;
  server_rate: string;
}

export interface UserTrafficLogResponse {
  status?: string;
  message?: string;
  data: UserTrafficLogItem[];
  total?: number; // 如果后端未来支持分页总数，这里预留
  error?: any;
}

// 知识库条目
export interface UserKnowledgeItem {
  id: number
  category: string
  title: string
  body: string
  updated_at: number
}

// data 字段是一个「分类 -> 条目数组」的映射
export interface UserKnowledgeData {
  [category: string]: UserKnowledgeItem[]
}

// 整体返回结构（没有使用 ApiResponse 这样的通用接口）
export interface UserKnowledgeFetchResponse {
  status: string               // "success"
  message: string              // "操作成功"
  data: UserKnowledgeData      // 见上面 UserKnowledgeData
  error: any | null
}

export interface UserKnowledgeDetailResponse {
  status: string
  message: string
  data: UserKnowledgeItem
  error: any | null
}

// 公告通知条目
export interface UserNoticeItem {
  id: number
  sort: number | null
  title: string
  content: string      // markdown 内容
  show: boolean
  img_url: string | null
  tags: string[]
  created_at: number   // 时间戳
  updated_at: number   // 时间戳
}

// 公告列表返回结构
export interface UserNoticeFetchResponse {
  data: UserNoticeItem[]
  total: number
}

// 订单里的套餐信息
export interface UserOrderPlan {
  id: number
  group_id: number
  name: string
  tags: any[]
  content: string | null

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

// 单条订单
export interface UserOrderItem {
  id: number
  invite_user_id: number | null
  user_id: number
  plan_id: number
  coupon_id: number | null
  payment_id: number | null

  type: number
  period: string
  trade_no: string
  callback_no: string | null

  total_amount: number
  handling_amount: number | null
  discount_amount: number | null
  surplus_amount: number | null
  refund_amount: number | null
  balance_amount: number | null
  surplus_order_ids: any

  status: number
  commission_status: number
  commission_balance: number
  actual_commission_balance: number | null

  paid_at: number | null
  created_at: number
  updated_at: number

  plan: UserOrderPlan
}

// 订单接口返回类型
export interface UserOrderFetchResponse {
  status: string
  message: string
  data: UserOrderItem[]
  error: any
}

export interface UserOrderCancelResponse {
  status: string
  message: string
  data: boolean
  error: any
}

export interface UserOrderDetail {
  id: number
  invite_user_id: number | null
  user_id: number
  plan_id: number
  coupon_id: number | null
  payment_id: number | null
  type: number
  period: string
  trade_no: string
  callback_no: string | null
  total_amount: number
  handling_amount: number | null
  discount_amount: number | null
  surplus_amount: number | null
  refund_amount: number | null
  balance_amount: number
  surplus_order_ids: string | null
  status: number
  commission_status: number
  commission_balance: number
  actual_commission_balance: number | null
  paid_at: number | null
  created_at: number
  updated_at: number
  try_out_plan_id: number

  payment: any | null

  plan: {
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
    reset_traffic_method: any | null
    sort: number | null
    created_at: number
    updated_at: number
  }
}

export interface UserOrderDetailResponse {
  status: string
  message: string
  data: UserOrderDetail
  error: any
}

// 单条邀请收益明细
export interface UserInviteDetailItem {
  id: number
  order_amount: number        // 订单金额（分）
  trade_no: string            // 订单号
  get_amount: number          // 获得佣金（分）
  created_at: number          // 时间戳（秒）
}

// 邀请明细列表返回
export interface UserInviteDetailResponse {
  data: UserInviteDetailItem[]
  total: number
}

// 邀请码信息
export interface UserInviteCode {
  user_id: number
  code: string
  pv: number
  status: boolean
  created_at: number
  updated_at: number
}

/** 工单列表项 */
export interface UserTicketItem {
  id: number
  level: number
  reply_status: number
  status: number
  subject: string
  message: string | null
  created_at: number
  updated_at: number
  user_id: number
}

/** 工单列表响应 */
export interface UserTicketFetchResponse {
  status: string
  message: string
  data: UserTicketItem[]
  error: any
}

// 邀请统计（按接口顺序）
// [邀请人数, 已获得佣金, 待结算佣金, 邀请上限?, 累计流水?]
export type UserInviteStat = [
  number,
  number,
  number,
  number,
  number
]

// 邀请信息返回
export interface UserInviteFetchResponse {
  status: string
  message: string
  data: {
    codes: UserInviteCode[]
    stat: UserInviteStat
  }
  error: any
}

// 邀请保存接口返回类型
export interface UserInviteSaveResponse {
  status: string
  message: string
  data: boolean
  error: any
}

export interface UserWithdrawResponse {
  status: string
  message: string
  data: boolean
  error: any
}

export interface UserTransferResponse {
  status: string
  message: string
  data: boolean
  error: any
}

export interface PlanItem {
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

export interface PlanListResponse {
  status: string
  message: string
  data: PlanItem[]
  error: any
}

export interface PlanDetailResponse {
  status: string
  message: string
  data: PlanItem
  error: any
}

export interface CouponCheckResponse {
  status: string
  message: string
  data: {
    id: number
    code: string
    name: string
    type: number
    value: number
    show: boolean
    limit_use: number | null
    limit_use_with_user: number | null
    limit_plan_ids: any
    limit_period: any
    started_at: number
    ended_at: number
    created_at: number
    updated_at: number
  }
  error: any
}

export interface SaveOrderResponse {
  status: string
  message: string
  data: string
  error: any
}

export interface PaymentMethodResponse {
  status: string
  message: string
  data: any[]
  error: any
}

export interface CheckoutOrderResponse {
  status?: string
  message?: string
  type?: number
  data: boolean | string | null
  error?: any
}

export interface OrderStatusCheckResponse {
  data: number
}

// 服务器节点信息
export interface UserServerItem {
  id: number
  type: string
  version: string | null
  name: string
  rate: string
  tags: any[]
  is_online: number
  cache_key: string
  last_check_at: string | null
}

// 接口返回结构
export interface UserServerFetchResponse {
  status?: string
  message?: string
  data: UserServerItem[]
  error?: any
}

export interface UserTicketCloseResponse {
  status: string
  message: string
  data: boolean
  error: any
}

/** 创建工单响应 */
export interface UserTicketSaveResponse {
  status: string
  message: string
  data: boolean
  error: any
}

/** 工单消息 */
export interface UserTicketMessageItem {
  id: number
  ticket_id: number
  is_me: boolean
  message: string
  created_at: number
  updated_at: number
}

/** 工单详情 */
export interface UserTicketDetailData {
  id: number
  level: number
  reply_status: number
  status: number
  subject: string
  message: UserTicketMessageItem[]
  created_at: number
  updated_at: number
  user_id: number
}

/** 工单详情响应 */
export interface UserTicketDetailResponse {
  status: string
  message: string
  data: UserTicketDetailData
  error: any
}

/** 回复工单响应 */
export interface UserTicketReplyResponse {
  status: string
  message: string
  data: boolean
  error: any
}

export interface UserUpdateResponse {
  status: string
  message: string
  data: boolean
  error: any
}

export interface ChangePasswordResponse {
  status: string
  message: string
  data: boolean
  error: any
}

export interface ResetSecurityResponse {
  status: string
  message: string
  data: string
  error: any
}

/**
 * 获取用户配置
 */
export const fetchUserConfig = async (): Promise<UserConfigResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserConfigResponse>(`/v1/user/comm/config`, {
    method: "GET",
    params: { t: Date.now() },
    headers: {
      Authorization: auth
    }
  })
}

/**
 * 获取用户信息
 */
export const fetchUserInfo = async (): Promise<UserInfoResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserInfoResponse>(`/v1/user/info`, {
    method: "GET",
    params: { t: Date.now() },
    headers: {
      Authorization: auth
    }
  })
}

export const fetchUserSubscribe = async (): Promise<UserSubscribeResponse> => {
  return request<UserSubscribeResponse>(`/v1/user/getSubscribe`, {
    method: "GET",
    params: { t: Date.now() },
    headers: {
      Authorization: localStorage.getItem("auth_token") || "",
    },
  });
};

export const fetchUserStat = async (): Promise<UserStatResponse> => {
  return request<UserStatResponse>(`/v1/user/getStat`, {
    method: "GET",
    params: { t: Date.now() },
    headers: {
      Authorization: localStorage.getItem("auth_token") || "",
    },
  });
};

/**
 * 获取用户流量日志
 */
export const fetchUserTrafficLog = async (
  current: number = 1,
  pageSize: number = 10
): Promise<UserTrafficLogResponse> => {
  return request<UserTrafficLogResponse>(`/v1/user/stat/getTrafficLog`, {
    method: "GET",
    params: {
      current,
      pageSize,
      t: Date.now(),
    },
    headers: {
      Authorization: localStorage.getItem("auth_token") || "",
    },
  });
};

/**
 * 获取知识库内容
 * GET /api/v1/user/knowledge/fetch
 */
export const fetchUserKnowledge = async (
  keyword: string = "",
  language: string = "zh-CN"
): Promise<UserKnowledgeFetchResponse> => {
  return request<UserKnowledgeFetchResponse>(`/v1/user/knowledge/fetch`, {
    method: "GET",
    params: {
      keyword,
      language,
      t: Date.now(),
    },
    headers: {
      Authorization: localStorage.getItem("auth_token") || "",
    },
  });
};

export const fetchUserKnowledgeDetail = async (
  id: number,
  language: string = "zh-CN"
): Promise<UserKnowledgeDetailResponse> => {
  return request<UserKnowledgeDetailResponse>(`/v1/user/knowledge/fetch`, {
    method: "GET",
    params: {
      id,
      language,
      t: Date.now(),
    },
    headers: {
      Authorization: localStorage.getItem("auth_token") || "",
    },
  })
}

/**
 * 获取用户公告 / 通知列表
 * GET /api/v1/user/notice/fetch
 */
export const fetchUserNotices = async (): Promise<UserNoticeFetchResponse> => {
  return request<UserNoticeFetchResponse>(`/v1/user/notice/fetch`, {
    method: "GET",
    params: {
      t: Date.now(),
    },
    headers: {
      Authorization: localStorage.getItem("auth_token") || "",
    },
  })
}

/**
 * 获取订单列表
 */
export const fetchUserOrders = async (): Promise<UserOrderFetchResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserOrderFetchResponse>(`/v1/user/order/fetch`, {
    method: "GET",
    params: { t: Date.now() },
    headers: {
      Authorization: auth,
    },
  })
}

/**
 * 取消订单
 * @param tradeNo 订单号
 */
export const cancelUserOrder = async (
  tradeNo: string
): Promise<UserOrderCancelResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    trade_no: tradeNo,
  })

  const result = await request<UserOrderCancelResponse>(
    "/v1/user/order/cancel",
    {
      method: "POST",
      headers: {
        Authorization: auth,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
    }
  )

  return result
}

export const fetchUserOrderDetail = async (
  tradeNo: string
): Promise<UserOrderDetailResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserOrderDetailResponse>("/v1/user/order/detail", {
    method: "GET",
    params: {
      trade_no: tradeNo,
      t: Date.now(),
    },
    headers: {
      Authorization: auth,
    },
  })
}

/**
 * 获取邀请收益明细
 */
export const fetchUserInviteDetails = async (params: {
  current: number
  page_size: number
}): Promise<UserInviteDetailResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserInviteDetailResponse>(
    "/v1/user/invite/details",
    {
      method: "GET",
      params: {
        ...params,
        t: Date.now(),
      },
      headers: {
        Authorization: auth,
      },
    }
  )
}

/**
 * 获取邀请信息（邀请码 + 统计）
 */
export const fetchUserInviteInfo = async (): Promise<UserInviteFetchResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserInviteFetchResponse>(
    "/v1/user/invite/fetch",
    {
      method: "GET",
      params: {
        t: Date.now(),
      },
      headers: {
        Authorization: auth,
      },
    }
  )
}

export const fetchUserInviteSave = async (): Promise<UserInviteSaveResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserInviteSaveResponse>("/v1/user/invite/save", {
    method: "GET",
    params: {
      t: Date.now(),
    },
    headers: {
      Authorization: auth,
    },
  })
}

/**
 * 提交提现申请
 */
export const fetchUserWithdraw = async (
  withdraw_method: string,
  withdraw_account: string
): Promise<UserWithdrawResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    withdraw_method,
    withdraw_account,
  })

  return request<UserWithdrawResponse>("/v1/user/ticket/withdraw", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: auth,
    },
    body,
  })
}


/**
 * 余额转账（transfer）
 */
export const fetchUserTransfer = async (
  transfer_amount: string | number
): Promise<UserTransferResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    transfer_amount: String(transfer_amount),
  })

  return request<UserTransferResponse>("/v1/user/transfer", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: auth,
    },
    body,
  })
}

/**
 * 获取订阅计划列表
 */
export const fetchPlanList = async (): Promise<PlanListResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<PlanListResponse>("/v1/user/plan/fetch", {
    method: "GET",
    params: {
      t: Date.now(),
    },
    headers: {
      Authorization: auth,
    },
  })
}

/**
 * 获取订阅计划详情
 */
export const fetchPlanDetail = async (id: number): Promise<PlanDetailResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<PlanDetailResponse>("/v1/user/plan/fetch", {
    method: "GET",
    params: {
      id,
      t: Date.now(),
    },
    headers: {
      Authorization: auth,
    },
  })
}

/**
 * 创建订单
 */
export const saveOrder = async (
  plan_id: number,
  period: string,
  coupon_code?: string
): Promise<SaveOrderResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const params: Record<string, string> = {
    plan_id: String(plan_id),
    period,
  }

  if (coupon_code) {
    params.coupon_code = coupon_code
  }

  const body = new URLSearchParams(params)

  return request<SaveOrderResponse>("/v1/user/order/save", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: auth,
    },
    body,
  })
}

/**
 * 优惠码检查
 */
export const checkCoupon = async (
  code: string,
  plan_id: number
): Promise<CouponCheckResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    code,
    plan_id: String(plan_id),
  })

  return request<CouponCheckResponse>("/v1/user/coupon/check", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: auth,
    },
    body,
  })
}

/**
 * 获取支付方式列表
 */
export const getPaymentMethod = async (): Promise<PaymentMethodResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<PaymentMethodResponse>("/v1/user/order/getPaymentMethod", {
    method: "GET",
    params: {
      t: Date.now(),
    },
    headers: {
      Authorization: auth,
    },
  })
}

/**
 * 订单结账
 */
export const checkoutOrder = async (
  trade_no: string,
  method: string | number
): Promise<CheckoutOrderResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    trade_no,
    method: String(method),
  })

  return request<CheckoutOrderResponse>("/v1/user/order/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: auth,
    },
    body,
  })
}

/**
 * 检查订单状态
 */
export const checkOrderStatus = async (
  trade_no: string
): Promise<OrderStatusCheckResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<OrderStatusCheckResponse>("/v1/user/order/check", {
    method: "GET",
    params: {
      trade_no,
    },
    headers: {
      Authorization: auth,
    },
  })
}

/**
 * 获取用户服务器节点列表
 */
export const fetchUserServers = async (): Promise<UserServerFetchResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserServerFetchResponse>(`/v1/user/server/fetch`, {
    method: "GET",
    params: {
      t: Date.now(),
    },
    headers: {
      Authorization: auth,
    },
  })
}

/**
 * 获取用户工单列表
 * GET /v1/user/ticket/fetch?t=xxx
 */
export const fetchUserTickets = async (): Promise<UserTicketFetchResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserTicketFetchResponse>(`/v1/user/ticket/fetch`, {
    method: "GET",
    params: { t: Date.now() },
    headers: { Authorization: auth },
  })
}

/**
 * 关闭工单
 * POST /v1/user/ticket/close
 * payload: id=xxx
 */
export const closeUserTicket = async (id: number): Promise<UserTicketCloseResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    id: String(id),
  })

  return request<UserTicketCloseResponse>(`/v1/user/ticket/close`, {
    method: "POST",
    headers: {
      Authorization: auth,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })
}

/**
 * 创建工单
 * POST /v1/user/ticket/save
 * payload: subject=xxx&level=0&message=xxx
 */
export const saveUserTicket = async (params: {
  subject: string
  level: number
  message?: string
}): Promise<UserTicketSaveResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    subject: params.subject,
    level: String(params.level),
    message: params.message ?? "",
  })

  return request<UserTicketSaveResponse>(`/v1/user/ticket/save`, {
    method: "POST",
    headers: {
      Authorization: auth,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })
}

/**
 * 获取工单详情
 * GET /v1/user/ticket/fetch?id=xxx&t=xxx
 */
export const fetchUserTicketDetail = async (id: number): Promise<UserTicketDetailResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<UserTicketDetailResponse>(`/v1/user/ticket/fetch`, {
    method: "GET",
    params: { id, t: Date.now() },
    headers: { Authorization: auth },
  })
}

/**
 * 回复工单
 * POST /v1/user/ticket/reply
 * payload: id=xxx&message=xxx
 */
export const replyUserTicket = async (params: {
  id: number
  message: string
}): Promise<UserTicketReplyResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    id: String(params.id),
    message: params.message,
  })

  return request<UserTicketReplyResponse>(`/v1/user/ticket/reply`, {
    method: "POST",
    headers: {
      Authorization: auth,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })
}

/**
 * 更新到期邮件提醒开关
 * POST /v1/user/update
 * payload: remind_expire=0 或 1
 */
export const updateRemindExpire = async (remind_expire: 0 | 1): Promise<UserUpdateResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    remind_expire: String(remind_expire),
  })

  return request<UserUpdateResponse>(`/v1/user/update`, {
    method: "POST",
    headers: {
      Authorization: auth,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })
}

/**
 * 更新流量邮件提醒开关
 * POST /v1/user/update
 * payload: remind_traffic=0 或 1
 */
export const updateRemindTraffic = async (remind_traffic: 0 | 1): Promise<UserUpdateResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    remind_traffic: String(remind_traffic),
  })

  return request<UserUpdateResponse>(`/v1/user/update`, {
    method: "POST",
    headers: {
      Authorization: auth,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })
}

/**
 * 修改密码
 * POST /v1/user/changePassword
 * payload: old_password=xxx&new_password=xxx
 */
export const changePassword = async (
  old_password: string,
  new_password: string
): Promise<ChangePasswordResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    old_password,
    new_password,
  })

  return request<ChangePasswordResponse>(`/v1/user/changePassword`, {
    method: "POST",
    headers: {
      Authorization: auth,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })
}

/**
 * 重置订阅信息
 * GET /v1/user/resetSecurity
 */
export const resetSecurity = async (): Promise<ResetSecurityResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  return request<ResetSecurityResponse>(`/v1/user/resetSecurity`, {
    method: "GET",
    params: {
      t: Date.now(),
    },
    headers: {
      Authorization: auth,
    },
  })
}

export interface GiftCardCodeInfo {
  id: number
  code: string
  template_name: string
  started_at: number | null
  ended_at: number | null
  status: number
  plan_info?: {
    id: number
    name: string
    transfer_enable: number
    content: string
  }
}

export interface GiftCardRewardPreview {
  balance?: number
  commission_balance?: number
  transfer_enable?: number
  expired_at?: number
  plan_id?: number
}

export interface GiftCardCheckResponse {
  status: string
  message: string
  data: {
    code_info: GiftCardCodeInfo
    reward_preview: GiftCardRewardPreview
    can_redeem: boolean
    reason: string | null
  }
  error: any
}

export interface GiftCardRewardItem {
  type: string
  value: number | string
  label: string
}

export interface GiftCardRedeemResponse {
  status: string
  message: string
  data: {
    message: string
    rewards: GiftCardRewardItem[]
    invite_rewards: GiftCardRewardItem[]
    template_name: string
  }
  error: any
}

/**
 * 查询兑换码信息
 * POST /v1/user/gift-card/check
 */
export const checkGiftCard = async (code: string): Promise<GiftCardCheckResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    code,
  })

  return request<GiftCardCheckResponse>("/v1/user/gift-card/check", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: auth,
    },
    body,
  })
}

/**
 * 使用兑换码
 * POST /v1/user/gift-card/redeem
 */
export const redeemGiftCard = async (code: string): Promise<GiftCardRedeemResponse> => {
  const auth = localStorage.getItem("auth_token") || ""

  const body = new URLSearchParams({
    code,
  })

  return request<GiftCardRedeemResponse>("/v1/user/gift-card/redeem", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: auth,
    },
    body,
  })
}
