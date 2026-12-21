import { supabase } from '../lib/supabase'

// ============================================================
// 数据层：统一通过后端 API 网关（Supabase Edge Function）访问数据库。
// 前端不再直连任何数据表（无 supabase.from / supabase.rpc）。
// supabase-js 在本层仅用于读取当前登录用户的 access_token，
// 随请求交给网关做身份与权限校验。
// 对外仍暴露 axios 风格的 api.get/post/put/patch/delete，
// 返回形状与网关一致，页面组件无需改动。
// ============================================================

// 网关地址：优先用显式配置，否则由 Supabase URL 推导。
// 部署后为 https://<project>.supabase.co/functions/v1/api
function gatewayBase() {
  const explicit = import.meta.env.VITE_API_GATEWAY
  if (explicit) return String(explicit).replace(/\/$/, '')
  const url = import.meta.env.VITE_SUPABASE_URL || ''
  return url ? `${String(url).replace(/\/$/, '')}/functions/v1/api` : '/functions/v1/api'
}

async function accessToken() {
  try {
    const { data } = await supabase.auth.getSession()
    return data?.session?.access_token || ''
  } catch {
    return ''
  }
}

async function request(method, path, { params, body } = {}) {
  const clean = String(path || '').replace(/^\//, '')
  const url = new URL(`${gatewayBase()}/${clean}`)
  if (params && typeof params === 'object') {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v))
    })
  }
  const headers = { 'Content-Type': 'application/json' }
  const token = await accessToken()
  if (token) headers['Authorization'] = `Bearer ${token}`

  const options = { method, headers }
  if (body !== undefined && method !== 'GET' && method !== 'DELETE') {
    options.body = JSON.stringify(body)
  }

  let res, data
  try {
    res = await fetch(url.toString(), options)
    data = await res.json()
  } catch (e) {
    const err = new Error('网络连接失败，请稍后重试')
    err.status = 0
    throw err
  }
  if (!res.ok) {
    const err = new Error(data?.message || `请求失败（${res.status}）`)
    err.status = data?.status || res.status
    throw err
  }
  return data
}

const api = {
  get: (path, opts = {}) => request('GET', path, opts),
  post: (path, body, opts = {}) => request('POST', path, { ...opts, body }),
  put: (path, body, opts = {}) => request('PUT', path, { ...opts, body }),
  patch: (path, body, opts = {}) => request('PATCH', path, { ...opts, body }),
  delete: (path, opts = {}) => request('DELETE', path, opts)
}

export default api
