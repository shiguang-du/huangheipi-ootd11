import { createRouter, createWebHistory } from 'vue-router'

import { useUserStore } from '../stores/user'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/Home.vue'), meta: { title: '首页' } },
  { path: '/looks', name: 'looks', component: () => import('../views/Looks.vue'), meta: { title: '搭配方案' } },
  { path: '/look/:id', name: 'look-detail', component: () => import('../views/LookDetail.vue'), meta: { title: '方案详情' } },
  { path: '/items', name: 'items', component: () => import('../views/Items.vue'), meta: { title: '平价好物' } },
  { path: '/item/:id', name: 'item-detail', component: () => import('../views/ItemDetail.vue'), meta: { title: '好物详情' } },
  { path: '/mix', name: 'mix', component: () => import('../views/Mix.vue'), meta: { title: '自由搭配' } },
  { path: '/creators', name: 'creators', component: () => import('../views/Creators.vue'), meta: { title: 'B站灵感' } },
  { path: '/saved', name: 'saved', component: () => import('../views/Saved.vue'), meta: { title: '我的收藏', requiresAuth: true } },
  { path: '/profile', name: 'profile', component: () => import('../views/Profile.vue'), meta: { title: '个人中心', requiresAuth: true } },
  { path: '/admin', name: 'admin', component: () => import('../views/Admin.vue'), meta: { title: '管理后台', requiresAdmin: true } },
  { path: '/login', name: 'login', component: () => import('../views/Login.vue'), meta: { title: '登录' } },
  { path: '/register', name: 'register', component: () => import('../views/Register.vue'), meta: { title: '注册' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.meta.requiresAuth && !userStore.isLogin) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }
  if (to.meta.requiresAdmin && !userStore.isAdmin) {
    return next({ name: 'home' })
  }
  document.title = `${to.meta.title || '首页'} · 平价穿搭好物局`
  next()
})

export default router
