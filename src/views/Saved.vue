<template>
  <div class="container">
    <div class="page-head">
      <h1>我的收藏</h1>
      <p>把想照着穿的方案先存起来，出门前直接翻这一页。</p>
    </div>

    <div v-if="loading" class="loading">正在找收藏…</div>
    <div v-else-if="list.length" class="grid">
      <LookCard v-for="look in list" :key="look.id" :look="look" />
    </div>
    <div v-else class="card empty">
      <span class="big">🤍</span>
      还没有收藏。去<a href="/looks" style="color: var(--accent-dark); font-weight: 700;">搭配方案</a>挑一套吧。
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import LookCard from '../components/LookCard.vue'
import { showToast, errMessage } from '../utils'

const list = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const data = await api.get('/me/favorites')
    list.value = data.list
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    loading.value = false
  }
})
</script>
