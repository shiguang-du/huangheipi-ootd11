import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'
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
      const { data } = await supabase.auth.getUser()
      const uid = data?.user?.id
      if (!uid) { this.user = null; return }
      const { data: profile } = await supabase.from('users').select('id, username, role').eq('id', uid).maybeSingle()
      this.user = profile || null
      this.token = data?.session?.access_token || ''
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
        if (!this.user) throw new Error('登录成功但资料未就绪，请刷新重试')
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
      const { data } = await supabase.auth.getUser()
      const uid = data?.user?.id
      const uname = String(username || '').trim()
      if (!/^[\w\u4e00-\u9fa5]{2,16}$/.test(uname)) throw new Error('用户名需为 2-16 位中文、字母、数字或下划线')
      const { data: dup } = await supabase.from('users').select('id').eq('username', uname).neq('id', uid).maybeSingle()
      if (dup) throw new Error('这个用户名已经有人用了')
      const { data: profile, error } = await supabase.from('users').update({ username: uname }).eq('id', uid).select().maybeSingle()
      if (error) throw new Error('修改失败，请稍后再试')
      this.user = profile
      showToast('昵称改好啦')
    }
  }
})
