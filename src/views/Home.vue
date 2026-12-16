<template>
  <div class="container">
    <section class="hero">
      <div class="hero-content">
        <span class="badge">🎨 黄黑皮友好 · 学生党预算</span>
        <h1>穿对颜色，<br />比“变白”更靠谱</h1>
        <p>
          不追高价、不制造焦虑。按上课、日常、出游、约会找得到能直接照着穿的方案，
          衣橱、底妆、口红、配饰和耳机都给你配齐，预算优先压在百元内。
        </p>
        <div class="hero-actions">
          <RouterLink class="btn btn-primary" to="/mix">自由搭配今日穿搭</RouterLink>
          <RouterLink class="btn btn-ghost" to="/looks">找现成方案</RouterLink>
          <RouterLink class="btn btn-ghost" to="/items">逛平价好物</RouterLink>
        </div>
      </div>
    </section>

    <div class="stat-row">
      <div class="card stat-card"><strong>{{ stats.looks || '—' }}</strong><span>套公开搭配</span></div>
      <div class="card stat-card"><strong>{{ stats.items || '—' }}</strong><span>件平价好物</span></div>
      <div class="card stat-card"><strong>4</strong><span>个生活场景</span></div>
    </div>

    <div class="section-title">
      <h2>今天是什么场景？</h2>
      <span>点一下直接筛选</span>
    </div>
    <div class="scene-grid">
      <RouterLink v-for="scene in scenes" :key="scene.key" class="card scene-tile" :to="`/looks?scene=${scene.key}`">
        <span class="emoji">{{ scene.emoji }}</span>
        <strong>{{ scene.key }}</strong>
        <small>{{ scene.desc }}</small>
      </RouterLink>
    </div>

    <RouterLink to="/mix" class="card panel" style="display: block; margin-top: 18px; background: linear-gradient(135deg, #fffaf0, #f6e7d0);">
      <h2 style="margin: 0 0 6px;">🧥 想自己动手配一套？</h2>
      <p style="margin: 0; color: var(--muted);">
        打开「自由搭配」，从 30+ 件开源 SVG 单品里挑上衣、下装、外套、鞋、配饰、包和耳机，实时看预算、配色友好度和避雷提醒，还能存进搭配广场。
      </p>
      <span style="display: inline-block; margin-top: 10px; color: var(--accent-dark); font-weight: 800;">去试试 →</span>
    </RouterLink>

    <div class="section-title">
      <h2>最近更新</h2>
      <RouterLink to="/looks">看全部 →</RouterLink>
    </div>
    <div v-if="loading" class="loading">正在准备搭配…</div>
    <div v-else class="grid">
      <LookCard v-for="look in looks" :key="look.id" :look="look" />
    </div>

    <div class="section-title">
      <h2>选色小抄</h2>
      <span>简单好记</span>
    </div>
    <div class="grid">
      <div class="card panel">
        <h2>✅ 优先选</h2>
        <p>燕麦、焦糖、墨绿、酒红、深蓝、驼色这类低饱和暖色，和黄黑皮的底色更合拍，显干净也显气色。</p>
      </div>
      <div class="card panel">
        <h2>⚠️ 谨慎选</h2>
        <p>荧光绿、柠檬黄、冷灰蓝、灰粉色容易和黄调打架。不是不能穿，是更挑版型和妆容，学生党可以先绕开。</p>
      </div>
      <div class="card panel">
        <h2>💡 小技巧</h2>
        <p>用耳钉、项链、包这些小物调整整身重心。预算有限时，先把基础款版型选对，比堆数量更划算。</p>
      </div>
    </div>

    <p class="note" style="margin-top: 22px;">
      温柔提醒：这里不承诺“变白”，也不推刺激性功效产品。底妆和口红每个人肤质不同，上妆效果存在差异，建议先试小样、做局部测试。
    </p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import LookCard from '../components/LookCard.vue'

const scenes = [
  { key: '上课', emoji: '📚', desc: '早八也能精神' },
  { key: '日常', emoji: '🍚', desc: '舒服又耐看' },
  { key: '出游', emoji: '🌿', desc: '拍照干净上镜' },
  { key: '约会', emoji: '💌', desc: '低调有重点' }
]

const stats = ref({})
const looks = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const [statData, lookData] = await Promise.all([
      api.get('/stats'),
      api.get('/looks', { params: { pageSize: 6 } })
    ])
    stats.value = statData
    looks.value = lookData.list
  } finally {
    loading.value = false
  }
})
</script>
