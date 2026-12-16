<template>
  <div class="container">
    <form class="card form-card" @submit.prevent="submit">
      <h1>加入一起挑</h1>
      <p class="sub">注册只要用户名和密码，用来保存收藏和投稿。</p>

      <div class="field">
        <label>用户名</label>
        <input v-model="username" class="input" autocomplete="username" required />
        <small>2-16 位中文、字母、数字或下划线</small>
      </div>
      <div class="field">
        <label>密码</label>
        <input v-model="password" type="password" class="input" autocomplete="new-password" required />
        <small>至少 6 位</small>
      </div>
      <div class="field">
        <label>再输一次</label>
        <input v-model="confirm" type="password" class="input" autocomplete="new-password" required />
      </div>

      <div class="form-actions">
        <button class="btn btn-primary" type="submit" :disabled="userStore.loading">注册</button>
      </div>

      <p style="text-align: center; margin: 16px 0 0;">
        已经有账号？<RouterLink to="/login" style="color: var(--accent-dark); font-weight: 700;">去登录</RouterLink>
      </p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { showToast, errMessage } from '../utils'

const router = useRouter()
const userStore = useUserStore()
const username = ref('')
const password = ref('')
const confirm = ref('')

async function submit() {
  if (password.value !== confirm.value) return showToast('两次密码不一致')
  try {
    await userStore.register({ username: username.value, password: password.value })
    router.push('/')
  } catch (error) {
    showToast(errMessage(error))
  }
}
</script>
