<template>
  <div class="container">
    <div v-if="loading" class="loading">正在翻好物详情…</div>
    <div v-else-if="item" class="detail-layout">
      <div>
        <div class="card panel item-hero">
          <div class="hero-visual">
            <WardrobeIcon
              class="hero-art"
              :art="art"
              :color="swatch || '#c9b9a4'"
              :label="item.name"
              :size="168"
            />
            <span v-if="item.color_name" class="hero-color">{{ item.color_name }}</span>
          </div>
          <div class="hero-meta">
            <div class="chips">
              <span class="chip accent">{{ item.category }}</span>
              <span class="chip">{{ item.scene }}</span>
              <span class="chip">{{ item.season }}</span>
            </div>
            <h1>{{ item.name }}</h1>
            <strong class="price">
              <span class="price-currency">¥</span><span class="price-num">{{ priceDigits(item.price_min, item.price_max) }}</span>
            </strong>
          </div>
        </div>
        <div class="card panel" style="margin-top: 16px;">
          <h2>为什么适合黄黑皮</h2>
          <p class="reason-text">{{ item.reason }}</p>
          <h2 style="margin-top: 18px;">避雷点</h2>
          <p class="avoid-text">{{ item.avoid }}</p>
        </div>
      </div>

      <div>
        <div class="card panel">
          <h2>好物信息</h2>
          <div class="detail-row"><strong>参考价格</strong>¥{{ priceDigits(item.price_min, item.price_max) }}（随平台活动浮动）</div>
          <div class="detail-row"><strong>颜色</strong>{{ item.color_name || '参考色' }}
            <span v-if="item.color_hex" class="hex-dot" :style="{ background: item.color_hex }"></span>
            <span v-if="item.color_hex" class="hex-text">{{ item.color_hex }}</span>
          </div>
          <div class="detail-row"><strong>适合场景</strong>{{ item.scene }} · {{ item.season }}</div>
          <div class="detail-row"><strong>分类</strong>{{ item.category }}</div>
          <div class="detail-row"><strong>分享者</strong>@{{ item.author_name }}</div>
          <p class="note">
            价格是参考区间，会因平台和活动浮动。底妆、口红每个人肤质不同，上妆效果存在差异，建议先试小样更稳。
          </p>
        </div>
        <div class="card panel like-card">
          <div v-if="item.status !== 'approved'" class="review-tip" :class="item.status === 'pending' ? 'review-pending' : 'review-rejected'">
            <span class="review-ico">{{ item.status === 'pending' ? '⏳' : '🚫' }}</span>
            <div class="review-text">
              <strong>{{ item.status === 'pending' ? '审核中' : '未通过审核' }}</strong>
              <small>需管理员审核通过后才能被点赞</small>
            </div>
          </div>
          <button v-else class="btn btn-primary" style="width: 100%;" :disabled="liking" @click="toggleLike">
            👍 {{ liked ? '已点赞' : '点赞' }}<span class="like-count"> · {{ item.likes || 0 }}</span>
          </button>
        </div>
        <div class="card panel">
          <RouterLink class="btn btn-ghost" style="width: 100%;" to="/items">← 返回平价好物</RouterLink>
        </div>
      </div>
    </div>
    <div v-else class="card empty">
      <span class="big">🫙</span>
      没有找到这件好物。<RouterLink class="btn btn-ghost btn-sm" to="/items">回平价好物看看</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import WardrobeIcon from '../components/WardrobeIcon.vue'
import { useUserStore } from '../stores/user'
import { itemArt } from '../data/item-photos'
import { showToast, errMessage } from '../utils'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const item = ref(null)
const loading = ref(true)
const liked = ref(false)
const liking = ref(false)

const swatch = computed(() => item.value?.color_hex || '')
const art = computed(() => itemArt(item.value || {}))

function priceDigits(min, max) {
  if (min === max) return String(min)
  return `${min}-${max}`
}

async function toggleLike() {
  if (!userStore.isLogin) {
    showToast('先登录才能点赞哦')
    return router.push({ name: 'login', query: { redirect: route.fullPath } })
  }
  if (liking.value) return
  liking.value = true
  try {
    // 后端去重切换：已赞→取消，未赞→点赞，返回 { liked, message }
    const res = await api.post(`/items/${route.params.id}/like`)
    liked.value = !!res.liked
    item.value.likes = Math.max(0, (Number(item.value.likes) || 0) + (res.liked ? 1 : -1))
    showToast(res.message || (res.liked ? '点赞成功' : '已取消点赞'))
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    setTimeout(() => { liking.value = false }, 800)
  }
}

async function load() {
  loading.value = true
  item.value = null
  try {
    item.value = await api.get(`/items/${route.params.id}`)
    // 根据后端返回标记当前用户是否已赞，避免重复累加
    liked.value = !!item.value.liked_by_me
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    loading.value = false
  }
}

watch(() => route.params.id, load)
onMounted(load)
</script>

<style scoped>
.item-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 32px 22px;
}
.hero-visual {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
.hero-art {
  width: 200px;
  height: 200px;
  filter: drop-shadow(0 12px 18px rgba(60, 44, 30, 0.14));
}
.hero-color {
  font-size: 16px;
  font-weight: 700;
  color: var(--ink);
}
.hero-meta {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.hero-meta .chips {
  justify-content: center;
  margin-bottom: 2px;
}
.hero-meta h1 {
  margin: 0;
  font-size: 24px;
  line-height: 1.3;
}
.reason-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--ink-soft);
}
.avoid-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--muted);
}
.hex-dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin: 0 4px 0 6px;
  vertical-align: -1px;
  box-shadow: 0 0 0 1px var(--line);
}
.hex-text {
  font-size: 12px;
  color: var(--muted);
  letter-spacing: 0.02em;
}
.price {
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  font-family: var(--serif);
  font-weight: 400;
  font-size: 22px;
  line-height: 1;
  color: var(--ink);
  white-space: nowrap;
  font-variant-numeric: lining-nums tabular-nums;
  font-feature-settings: 'lnum' 1, 'tnum' 1;
}
.price-currency {
  font-size: 14px;
  line-height: 1;
}
.price-num {
  font-variant-numeric: lining-nums tabular-nums;
  font-feature-settings: 'lnum' 1, 'tnum' 1;
  letter-spacing: 0.01em;
  line-height: 1;
}
.like-card {
  margin-top: 16px;
  display: flex;
}
.like-card > * { flex: 1; }
.like-count {
  opacity: 0.85;
  font-weight: 400;
  margin-left: 2px;
}
.review-tip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 13px;
}
.review-ico { font-size: 20px; line-height: 1; }
.review-text { display: flex; flex-direction: column; gap: 2px; }
.review-text strong { font-size: 14px; }
.review-text small { opacity: 0.8; font-size: 12px; }
.review-pending {
  background: #fff6e6;
  color: #9a6a12;
  border: 1px solid #f2dca8;
}
.review-rejected {
  background: #fdecec;
  color: #b23b3b;
  border: 1px solid #f2c3c3;
}
</style>
