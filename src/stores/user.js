import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'
import api from '../api'
import { showToast } from '../utils'

// 用「用户名」登录：映射成合成邮箱走 Supabase Auth，用户无感
const DOMAIN = 'local.hh'
const emailOf = (username) => `${String(username).trim().toLowerCase()}@${DOMAIN}`

let authBound = false

export const useUserStore = defineStore('user', {
  state: () => ({
    token: '',
    user: null,
    loading: false
  }),

  getters: {
    isLogin: (state) => !!state.user,
    isAdmin: (state) => state.user?.role === 'admin'
  },

  actions: {
    async loadProfile() {
      const { data } = await supabase.auth.getSession()
      const token = data?.session?.access_token || ''
      if (!token) { this.user = null; this.token = ''; return }
      this.token = token
      // 用户资料改由后端网关返回，前端不再直连 users 表
      try {
        this.user = await api.get('/me/profile') || null
      } catch (error) {
        this.user = null
        // 封号时后端返回 403「账号已被封禁…」，把提示浮出来（普通网络错误不弹，避免噪音）
        if (error?.message && /封禁/.test(error.message)) showToast(error.message)
      }
    },

    async init() {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) await this.loadProfile()
      else this.user = null
      this.bindAuth()
    },

    bindAuth() {
      if (authBound) return
      authBound = true
      supabase.auth.onAuthStateChange(async (_event, session) => {
        if (!session) { this.user = null; this.token = '' }
        else await this.loadProfile()
      })
    },

    normAuthError(error, fallback) {
      const msg = (error?.message || '').toLowerCase()
      if (msg.includes('invalid login credentials')) return fallback
      if (msg.includes('not confirmed') || msg.includes('email not confirmed') || msg.includes('confirm your email')) return '账号已创建，但需关闭邮箱验证。请到 Supabase 后台关掉「邮箱验证」后重新注册一次即可登录'
      if (msg.includes('duplicate key') || msg.includes('unique') || msg.includes('already registered') || msg.includes('already been registered')) return '这个用户名已经有人用了，换一个试试'
      if (msg.includes('password')) return '密码需为 6-72 位'
      return error?.message || fallback
    },

    async login(payload) {
      this.loading = true
      try {
        const { error } = await supabase.auth.signInWithPassword({ email: emailOf(payload.username), password: payload.password })
        if (error) throw new Error(this.normAuthError(error, '用户名或密码不对'))
        await this.loadProfile()
        // 资料取不到（典型：账号被管理员封禁，网关 403）→ 撤销会话、停在登录页。
        // 封禁提示由 loadProfile 单独弹出，这里不再抛误导文案，直接返回 false 阻止跳转。
        if (!this.user) {
          await supabase.auth.signOut()
          this.token = ''
          this.user = null
          return false
        }
        showToast(`欢迎回来，${this.user.username}`)
        return true
      } finally {
        this.loading = false
      }
    },

    async register(payload) {
      this.loading = true
      try {
        const { data, error } = await supabase.auth.signUp({
          email: emailOf(payload.username),
          password: payload.password,
          options: { data: { username: payload.username } }
        })
        if (error) throw new Error(this.normAuthError(error, '注册失败，换个用户名试试'))
        if (data?.session) await this.loadProfile()
        if (!this.user) throw new Error('账号已创建，但需要关闭「邮箱验证」才能登录。请到 Supabase 后台关闭邮箱验证后重新注册一次')
        showToast('注册成功，开始逛逛吧')
        return true
      } finally {
        this.loading = false
      }
    },

    logout() {
      supabase.auth.signOut()
      this.user = null
      this.token = ''
      showToast('已退出登录')
    },

    async updateUsername(username) {
      // 校验与重名检查都在后端网关完成，前端不再直连 users 表
      const profile = await api.put('/me/profile', { username })
      this.user = profile
      showToast('昵称改好啦')
    },

    // 通用资料更新（改头像等）；成功后同步本地 user，右上角头像随之刷新
    async updateProfile(patch) {
      const profile = await api.put('/me/profile', patch)
      this.user = profile
      return profile
    }
  }
})
