<template>
  <div class="container">
    <div class="page-head">
      <h1>管理后台</h1>
      <p>管理已发布的搭配与好物，必要时可以下架不合适的内容。</p>
    </div>

    <div class="stat-row">
      <div class="card stat-card"><strong>{{ overview.users || 0 }}</strong><span>注册用户</span></div>
      <div class="card stat-card"><strong>{{ overview.looks || 0 }}</strong><span>已发搭配</span></div>
      <div class="card stat-card"><strong>{{ overview.items || 0 }}</strong><span>已发好物</span></div>
    </div>

    <div class="tabs">
      <button class="tab" :class="{ active: tab === 'looks' }" @click="tab = 'looks'; load()">搭配投稿</button>
      <button class="tab" :class="{ active: tab === 'items' }" @click="tab = 'items'; load()">好物投稿</button>
    </div>

    <div class="card panel">
      <div v-if="loading" class="loading">加载中…</div>
      <div v-else-if="list.length">
        <div v-for="row in list" :key="row.id" class="admin-row">
          <div style="flex: 1;">
            <strong>{{ tab === 'looks' ? row.title : row.name }}</strong>
            <p style="margin: 4px 0 0; color: var(--muted); font-size: 13px;">
              @{{ row.author_name }} · {{ tab === 'looks' ? `${row.scene} / ¥${row.budget} 内` : `${row.category} / ¥${row.price_min}-${row.price_max}` }}
            </p>
            <p style="margin: 4px 0 0; font-size: 13px;">
              {{ tab === 'looks' ? row.reason : row.reason }}
            </p>
          </div>
          <div class="actions">
            <span class="chip" :class="row.status === 'approved' ? 'accent' : ''">{{ row.status === 'approved' ? '已发布' : '已下架' }}</span>
            <button v-if="row.status === 'approved'" class="btn btn-ghost btn-sm" @click="currentId = row.id; review('rejected')">下架</button>
            <button v-else class="btn btn-primary btn-sm" @click="currentId = row.id; review('approved')">恢复</button>
          </div>
        </div>
      </div>
      <div v-else class="empty"><span class="big">✅</span>还没有投稿内容。</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import { showToast, errMessage } from '../utils'

const overview = ref({})
const list = ref([])
const tab = ref('looks')
const loading = ref(true)
let currentId = null

async function load() {
  loading.value = true
  try {
    const [overviewData, listData] = await Promise.all([
      api.get('/admin/overview'),
      api.get(`/admin/${tab.value}`, { params: { status: 'all' } })
    ])
    overview.value = overviewData
    list.value = listData.list
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    loading.value = false
  }
}

async function review(status) {
  try {
    await api.patch(`/admin/${tab.value}/${currentId}/status`, { status })
    showToast(status === 'approved' ? '已恢复发布' : '已下架')
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

onMounted(load)
</script>
