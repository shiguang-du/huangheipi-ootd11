import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 15000
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hhp_token')
  if (token) {
    // 用自定义头传 JWT：公网网关会注入并覆盖 Authorization，避免令牌被替换
    config.headers['X-Auth-Token'] = token
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const data = error.response?.data
    const status = error.response?.status
    const message = data?.message || (error.code === 'ECONNABORTED' ? '网络有点慢，请再试一次' : '网络开小差了')

    // 登录态失效：清掉本地 token，通知界面跳转到登录页
    if (status === 401 && !window.location.pathname.startsWith('/login')) {
      localStorage.removeItem('hhp_token')
      window.dispatchEvent(new CustomEvent('auth-expired'))
    }

    return Promise.reject({ ...data, message, status })
  }
)

export default api
