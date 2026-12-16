import { defineStore } from 'pinia'
import api from '../api'
import { showToast } from '../utils'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('hhp_token') || '',
    user: null,
    loading: false
  }),

  getters: {
    isLogin: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'admin'
  },

  actions: {
    setToken(token) {
      this.token = token
      if (token) localStorage.setItem('hhp_token', token)
      else localStorage.removeItem('hhp_token')
    },

    async init() {
      if (!this.token) return
      try {
        const data = await api.get('/auth/me')
        this.user = data.user
      } catch {
        this.logout()
      }
    },

    async login(payload) {
      this.loading = true
      try {
        const data = await api.post('/auth/login', payload)
        this.setToken(data.token)
        this.user = data.user
        showToast(`欢迎回来，${data.user.username}`)
        return true
      } finally {
        this.loading = false
      }
    },

    async register(payload) {
      this.loading = true
      try {
        const data = await api.post('/auth/register', payload)
        this.setToken(data.token)
        this.user = data.user
        showToast('注册成功，开始逛逛吧')
        return true
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.setToken('')
      this.user = null
      showToast('已退出登录')
    },

    async updateUsername(username) {
      const data = await api.put('/auth/me', { username })
      this.user = data.user
      this.setToken(data.token)
      showToast('昵称改好啦')
    }
  }
})
