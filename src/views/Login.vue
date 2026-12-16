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

      <p class="hint">
        测试账号：<strong>student01 / 123456</strong>（普通用户）<br />
        管理账号：<strong>admin01 / 123456</strong>（管理员）
      </p>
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
    await userStore.login({ username: username.value, password: password.value })
    router.push(route.query.redirect || '/')
  } catch (error) {
    showToast(errMessage(error))
  }
}
</script>
