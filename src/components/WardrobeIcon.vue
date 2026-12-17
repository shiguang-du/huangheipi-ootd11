<template>
  <div class="wardrobe-visual" :style="{ width: size + 'px', height: size + 'px' }">
    <img v-if="imageSrc" :src="imageSrc" :alt="label" class="wardrobe-photo" loading="lazy" />
    <svg v-else :width="size" :height="size" viewBox="0 0 100 100" role="img" :aria-label="label">
      <g :fill="color" stroke="rgba(0,0,0,0.16)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
      <!-- 上衣 -->
      <template v-if="art === 'top-tee'">
        <path d="M33 18 L42 13 Q50 23 58 13 L67 18 L82 30 L73 41 L68 35 L68 84 L32 84 L32 35 L27 41 L18 30 Z" />
        <path d="M42 13 Q50 23 58 13 L55 20 Q50 25 45 20 Z" fill="rgba(255,255,255,0.28)" stroke="none" />
      </template>
      <template v-else-if="art === 'top-knit'">
        <path d="M35 18 Q50 28 65 18 L80 28 L92 58 L81 63 L73 46 L73 84 L27 84 L27 46 L19 63 L8 58 L20 28 Z" />
        <path d="M35 18 Q50 30 65 18" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="3" />
      </template>
      <template v-else-if="art === 'top-hoodie'">
        <path d="M30 20 L33 11 Q50 3 67 11 L70 20 Q50 31 30 20 Z" />
        <path d="M33 21 Q50 31 67 21 L82 30 L92 58 L82 63 L74 46 L74 84 L26 84 L26 46 L18 63 L8 58 L18 30 Z" />
        <path d="M40 70 L60 70" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="3" />
      </template>
      <template v-else-if="art === 'top-shirt'">
        <path d="M33 18 L42 13 Q50 23 58 13 L67 18 L82 30 L73 41 L68 35 L68 84 L32 84 L32 35 L27 41 L18 30 Z" />
        <path d="M42 13 L50 25 L58 13 L54 11 L50 18 L46 11 Z" fill="rgba(255,255,255,0.3)" stroke="none" />
        <path d="M50 25 L50 82" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="2" />
      </template>
      <template v-else-if="art === 'top-tank'">
        <path d="M38 18 L44 16 Q50 25 56 16 L62 18 L70 34 L66 84 L34 84 L30 34 Z" />
        <path d="M38 18 Q44 26 48 26 M62 18 Q56 26 52 26" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2" />
      </template>
      <template v-else-if="art === 'top-turtleneck'">
        <rect x="40" y="10" width="20" height="14" rx="5" />
        <path d="M35 22 Q50 30 65 22 L80 30 L92 58 L81 63 L73 46 L73 84 L27 84 L27 46 L19 63 L8 58 L20 30 Z" />
      </template>

      <!-- 下装 -->
      <template v-else-if="art === 'bottom-pants' || art === 'bottom-jeans' || art === 'bottom-cargo'">
        <path d="M32 16 L68 16 L72 86 L56 86 L50 46 L44 86 L28 86 Z" />
        <path d="M32 26 L68 26" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="2" />
        <template v-if="art === 'bottom-jeans'">
          <path d="M34 20 L46 20 L45 30 L36 30 Z" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.5" />
          <path d="M54 20 L66 20 L64 30 L55 30 Z" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.5" />
        </template>
        <template v-if="art === 'bottom-cargo'">
          <rect x="28" y="48" width="12" height="16" rx="2" fill="rgba(0,0,0,0.12)" stroke="none" />
          <rect x="60" y="48" width="12" height="16" rx="2" fill="rgba(0,0,0,0.12)" stroke="none" />
        </template>
      </template>
      <template v-else-if="art === 'bottom-skirt'">
        <path d="M36 20 L64 20 L82 84 L18 84 Z" />
        <path d="M36 20 L64 20" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2" />
      </template>
      <template v-else-if="art === 'bottom-shorts'">
        <path d="M32 18 L68 18 L70 58 L53 58 L50 38 L47 58 L30 58 Z" />
        <path d="M32 27 L68 27" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="2" />
      </template>

      <!-- 外套 -->
      <template v-else-if="art === 'outer-jacket' || art === 'outer-coat' || art === 'outer-vest' || art === 'outer-shirt'">
        <path v-if="art === 'outer-vest'" d="M36 18 L44 14 L50 24 L56 14 L64 18 L72 32 L70 88 L30 88 L28 32 Z" />
        <path v-else-if="art === 'outer-coat'" d="M34 16 Q50 26 66 16 L84 28 L92 62 L82 67 L74 48 L74 94 L26 94 L26 48 L18 67 L8 62 L16 28 Z" />
        <path v-else d="M34 18 Q50 28 66 18 L84 30 L92 60 L82 65 L74 46 L74 86 L53 86 L50 48 L47 86 L26 86 L26 46 L18 65 L8 60 L16 30 Z" />
        <path d="M50 26 L50 82" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="2" />
        <template v-if="art === 'outer-shirt'">
          <path d="M42 15 L50 26 L58 15" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2" />
        </template>
      </template>

      <!-- 鞋履 -->
      <template v-else-if="art === 'shoes-canvas' || art === 'shoes-sneaker'">
        <path d="M18 60 L38 60 L48 71 L74 71 Q82 71 82 79 L82 86 L18 86 Q14 86 14 80 L14 68 Q14 60 18 60 Z" />
        <path d="M14 80 L82 80 L82 86 L14 86 Z" fill="rgba(255,255,255,0.4)" stroke="none" />
        <path d="M30 64 L44 74 M38 62 L50 72" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" />
      </template>
      <template v-else-if="art === 'shoes-boots'">
        <path d="M30 18 L56 18 L58 66 L76 72 Q82 74 82 82 L82 88 L28 88 Z" />
        <path d="M28 80 L82 80 L82 88 L28 88 Z" fill="rgba(0,0,0,0.2)" stroke="none" />
      </template>

      <!-- 配饰 -->
      <template v-else-if="art === 'acc-earrings'">
        <path d="M32 22 L32 36 M68 22 L68 36" fill="none" :stroke="color" stroke-width="4" />
        <circle cx="32" cy="48" r="10" fill="none" :stroke="color" stroke-width="5" />
        <circle cx="68" cy="48" r="10" fill="none" :stroke="color" stroke-width="5" />
      </template>
      <template v-else-if="art === 'acc-necklace'">
        <path d="M18 24 Q50 76 82 24" fill="none" :stroke="color" stroke-width="4" />
        <circle cx="50" cy="64" r="6" />
      </template>
      <template v-else-if="art === 'acc-cap'">
        <path d="M22 58 Q22 26 50 26 Q78 26 78 58 Z" />
        <path d="M20 56 L84 56 L92 68 L18 68 Z" />
      </template>
      <template v-else-if="art === 'acc-hat'">
        <ellipse cx="50" cy="70" rx="40" ry="10" />
        <path d="M32 68 Q32 28 50 28 Q68 28 68 68 Z" />
        <path d="M32 56 L68 56" fill="none" stroke="rgba(0,0,0,0.15)" stroke-width="3" />
      </template>
      <template v-else-if="art === 'acc-hairclip'">
        <g transform="rotate(-18 50 50)">
          <rect x="16" y="44" width="68" height="12" rx="6" />
          <path d="M24 50 L76 50" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2" />
        </g>
      </template>

      <!-- 包袋 -->
      <template v-else-if="art === 'bag-tote'">
        <path d="M26 40 L74 40 L80 88 L20 88 Z" />
        <path d="M38 40 Q38 18 50 18 Q62 18 62 40" fill="none" :stroke="color" stroke-width="5" />
      </template>
      <template v-else-if="art === 'bag-backpack'">
        <rect x="28" y="32" width="44" height="54" rx="10" />
        <path d="M38 32 Q38 16 50 16 Q62 16 62 32" fill="none" :stroke="color" stroke-width="5" />
        <rect x="40" y="58" width="20" height="14" rx="3" fill="rgba(255,255,255,0.25)" stroke="none" />
      </template>

      <!-- 耳机 -->
      <template v-else-if="art === 'audio-earbuds'">
        <circle cx="34" cy="44" r="11" />
        <rect x="30" y="50" width="8" height="28" rx="4" />
        <circle cx="66" cy="44" r="11" />
        <rect x="62" y="50" width="8" height="28" rx="4" />
      </template>
      <template v-else-if="art === 'audio-headphones'">
        <path d="M20 58 Q20 18 50 18 Q80 18 80 58" fill="none" :stroke="color" stroke-width="9" />
        <rect x="12" y="50" width="18" height="30" rx="7" />
        <rect x="70" y="50" width="18" height="30" rx="7" />
      </template>
      <template v-else-if="art === 'audio-clip'">
        <circle cx="34" cy="56" r="9" />
        <path d="M34 48 Q34 26 52 30" fill="none" :stroke="color" stroke-width="6" />
        <circle cx="66" cy="56" r="9" />
        <path d="M66 48 Q66 26 48 30" fill="none" :stroke="color" stroke-width="6" />
      </template>

      <!-- 兜底 -->
      <template v-else>
        <circle cx="50" cy="50" r="30" />
      </template>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { asset } from '../utils'

const props = defineProps({
  art: { type: String, default: 'top-tee' },
  color: { type: String, default: '#d9c3a5' },
  size: { type: Number, default: 72 },
  label: { type: String, default: '单品图' },
  imageId: { type: [Number, String], default: 0 }
})

// 优先使用自由图库的实物图；没有对应图片时回退到矢量图
const imageSrc = computed(() => {
  if (!props.imageId) return ''
  const ext = Number(props.imageId) === 2 ? 'png' : 'jpg'
  return asset(`images/wardrobe/${props.imageId}.${ext}`)
})
</script>

<style scoped>
.wardrobe-visual {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 12px;
  background: #f7f2ea;
  flex: none;
}

.wardrobe-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
