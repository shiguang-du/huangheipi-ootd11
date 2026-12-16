<template>
  <div class="card item-card">
    <div
      class="item-visual"
      :class="'visual-' + visualKind"
      :style="visualStyle"
    >
      <span class="visual-cat">{{ categoryIcon }}</span>
      <span v-if="swatch" class="swatch-chip">
        <i class="swatch-dot" :style="{ background: swatch }"></i>
        {{ item.color_name || '色号' }}
      </span>
    </div>
    <div class="card-body">
      <div class="chips">
        <span class="chip accent">{{ item.category }}</span>
        <span class="chip">{{ item.scene }}</span>
        <span class="chip">{{ item.season }}</span>
      </div>
      <h3>{{ item.name }}</h3>
      <p class="reason">{{ item.reason }}</p>
      <p class="avoid">避雷：{{ item.avoid }}</p>
      <div class="card-foot">
        <strong class="price">{{ priceLabel(item.price_min, item.price_max) }}</strong>
        <span>@{{ item.author_name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { priceLabel } from '../utils'

const props = defineProps({ item: { type: Object, required: true } })

const isLip = computed(() => props.item.category === '口红')
const isBase = computed(() => props.item.category === '底妆')
const swatch = computed(() => props.item.color_hex || '')

const visualKind = computed(() => {
  if (isLip.value) return 'lip'
  if (isBase.value) return 'base'
  return 'other'
})

const categoryIcon = computed(() => ({
  '穿搭': '👕', '底妆': '🧴', '口红': '💄', '配饰': '💍', '耳机': '🎧'
}[props.item.category] || '🛍️'))

const visualStyle = computed(() => {
  const hex = swatch.value
  if (hex) {
    // 膏体/单品色做柔和渐变背景，深色文字改白色保证可读
    return {
      background: `linear-gradient(135deg, ${hex} 0%, ${hex}cc 55%, ${hex}88 100%)`,
      color: isDark(hex) ? '#fff' : '#3b2b1a'
    }
  }
  return {}
})

function isDark(hex) {
  const h = hex.replace('#', '')
  if (h.length !== 6) return false
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 < 150
}
</script>

<style scoped>
.item-visual {
  height: 128px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  background: linear-gradient(135deg, #e8d3a9, #c19a6b);
}
.item-visual.visual-lip::after {
  /* 膏体高光，模拟口红试色质感 */
  content: '';
  position: absolute;
  right: 26px;
  top: 18px;
  width: 66px;
  height: 92px;
  border-radius: 34px 34px 8px 8px;
  background: linear-gradient(160deg, rgba(255,255,255,0.4), rgba(255,255,255,0) 60%);
  box-shadow: inset 0 -10px 22px rgba(0,0,0,0.12);
  transform: rotate(8deg);
  pointer-events: none;
}
.item-visual > * { position: relative; z-index: 1; }
.visual-cat { font-size: 30px; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.15)); }
.swatch-chip {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255,255,255,0.82);
  color: #3b2b1a;
  font-size: 12px;
  font-weight: 700;
}
.swatch-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(0,0,0,0.15);
  display: inline-block;
}
.reason { color: var(--ink); font-size: 14px; margin: 0 0 8px; }
.avoid { color: var(--muted); font-size: 12px; margin: 0 0 14px; }
.price { color: var(--accent-dark); font-size: 16px; }
</style>
