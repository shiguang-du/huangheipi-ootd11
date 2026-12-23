<template>
  <div class="container">
    <form class="card form-card" @submit.prevent="submit">
      <h1>欢迎回来</h1>
      <p class="sub">登录后可以收藏方案、投稿好物，管理员还能审核内容。</p>

      <div class="field">
        <label>用户名</label>
        <input v-model="username" class="input" autocomplete="username" required />
      </div>
      <div class="field">
        <label>密码</label>
        <input v-model="password" type="password" class="input" autocomplete="current-password" required />
      </div>

      <div class="form-actions">
        <button class="btn btn-primary" type="submit" :disabled="userStore.loading">登录</button>
      </div>

      <p style="text-align: center; margin: 16px 0 0;">
        还没有账号？<RouterLink to="/register" style="color: var(--accent-dark); font-weight: 700;">去注册</RouterLink>
      </p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { showToast, errMessage } from '../utils'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const username = ref('')
const password = ref('')

async function submit() {
  try {
    // login 返回 false 表示会话已被撤销（如账号被封禁），此时不跳转，留在登录页
    const ok = await userStore.login({ username: username.value, password: password.value })
    if (ok) router.push(route.query.redirect || '/')
  } catch (error) {
    showToast(errMessage(error))
  }
}
</script>
