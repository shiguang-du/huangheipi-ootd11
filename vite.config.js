import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages 项目站点部署在 /huangheipi-ootd11/ 子路径下；
// 本地开发想用根路径时：DEPLOY_BASE=/ npm run dev
const BASE = process.env.DEPLOY_BASE || '/huangheipi-ootd11/'

export default defineConfig({
  base: BASE,
  plugins: [vue()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})
