<template>
  <RouterLink class="card item-card" :to="`/item/${item.id}`" :aria-label="`查看 ${item.name} 详情`">
    <div class="item-visual">
      <WardrobeIcon
        class="product-art"
        :art="art"
        :color="swatch || '#c9b9a4'"
        :label="item.name"
        :size="104"
      />
      <span v-if="swatch" class="swatch-name">{{ item.color_name || '参考色' }}</span>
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
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import WardrobeIcon from './WardrobeIcon.vue'
import { itemArt } from '../data/item-photos'

const props = defineProps({ item: { type: Object, required: true } })

function priceDigits(min, max) {
  if (min === max) return String(min)
  return `${min}-${max}`
}

const swatch = computed(() => props.item.color_hex || '')
const art = computed(() => itemArt(props.item))
</script>

<style scoped>
/* 整张卡片统一背景：图片区与信息区同色，无分界线、无垫底方块 */
.item-card {
  background: var(--card);
}

.item-visual {
  height: 150px;
  padding: 14px 16px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  position: relative;
  background: var(--card);
  border-bottom: none;
}

/* 物体直接浮在统一背景上，仅保留极淡投影体现立体感 */
.product-art {
  filter: drop-shadow(0 7px 9px rgba(60, 44, 30, 0.12));
}

.swatch-name {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--ink);
  line-height: 1.35;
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
