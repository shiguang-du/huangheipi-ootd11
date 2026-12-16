<template>
  <div class="container">
    <div class="page-head">
      <h1>管理后台</h1>
      <p>审核同学投稿的搭配与好物，保持站内推荐更适合黄黑皮、更贴近学生预算。</p>
    </div>

    <div class="stat-row">
      <div class="card stat-card"><strong>{{ overview.users || 0 }}</strong><span>注册用户</span></div>
      <div class="card stat-card"><strong>{{ overview.pendingLooks || 0 }}</strong><span>待审搭配</span></div>
      <div class="card stat-card"><strong>{{ overview.pendingItems || 0 }}</strong><span>待审好物</span></div>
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
            <button class="btn btn-primary btn-sm" @click="currentId = row.id; review('approved')">通过</button>
            <button class="btn btn-ghost btn-sm" @click="currentId = row.id; review('rejected')">不通过</button>
          </div>
        </div>
      </div>
      <div v-else class="empty"><span class="big">✅</span>当前没有待审核内容。</div>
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
      api.get(`/admin/${tab.value}`, { params: { status: 'pending' } })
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
    showToast(status === 'approved' ? '已通过审核' : '已标记为不通过')
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

onMounted(load)
</script>
