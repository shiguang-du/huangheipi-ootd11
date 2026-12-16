<template>
  <div class="container">
    <div class="page-head">
      <h1>搭配方案</h1>
      <p>按场景、季节和预算筛，找到能直接照着穿的黄黑皮友好组合。</p>
    </div>

    <div class="card filters">
      <input v-model="filters.q" class="input" placeholder="搜颜色、单品或关键词，比如「燕麦」「约会」" @keyup.enter="reload" />
      <select v-model="filters.scene" class="select"><option value="">全部场景</option><option v-for="s in scenes" :key="s" :value="s">{{ s }}</option></select>
      <select v-model="filters.season" class="select"><option value="">全部季节</option><option v-for="s in seasons" :key="s" :value="s">{{ s }}</option></select>
      <select v-model.number="filters.budget" class="select">
        <option :value="0">不限预算</option>
        <option :value="50">¥50 内</option>
        <option :value="100">¥100 内</option>
        <option :value="150">¥150 内</option>
        <option :value="200">¥200 内</option>
      </select>
      <select v-model="filters.sort" class="select"><option value="new">最新</option><option value="hot">最热</option></select>
      <button class="btn btn-primary" @click="reload">筛选</button>
      <button class="btn btn-ghost" @click="reset">重置</button>
    </div>

    <div v-if="loading" class="loading">正在翻衣橱…</div>
    <div v-else-if="list.length" class="grid">
      <LookCard v-for="look in list" :key="look.id" :look="look" />
    </div>
    <div v-else class="card empty">
      <span class="big">🧺</span>
      这个条件下暂时没有方案，换个预算或场景试试。
    </div>

    <div class="pagination" v-if="total > pageSize">
      <button class="btn btn-ghost btn-sm" :disabled="page <= 1" @click="go(page - 1)">上一页</button>
      <span>第 {{ page }} / {{ Math.ceil(total / pageSize) }} 页</span>
      <button class="btn btn-ghost btn-sm" :disabled="page >= Math.ceil(total / pageSize)" @click="go(page + 1)">下一页</button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import LookCard from '../components/LookCard.vue'
import { scenes, seasons } from '../utils'

const route = useRoute()
const router = useRouter()
const list = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = 9
const loading = ref(true)

const filters = reactive({
  q: '',
  scene: '',
  season: '',
  budget: 0,
  sort: 'new'
})

function syncFromRoute() {
  filters.q = route.query.q || ''
  filters.scene = route.query.scene || ''
  filters.season = route.query.season || ''
  filters.budget = Number(route.query.budget || 0)
  filters.sort = route.query.sort || 'new'
  page.value = Number(route.query.page || 1)
}

async function load() {
  loading.value = true
  try {
    const data = await api.get('/looks', {
      params: {
        q: filters.q,
        scene: filters.scene,
        season: filters.season,
        budget: filters.budget || undefined,
        sort: filters.sort,
        page: page.value,
        pageSize
      }
    })
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

function reload() {
  page.value = 1
  router.replace({ query: { ...filters, budget: filters.budget || undefined } })
  load()
}

function reset() {
  Object.assign(filters, { q: '', scene: '', season: '', budget: 0, sort: 'new' })
  reload()
}

function go(target) {
  page.value = target
  router.replace({ query: { ...route.query, page: target } })
  load()
}

watch(() => route.query, syncFromRoute)
onMounted(() => { syncFromRoute(); load() })
</script>
