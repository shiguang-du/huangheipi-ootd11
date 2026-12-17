import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useUserStore } from './stores/user'
import './styles.css'

async function bootstrap() {
  // GitHub Pages 404.html 回退：把 ?/looks 形式的地址还原成真实路由
  const redirected = location.search.match(/^\?\/(.*)$/)
  if (redirected) {
    const target = String(redirected[1] || '').replace(/^\/+/, '')
    history.replaceState(null, '', import.meta.env.BASE_URL + target + location.hash)
  }

  const app = createApp(App)
  const pinia = createPinia()
  app.use(pinia)

  const userStore = useUserStore(pinia)
  await userStore.init()

  app.use(router)
  app.mount('#app')
}

bootstrap()
