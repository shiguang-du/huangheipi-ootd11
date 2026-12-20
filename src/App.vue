<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="header-inner">
        <RouterLink to="/" class="brand">
          <svg class="brand-logo" viewBox="0 0 48 48" role="img" aria-label="平价穿搭好物局">
            <defs>
              <linearGradient id="brandWarm" x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0%" stop-color="#a8cbe4" />
                <stop offset="52%" stop-color="#6a9fc4" />
                <stop offset="100%" stop-color="#3c6f96" />
              </linearGradient>
              <linearGradient id="brandBag" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#eaf3fa" />
              </linearGradient>
            </defs>
            <!-- 柔和有机底色：圆润水滴形徽章，取代僵硬方框 -->
            <path d="M24 3 C37 3 45 10 45 23 C45 36 37 45 24 45 C11 45 3 37 3 24 C3 11 11 3 24 3 Z" fill="url(#brandWarm)" />
            <!-- 购物袋：微微倾斜，更灵动 -->
            <g transform="rotate(-6 24 26)">
              <!-- 提手拱 -->
              <path d="M17 20 v-3 a7 7 0 0 1 14 0 v3" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" />
              <!-- 衣架挂钩，从袋口探出 -->
              <path d="M24 17 v-2 q0 -4 3.4 -4 q2.6 0 2.6 2.2 q0 1.6 -1.6 1.6" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" />
              <!-- 袋身 -->
              <path d="M14 20 h20 a2.6 2.6 0 0 1 2.6 2.6 v12.8 a2.6 2.6 0 0 1 -2.6 2.6 h-20 a2.6 2.6 0 0 1 -2.6 -2.6 v-12.8 a2.6 2.6 0 0 1 2.6 -2.6 z" fill="url(#brandBag)" />
              <!-- 袋面衣架轮廓 -->
              <path d="M24 25 l-6 4 h12 z" fill="none" stroke="#3c6f96" stroke-width="1.7" stroke-linejoin="round" />
              <path d="M24 25 v-1.4" stroke="#3c6f96" stroke-width="1.7" stroke-linecap="round" />
            </g>
            <!-- 闪亮点缀 -->
            <path d="M40 9 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1 z" fill="#d9ecfa" opacity="0.95" />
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
