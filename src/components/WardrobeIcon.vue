<template>
  <div class="wardrobe-visual" :style="{ width: size + 'px', height: size + 'px' }">
    <svg :width="size" :height="size" viewBox="0 0 100 100" role="img" :aria-label="label">
      <defs>
        <linearGradient :id="uid + '-body'" x1="18%" y1="8%" x2="86%" y2="94%">
          <stop offset="0%" :stop-color="light" />
          <stop offset="52%" :stop-color="color" />
          <stop offset="100%" :stop-color="dark" />
        </linearGradient>
        <linearGradient :id="uid + '-metal'" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#8c8c92" />
          <stop offset="45%" stop-color="#e8e8ec" />
          <stop offset="100%" stop-color="#7c7c82" />
        </linearGradient>
      </defs>

      <!-- 无背景板：物体直接浮在卡片统一背景上 -->
      <g :fill="`url(#${uid}-body)`" stroke="rgba(0,0,0,0.16)" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">
        <!-- ===== 上衣 ===== -->
        <template v-if="art === 'top-tee'">
          <path d="M30 24 L40 18 Q50 28 60 18 L70 24 L82 34 L74 45 L68 39 L68 82 L32 82 L32 39 L26 45 L18 34 Z" />
          <path d="M40 18 Q50 28 60 18" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="2" />
          <path d="M50 29 L50 80" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1" />
        </template>
        <template v-else-if="art === 'top-knit'">
          <path d="M30 22 Q50 32 70 22 L82 32 L88 56 L78 60 L72 44 L72 84 L28 84 L28 44 L22 60 L12 56 L18 32 Z" />
          <path d="M40 22 L50 36 L60 22" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2.2" />
          <path d="M30 78 L70 78 M30 82 L70 82" fill="none" stroke="rgba(0,0,0,0.14)" stroke-width="1" />
        </template>
        <template v-else-if="art === 'top-hoodie'">
          <path d="M34 24 Q50 32 66 24 L82 34 L88 58 L78 62 L72 46 L72 84 L28 84 L28 46 L22 62 L12 58 L18 34 Z" />
          <path d="M35 22 Q35 8 50 8 Q65 8 65 22 Q50 30 35 22 Z" :fill="dark" />
          <path d="M40 22 Q50 27 60 22" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.6" />
          <path d="M44 30 L44 44 M56 30 L56 44" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="1.4" />
          <rect x="36" y="64" width="28" height="16" rx="3" fill="rgba(0,0,0,0.1)" stroke="none" />
        </template>
        <template v-else-if="art === 'top-shirt'">
          <path d="M30 22 L40 17 Q50 27 60 17 L70 22 L82 32 L74 44 L68 38 L68 84 L32 84 L32 38 L26 44 L18 32 Z" />
          <path d="M40 17 L50 30 L60 17 L55 15 L50 23 L45 15 Z" fill="rgba(255,255,255,0.55)" stroke="none" />
          <path d="M50 30 L50 82" fill="none" stroke="rgba(0,0,0,0.16)" stroke-width="1" />
          <circle cx="50" cy="46" r="1.2" fill="rgba(0,0,0,0.25)" stroke="none" />
          <circle cx="50" cy="62" r="1.2" fill="rgba(0,0,0,0.25)" stroke="none" />
          <circle cx="50" cy="76" r="1.2" fill="rgba(0,0,0,0.25)" stroke="none" />
        </template>
        <template v-else-if="art === 'top-tank'">
          <path d="M38 20 L44 18 Q50 28 56 18 L62 20 L67 84 L33 84 Z" />
          <path d="M38 20 Q44 31 48 31 M62 20 Q56 31 52 31" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.8" />
        </template>
        <template v-else-if="art === 'top-turtleneck'">
          <rect x="41" y="10" width="18" height="16" rx="5" />
          <path d="M41 15 L59 15" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.4" />
          <path d="M31 24 Q50 32 69 24 L82 34 L88 58 L78 62 L72 46 L72 84 L28 84 L28 46 L22 62 L12 58 L18 34 Z" />
        </template>

        <!-- ===== 下装 ===== -->
        <!-- 工装裤：宽松裤腿 + 两个大立体口袋 + 束脚 -->
        <template v-else-if="art === 'bottom-cargo'">
          <path d="M28 16 L72 16 L76 84 L57 84 L50 46 L43 84 L24 84 Z" />
          <rect x="28" y="16" width="44" height="7" rx="1.5" :fill="dark" stroke="none" opacity="0.55" />
          <rect x="24" y="46" width="15" height="19" rx="2" :fill="dark" stroke="none" opacity="0.5" />
          <rect x="61" y="46" width="15" height="19" rx="2" :fill="dark" stroke="none" opacity="0.5" />
          <path d="M24 46 L39 46 L61 46 L76 46" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" />
          <path d="M26 52 L37 52 M63 52 L74 52" fill="none" stroke="rgba(0,0,0,0.2)" stroke-width="1.2" />
          <path d="M25 75 L42 75 M58 75 L75 75" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="2" />
          <path d="M34 26 L32 72 M66 26 L68 72" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.4" />
        </template>
        <!-- 牛仔裤：修身后小脚 + 门襟 + 斜袋明线 -->
        <template v-else-if="art === 'bottom-jeans'">
          <path d="M32 16 L68 16 L66 86 L54 86 L50 50 L46 86 L34 86 Z" />
          <rect x="32" y="16" width="36" height="6" rx="1.5" :fill="dark" stroke="none" opacity="0.6" />
          <circle cx="50" cy="19" r="1.3" :fill="light" stroke="none" />
          <path d="M50 22 L50 46" fill="none" stroke="rgba(0,0,0,0.28)" stroke-width="1.2" />
          <path d="M33 24 Q39 34 44 36 M67 24 Q61 34 56 36" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="1.3" stroke-dasharray="2.5 2" />
          <path d="M36 28 L38 84 M64 28 L62 84" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="1.2" stroke-dasharray="3 2" />
          <path d="M36 58 L36 72 L43 72 L43 58 M64 58 L64 72 L57 72 L57 58" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.1" />
        </template>
        <!-- 直筒裤：简洁垂直裤腿 -->
        <template v-else-if="art === 'bottom-pants'">
          <path d="M32 16 L68 16 L69 86 L55 86 L50 48 L45 86 L31 86 Z" />
          <rect x="32" y="16" width="36" height="7" rx="1.5" :fill="dark" stroke="none" opacity="0.55" />
          <path d="M38 26 L36 84 M62 26 L64 84" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.6" />
          <path d="M50 48 L50 84" fill="none" stroke="rgba(0,0,0,0.14)" stroke-width="1" />
        </template>
        <template v-else-if="art === 'bottom-skirt'">
          <path d="M36 18 L64 18 L84 82 Q50 90 16 82 Z" />
          <rect x="36" y="18" width="28" height="6" rx="1.5" :fill="dark" stroke="none" opacity="0.55" />
          <path d="M44 25 L34 84 M50 25 L50 86 M56 25 L66 84" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="1.6" />
        </template>
        <template v-else-if="art === 'bottom-shorts'">
          <path d="M32 18 L68 18 L70 58 L54 58 L50 38 L46 58 L30 58 Z" />
          <rect x="32" y="18" width="36" height="6" rx="1.5" :fill="dark" stroke="none" opacity="0.55" />
          <path d="M30 54 L46 54 M54 54 L70 54" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.6" />
        </template>

        <!-- ===== 外套 ===== -->
        <template v-else-if="art === 'outer-jacket' || art === 'outer-coat' || art === 'outer-vest' || art === 'outer-shirt'">
          <!-- 马甲：无袖、V 领 -->
          <template v-if="art === 'outer-vest'">
            <path d="M36 20 L44 16 L50 32 L56 16 L64 20 L70 34 L70 88 L30 88 L30 34 Z" />
            <path d="M44 16 L50 42 L56 16" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.8" />
            <path d="M50 42 L50 86" fill="none" stroke="rgba(0,0,0,0.2)" stroke-width="1" />
            <circle cx="46" cy="56" r="1.2" fill="rgba(0,0,0,0.28)" stroke="none" />
            <circle cx="54" cy="56" r="1.2" fill="rgba(0,0,0,0.28)" stroke="none" />
          </template>
          <!-- 呢子大衣：长款过膝 + 大翻领 + 双排扣 + 腰带 -->
          <template v-else-if="art === 'outer-coat'">
            <path d="M34 16 L44 12 L50 26 L56 12 L66 16 L84 28 L90 58 L80 62 L74 46 L76 94 L24 94 L26 46 L20 62 L10 58 L16 28 Z" />
            <path d="M44 12 L50 30 L36 22 Z M56 12 L50 30 L64 22 Z" fill="rgba(255,255,255,0.3)" stroke="none" />
            <path d="M50 30 L50 92" fill="none" stroke="rgba(0,0,0,0.2)" stroke-width="1" />
            <path d="M26 62 L74 62" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="2.4" />
            <circle cx="43" cy="46" r="1.4" fill="rgba(0,0,0,0.32)" stroke="none" />
            <circle cx="57" cy="46" r="1.4" fill="rgba(0,0,0,0.32)" stroke="none" />
            <circle cx="43" cy="76" r="1.4" fill="rgba(0,0,0,0.32)" stroke="none" />
            <circle cx="57" cy="76" r="1.4" fill="rgba(0,0,0,0.32)" stroke="none" />
          </template>
          <!-- 防晒衬衫：轻薄长款、窄翻领、敞开 -->
          <template v-else-if="art === 'outer-shirt'">
            <path d="M34 20 L44 16 L50 28 L56 16 L66 20 L80 30 L84 66 L74 68 L72 48 L72 88 L28 88 L28 48 L26 68 L16 66 L20 30 Z" />
            <path d="M44 16 L50 30 L40 23 Z M56 16 L50 30 L60 23 Z" fill="rgba(255,255,255,0.4)" stroke="none" />
            <path d="M50 30 L50 86" fill="none" stroke="rgba(0,0,0,0.16)" stroke-width="1" />
            <path d="M34 34 L32 84 M66 34 L68 84" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
          </template>
          <!-- 牛仔夹克：短款 + 翻领 + 胸袋 + 明线 -->
          <template v-else>
            <path d="M34 20 L44 16 L50 28 L56 16 L66 20 L82 30 L88 56 L78 60 L72 46 L72 72 L54 72 L50 48 L46 72 L28 72 L28 46 L22 60 L12 56 L18 30 Z" />
            <path d="M44 16 L50 30 L40 23 Z M56 16 L50 30 L60 23 Z" fill="rgba(255,255,255,0.35)" stroke="none" />
            <path d="M50 30 L50 70" fill="none" stroke="rgba(0,0,0,0.2)" stroke-width="1" />
            <path d="M32 36 L42 36 L42 49 L33 49 Z M58 36 L68 36 L67 49 L58 49 Z" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2" stroke-dasharray="2.5 2" />
            <circle cx="50" cy="42" r="1.3" :fill="light" stroke="none" />
            <circle cx="50" cy="58" r="1.3" :fill="light" stroke="none" />
          </template>
        </template>

        <!-- ===== 鞋履 ===== -->
        <template v-else-if="art === 'shoes-canvas' || art === 'shoes-sneaker'">
          <path d="M16 62 L36 62 L44 72 L78 72 Q84 72 84 80 L84 86 L16 86 Q12 86 12 80 L12 68 Q12 62 16 62 Z" />
          <path d="M12 82 L84 82 L84 86 L12 86 Z" fill="rgba(255,255,255,0.55)" stroke="none" />
          <path d="M36 66 L46 74 M44 64 L54 72" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="1.4" />
          <path d="M14 74 Q20 64 30 64" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.4" />
        </template>
        <template v-else-if="art === 'shoes-boots'">
          <path d="M32 20 L56 20 L58 66 L76 72 Q82 74 82 82 L82 88 L28 88 Z" />
          <path d="M28 84 L82 84 L82 88 L28 88 Z" fill="rgba(0,0,0,0.24)" stroke="none" />
          <path d="M32 24 L56 24" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.4" />
        </template>

        <!-- ===== 配饰 ===== -->
        <template v-else-if="art === 'acc-earrings'">
          <circle cx="32" cy="44" r="10" fill="none" :stroke="color" stroke-width="5" />
          <circle cx="68" cy="44" r="10" fill="none" :stroke="color" stroke-width="5" />
          <circle cx="29" cy="41" r="2.2" fill="rgba(255,255,255,0.85)" stroke="none" />
          <circle cx="65" cy="41" r="2.2" fill="rgba(255,255,255,0.85)" stroke="none" />
        </template>
        <template v-else-if="art === 'acc-necklace'">
          <path d="M18 28 Q50 76 82 28" fill="none" :stroke="color" stroke-width="4" />
          <circle cx="50" cy="66" r="6" />
          <circle cx="48" cy="64" r="1.8" fill="rgba(255,255,255,0.8)" stroke="none" />
        </template>
        <template v-else-if="art === 'acc-cap'">
          <path d="M22 58 Q22 26 50 26 Q78 26 78 58 Z" />
          <path d="M20 56 L84 56 L92 68 L18 68 Z" />
          <path d="M30 40 Q50 32 70 40" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.6" />
        </template>
        <template v-else-if="art === 'acc-hat'">
          <ellipse cx="50" cy="70" rx="40" ry="10" />
          <path d="M32 68 Q32 28 50 28 Q68 28 68 68 Z" />
          <path d="M32 56 L68 56" fill="none" stroke="rgba(0,0,0,0.2)" stroke-width="3" />
        </template>
        <template v-else-if="art === 'acc-hairclip'">
          <g transform="rotate(-16 50 50)">
            <rect x="16" y="44" width="68" height="12" rx="6" />
            <path d="M24 50 L76 50" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" />
          </g>
        </template>

        <!-- ===== 包袋 ===== -->
        <template v-else-if="art === 'bag-tote'">
          <path d="M26 40 L74 40 L80 88 L20 88 Z" />
          <path d="M38 40 Q38 18 50 18 Q62 18 62 40" fill="none" :stroke="color" stroke-width="5" />
          <path d="M30 46 L70 46" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" />
        </template>
        <template v-else-if="art === 'bag-backpack'">
          <rect x="28" y="32" width="44" height="54" rx="10" />
          <path d="M38 32 Q38 16 50 16 Q62 16 62 32" fill="none" :stroke="color" stroke-width="5" />
          <rect x="40" y="58" width="20" height="14" rx="3" fill="rgba(255,255,255,0.22)" stroke="none" />
        </template>

        <!-- ===== 耳机 ===== -->
        <template v-else-if="art === 'audio-earbuds'">
          <circle cx="34" cy="44" r="11" />
          <rect x="30" y="50" width="8" height="28" rx="4" />
          <circle cx="66" cy="44" r="11" />
          <rect x="62" y="50" width="8" height="28" rx="4" />
          <circle cx="31" cy="41" r="2.4" fill="rgba(255,255,255,0.8)" stroke="none" />
          <circle cx="63" cy="41" r="2.4" fill="rgba(255,255,255,0.8)" stroke="none" />
        </template>
        <template v-else-if="art === 'audio-headphones'">
          <path d="M20 58 Q20 18 50 18 Q80 18 80 58" fill="none" :stroke="color" stroke-width="9" />
          <rect x="12" y="50" width="18" height="30" rx="7" />
          <rect x="70" y="50" width="18" height="30" rx="7" />
          <rect x="15" y="54" width="5" height="22" rx="2.5" fill="rgba(255,255,255,0.3)" stroke="none" />
        </template>
        <template v-else-if="art === 'audio-clip'">
          <circle cx="34" cy="56" r="9" />
          <path d="M34 48 Q34 26 52 30" fill="none" :stroke="color" stroke-width="6" />
          <circle cx="66" cy="56" r="9" />
          <path d="M66 48 Q66 26 48 30" fill="none" :stroke="color" stroke-width="6" />
        </template>

        <!-- ===== 美妆好物（口红 / 粉底 / 隔离 / 眉笔） ===== -->
        <template v-else-if="art === 'lipstick'">
          <!-- 膏体 -->
          <path d="M42 24 L58 20 L58 48 L42 48 Z" />
          <path d="M45 28 L45 45" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" />
          <!-- 金属中环 -->
          <rect x="40" y="48" width="20" height="6" rx="1" :fill="`url(#${uid}-metal)`" stroke="rgba(0,0,0,0.15)" stroke-width="0.8" />
          <!-- 管身 -->
          <rect x="41" y="54" width="18" height="30" rx="3" :fill="dark" />
          <path d="M44 58 L44 82" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" />
        </template>
        <template v-else-if="art === 'foundation'">
          <path d="M36 36 L64 36 L66 84 Q50 88 34 84 Z" />
          <rect x="45" y="24" width="10" height="12" rx="1.5" :fill="`url(#${uid}-metal)`" />
          <rect x="50" y="17" width="15" height="7" rx="2" :fill="`url(#${uid}-metal)`" />
          <rect x="39" y="54" width="22" height="18" rx="2" fill="rgba(255,255,255,0.62)" stroke="none" />
          <path d="M37 44 L63 44" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.4" />
        </template>
        <template v-else-if="art === 'primer'">
          <path d="M38 30 L62 30 L58 84 Q50 88 42 84 Z" />
          <rect x="42" y="18" width="16" height="12" rx="2" :fill="dark" />
          <rect x="41" y="52" width="18" height="16" rx="2" fill="rgba(255,255,255,0.55)" stroke="none" />
          <path d="M41 34 L43 78" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.6" />
        </template>
        <template v-else-if="art === 'brow'">
          <path d="M46 34 L50 15 L54 34 Z" />
          <rect x="46" y="34" width="8" height="34" rx="1.5" />
          <rect x="44" y="68" width="12" height="20" rx="2" :fill="dark" />
          <path d="M48 38 L48 66" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.4" />
        </template>

        <!-- ===== 兜底 ===== -->
        <template v-else>
          <circle cx="50" cy="50" r="30" />
        </template>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { computed, getCurrentInstance } from 'vue'

const props = defineProps({
  art: { type: String, default: 'top-tee' },
  color: { type: String, default: '#d9c3a5' },
  size: { type: Number, default: 72 },
  label: { type: String, default: '单品图' },
  imageId: { type: [Number, String], default: 0 }
})

// 每个实例唯一前缀，避免多个实例共享渐变 id 导致颜色串味
const uid = computed(() => 'wi' + (getCurrentInstance()?.uid || Math.floor(Math.random() * 100000)))

function shade(hex, amount) {
  const s = String(hex || '').replace('#', '')
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return hex
  const num = parseInt(s, 16)
  const ch = (shift) => {
    const v = (num >> shift) & 255
    return Math.max(0, Math.min(255, Math.round(v + (amount >= 0 ? (255 - v) * amount : v * amount))))
  }
  return '#' + [ch(16), ch(8), ch(0)].map((v) => v.toString(16).padStart(2, '0')).join('')
}

const light = computed(() => shade(props.color, 0.26))
const dark = computed(() => shade(props.color, -0.24))
</script>

<style scoped>
.wardrobe-visual {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}
</style>
