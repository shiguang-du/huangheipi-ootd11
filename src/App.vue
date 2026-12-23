<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="header-inner">
        <RouterLink to="/" class="brand">
          <svg class="brand-logo" viewBox="0 0 48 48" role="img" aria-label="小预算变美计划">
            <defs>
              <linearGradient id="brandWarm" x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0%" stop-color="#f2b39a" />
                <stop offset="52%" stop-color="#e06a45" />
                <stop offset="100%" stop-color="#b8401f" />
              </linearGradient>
              <linearGradient id="brandBag" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#fdf4e6" />
              </linearGradient>
            </defs>
            <!-- 圆润水滴形徽章 -->
            <path d="M24 3 C37 3 45 10 45 23 C45 36 37 45 24 45 C11 45 3 37 3 24 C3 11 11 3 24 3 Z" fill="url(#brandWarm)" />
            <!-- 购物袋 + 三张色卡 -->
            <g transform="rotate(-5 24 26)">
              <!-- 提手拱 -->
              <path d="M17 21 v-3.5 a7 7 0 0 1 14 0 v3.5" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" />
              <!-- 袋身 -->
              <path d="M14 20 h20 a2.6 2.6 0 0 1 2.6 2.6 v12.8 a2.6 2.6 0 0 1 -2.6 2.6 h-20 a2.6 2.6 0 0 1 -2.6 -2.6 v-12.8 a2.6 2.6 0 0 1 2.6 -2.6 z" fill="url(#brandBag)" />
              <!-- 色卡：从袋口探出，三种豆沙/焦糖/藕粉色 -->
              <g stroke="#ffffff" stroke-width="1.1">
                <rect x="15.5" y="17.5" width="6.2" height="12" rx="1.6" fill="#d9482b" transform="rotate(-13 18.6 23.5)" />
                <rect x="21" y="16.5" width="6.2" height="13" rx="1.6" fill="#c99a70" transform="rotate(1 24.1 23)" />
                <rect x="26.5" y="17.5" width="6.2" height="12" rx="1.6" fill="#e9c98a" transform="rotate(13 29.6 23.5)" />
              </g>
            </g>
            <!-- 闪亮点缀 -->
            <path d="M40 9 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1 z" fill="#f6dcc9" opacity="0.95" />
          </svg>
          <span class="brand-text">
            小预算变美计划
            <small>穿搭 · 好物 · 自由搭配 · B站灵感</small>
          </span>
        </RouterLink>

        <nav class="nav" :class="{ open: menuOpen }">
          <RouterLink to="/" @click="menuOpen = false">首页</RouterLink>
          <RouterLink to="/looks" @click="menuOpen = false">搭配方案</RouterLink>
          <RouterLink to="/items" @click="menuOpen = false">平价好物</RouterLink>
          <RouterLink to="/mix" @click="menuOpen = false">自由搭配</RouterLink>
          <RouterLink to="/creators" @click="menuOpen = false">B站灵感</RouterLink>
          <RouterLink v-if="userStore.isLogin && !userStore.isAdmin" to="/saved" @click="menuOpen = false">我的收藏</RouterLink>
          <RouterLink v-if="userStore.isLogin && !userStore.isAdmin" to="/profile" @click="menuOpen = false">个人中心</RouterLink>
          <RouterLink v-if="userStore.isAdmin" to="/admin" @click="menuOpen = false">管理后台</RouterLink>
        </nav>

        <div class="header-actions">
          <template v-if="userStore.isLogin">
            <div class="me" role="button" tabindex="0" :title="userStore.isAdmin ? '进入管理后台' : '个人中心'" @click="goMe">
              <Avatar :user="userStore.user" :size="30" />
              <span class="me-name">{{ userStore.user?.username }}</span>
            </div>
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
import Avatar from './components/Avatar.vue'
import { showToast } from './utils'

const userStore = useUserStore()
const router = useRouter()
const menuOpen = ref(false)
const toast = ref('')
let timer = null

// 点击右上角「头像+名字」：普通用户进个人中心，管理员进管理后台
function goMe() {
  router.push(userStore.isAdmin ? '/admin' : '/profile')
}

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
.me { display: flex; align-items: center; gap: 8px; cursor: pointer; padding: 3px 8px 3px 4px; border-radius: 999px; outline: none; transition: background 0.15s; }
.me:hover, .me:focus { background: rgba(122, 70, 44, 0.08); }
.me-name { font-size: 13px; font-weight: 600; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
</style>
