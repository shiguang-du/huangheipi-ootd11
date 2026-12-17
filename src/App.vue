<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="header-inner">
        <RouterLink to="/" class="brand">
          <svg class="brand-logo" viewBox="0 0 44 44" role="img" aria-label="平价穿搭好物局">
            <defs>
              <linearGradient id="brandWarm" x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stop-color="#f0c98f" />
                <stop offset="55%" stop-color="#d1945c" />
                <stop offset="100%" stop-color="#a05f3a" />
              </linearGradient>
            </defs>
            <rect width="44" height="44" rx="13" fill="url(#brandWarm)" />
            <!-- 衣架挂钩 -->
            <path d="M22 11 q0 -6 4.5 -6 q3 0 3 3 q0 2.4 -2.4 2.4" fill="none" stroke="#fff8ef" stroke-width="2" stroke-linecap="round" />
            <!-- 提手拱 -->
            <path d="M16.5 19 v-3 a5.5 5.5 0 0 1 11 0 v3" fill="none" stroke="#fff8ef" stroke-width="2.6" />
            <!-- 购物袋袋身 -->
            <path d="M13 19 h18 a3 3 0 0 1 3 3 v12 a3 3 0 0 1 -3 3 h-18 a3 3 0 0 1 -3 -3 v-12 a3 3 0 0 1 3 -3 z" fill="#fff8ef" />
            <!-- 袋身装饰线 -->
            <path d="M14 26 h16 M14 30.5 h10" stroke="#a05f3a" stroke-width="1.8" stroke-linecap="round" opacity="0.32" />
          </svg>
          <span class="brand-text">
            平价穿搭好物局
            <small>平价穿搭 · 好物 · 自由搭配 · B站灵感</small>
          </span>
        </RouterLink>

        <nav class="nav" :class="{ open: menuOpen }">
          <RouterLink to="/" @click="menuOpen = false">首页</RouterLink>
          <RouterLink to="/looks" @click="menuOpen = false">搭配方案</RouterLink>
          <RouterLink to="/items" @click="menuOpen = false">平价好物</RouterLink>
          <RouterLink to="/mix" @click="menuOpen = false">自由搭配</RouterLink>
          <RouterLink to="/creators" @click="menuOpen = false">B站灵感</RouterLink>
          <RouterLink v-if="userStore.isLogin" to="/saved" @click="menuOpen = false">我的收藏</RouterLink>
          <RouterLink v-if="userStore.isLogin" to="/profile" @click="menuOpen = false">个人中心</RouterLink>
          <RouterLink v-if="userStore.isAdmin" to="/admin" @click="menuOpen = false">管理后台</RouterLink>
        </nav>

        <div class="header-actions">
          <template v-if="userStore.isLogin">
            <span class="chip accent">{{ userStore.user?.username }}</span>
            <button class="btn btn-ghost btn-sm" @click="userStore.logout(); menuOpen = false">退出</button>
          </template>
          <template v-else>
            <RouterLink class="btn btn-ghost btn-sm" to="/login">登录</RouterLink>
            <RouterLink class="btn btn-primary btn-sm" to="/register">注册</RouterLink>
          </template>
          <button class="mobile-toggle" @click="menuOpen = !menuOpen" aria-label="展开菜单">☰</button>
        </div>
      </div>
    </header>

    <main class="site-main">
      <RouterView />
    </main>

    <footer class="site-footer">
      只做适合黄黑皮的平价推荐，不制造容貌焦虑 · 每个人肤质不同，上妆效果存在差异，建议先小范围试用
    </footer>

    <transition name="fade">
      <div v-if="toast" class="toast">{{ toast }}</div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from './stores/user'
import { showToast } from './utils'

const userStore = useUserStore()
const router = useRouter()
const menuOpen = ref(false)
const toast = ref('')
let timer = null

function onToast(event) {
  toast.value = event.detail
  clearTimeout(timer)
  timer = setTimeout(() => { toast.value = '' }, 2400)
}

function onAuthExpired() {
  userStore.setToken('')
  userStore.user = null
  showToast('登录已失效，请重新登录')
  if (router.currentRoute.value.name !== 'login') router.push('/login')
}

onMounted(() => {
  window.addEventListener('app-toast', onToast)
  window.addEventListener('auth-expired', onAuthExpired)
})
onUnmounted(() => {
  window.removeEventListener('app-toast', onToast)
  window.removeEventListener('auth-expired', onAuthExpired)
  clearTimeout(timer)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
