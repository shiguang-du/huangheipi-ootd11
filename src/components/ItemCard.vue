<template>
  <div class="card item-card">
    <div
      class="item-visual"
      :class="'visual-' + visualKind"
      :style="visualStyle"
    >
      <img v-if="photo" class="visual-photo" :src="photo" alt="" loading="lazy" />
      <div class="visual-head">
        <span class="visual-cat">{{ item.category }}</span>
      </div>
      <div class="visual-stage">
        <span v-if="swatch" class="swatch-disc" :style="{ background: swatch }"></span>
        <span v-if="swatch" class="swatch-name">{{ item.color_name || '参考色' }}</span>
        <span v-else class="visual-word">{{ item.category }}</span>
      </div>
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
        <strong class="price">
          <span class="price-currency">¥</span><span class="price-num">{{ priceDigits(item.price_min, item.price_max) }}</span>
        </strong>
        <span>@{{ item.author_name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { itemPhoto } from '../data/item-photos'

const props = defineProps({ item: { type: Object, required: true } })

function priceDigits(min, max) {
  if (min === max) return String(min)
  return `${min}-${max}`
}

const swatch = computed(() => props.item.color_hex || '')
const photo = computed(() => itemPhoto(props.item))

const visualKind = computed(() => {
  if (props.item.category === '口红') return 'lip'
  if (props.item.category === '底妆') return 'base'
  return 'other'
})

const visualStyle = computed(() => {
  const hex = swatch.value
  if (hex && /^#[0-9a-f]{6}$/i.test(hex)) {
    return {
      background: `linear-gradient(165deg, ${hex}30 0%, ${hex}14 52%, #f8f3ea 100%)`
    }
  }
  return {}
})
</script>

<style scoped>
.item-visual {
  height: 132px;
  padding: 13px 16px 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  background: linear-gradient(165deg, #f1e9dc 0%, #f8f3ea 100%);
  border-bottom: 1px solid var(--line);
}

/* 物品实拍图铺底，半透明处理，让色球与文字清晰可读 */
.visual-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.3;
  filter: saturate(0.85);
  pointer-events: none;
}
.item-visual::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255, 253, 249, 0.34) 0%, rgba(255, 253, 249, 0.62) 100%);
  pointer-events: none;
}

.visual-head,
.visual-stage { position: relative; z-index: 1; }

.visual-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.visual-cat {
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--ink-soft);
  opacity: 0.75;
}

.visual-stage {
  display: flex;
  align-items: center;
  gap: 12px;
}

.swatch-disc {
  position: relative;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  flex-shrink: 0;
  box-shadow:
    inset 0 -7px 12px rgba(0, 0, 0, 0.16),
    inset 0 4px 8px rgba(255, 255, 255, 0.32),
    0 5px 12px -5px rgba(36, 28, 22, 0.45);
}

.swatch-disc::after {
  content: '';
  position: absolute;
  left: 22%;
  top: 16%;
  width: 28%;
  height: 17%;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  transform: rotate(-24deg);
}

.swatch-name {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--ink);
  line-height: 1.35;
}

.visual-word {
  font-family: var(--serif);
  font-size: 24px;
  letter-spacing: 0.12em;
  color: rgba(74, 60, 49, 0.42);
}

.card-body { padding: 16px 18px 18px; }

.reason {
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 1.7;
  margin: 0 0 12px;
}

.avoid {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.65;
  margin: 0 0 14px;
  padding-top: 10px;
  border-top: 1px dashed var(--line);
}

.card-foot { align-items: baseline; }

.price {
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  font-family: var(--serif);
  font-weight: 400;
  font-size: 17px;
  line-height: 1;
  color: var(--ink);
  white-space: nowrap;
  /* Georgia 默认是旧式数字（3/5/6/0 高低错落），强制等高数字让所有数字齐平 */
  font-variant-numeric: lining-nums tabular-nums;
  font-feature-settings: 'lnum' 1, 'tnum' 1;
}

.price-currency {
  font-size: 12px;
  line-height: 1;
}

.price-num {
  font-variant-numeric: lining-nums tabular-nums;
  font-feature-settings: 'lnum' 1, 'tnum' 1;
  letter-spacing: 0.01em;
  line-height: 1;
}
</style>
