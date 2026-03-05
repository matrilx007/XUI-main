import { request } from "./fetchInstance";

// 登录接口返回类型
export interface LoginResponse {
  status: string;
  message: string;
  data: {
    token: string;
    auth_data: string;  // Bearer token
    is_admin: boolean;
  };
  error: any;
}

// 配置接口数据类型
export interface ConfigResponse {
  status: string;
  message: string;
  data: Record<string, any>;
  error: any;
}

export interface RegisterResponse {
  status: string
  message: string
  data: {
    token: string
    auth_data: string
    is_admin: boolean | null
  }
  error: any
}

export interface SendEmailVerifyResponse {
  status: string
  message: string
  data: boolean
  error: any
}

export interface ForgetPasswordResponse {
  status: string
  message: string
  data: boolean
  error: any
}


/**
 * 登录
 * 使用 application/x-www-form-urlencoded
 */
export const login = async (email: string, password: string): Promise<LoginResponse> => {
  const body = new URLSearchParams({
    email,
    password
  });

  const result = await request<LoginResponse>(`/v1/passport/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body
  });

  // 自动保存 token
  if (result?.data?.auth_data) {
    localStorage.setItem("auth_token", result.data.auth_data);
  }

  return result;
};

/**
 * 退出 / 获取配置
 */
export const fetchUserConfig = async (): Promise<ConfigResponse> => {

  const auth = localStorage.getItem("auth_token") || "";

  return request<ConfigResponse>(`/v1/user/comm/config`, {
    method: "GET",
    params: { t: Date.now() },
    headers: {
      Authorization: auth // 自动附带 Bearer 
    }
  });
};

/**
 * 用户注册
 * POST /v1/passport/auth/register
 */
export const register = async (
  email: string,
  password: string,
  invite_code?: string,
  email_code?: string
): Promise<RegisterResponse> => {
  const body = new URLSearchParams({
    email,
    password,
    invite_code: invite_code || "",
    email_code: email_code || "",
  })

  const result = await request<RegisterResponse>("/v1/passport/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })

  // 自动保存 token
  if (result?.data?.auth_data) {
    localStorage.setItem("auth_token", result.data.auth_data)
  }

  return result
}

/**
 * 发送邮箱验证码
 * POST /v1/passport/comm/sendEmailVerify
 */
export const sendEmailVerify = async (
  email: string,
  recaptcha_data?: string
): Promise<SendEmailVerifyResponse> => {
  const bodyParams: Record<string, string> = {
    email,
  }

  if (recaptcha_data) {
    bodyParams.recaptcha_data = recaptcha_data
  }

  const body = new URLSearchParams(bodyParams)

  return request<SendEmailVerifyResponse>("/v1/passport/comm/sendEmailVerify", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })
}

/**
 * 忘记密码
 * POST /v1/passport/auth/forget
 */
export const forgetPassword = async (
  email: string,
  email_code: string,
  password: string
): Promise<ForgetPasswordResponse> => {
  const body = new URLSearchParams({
    email,
    email_code,
    password,
  })

  return request<ForgetPasswordResponse>("/v1/passport/auth/forget", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })
}