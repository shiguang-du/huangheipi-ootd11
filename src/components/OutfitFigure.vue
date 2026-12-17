<template>
  <div class="figure-wrap">
    <svg viewBox="0 0 300 470" class="figure" role="img" aria-label="所选单品的上身效果示意图">
      <defs>
        <radialGradient id="figBg" cx="50%" cy="34%" r="76%">
          <stop offset="0%" stop-color="#fffdf8" />
          <stop offset="100%" stop-color="#f0e6d6" />
        </radialGradient>
        <linearGradient id="figFace" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" :stop-color="shade(skin, 0.2)" />
          <stop offset="60%" :stop-color="skin" />
          <stop offset="100%" :stop-color="shade(skin, -0.14)" />
        </linearGradient>
        <linearGradient id="figHair" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" :stop-color="shade(hair, 0.28)" />
          <stop offset="100%" :stop-color="hair" />
        </linearGradient>
        <linearGradient id="figTop" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" :stop-color="shade(topColor, 0.2)" />
          <stop offset="100%" :stop-color="shade(topColor, -0.14)" />
        </linearGradient>
        <linearGradient id="figBottom" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" :stop-color="shade(bottomColor, 0.16)" />
          <stop offset="100%" :stop-color="shade(bottomColor, -0.16)" />
        </linearGradient>
        <linearGradient id="figOuter" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" :stop-color="shade(outerColor, 0.18)" />
          <stop offset="100%" :stop-color="shade(outerColor, -0.18)" />
        </linearGradient>
        <linearGradient id="figShoe" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" :stop-color="shade(shoesColor, 0.18)" />
          <stop offset="100%" :stop-color="shade(shoesColor, -0.16)" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="284" height="454" rx="22" fill="url(#figBg)" />
      <!-- 背景装饰：柔和光晕与枝叶 -->
      <circle cx="150" cy="182" r="104" fill="#ffffff" opacity="0.5" />
      <path d="M40 92 Q56 66 82 70 M44 108 Q52 132 74 138" fill="none" stroke="#d9c7ac" stroke-width="2" opacity="0.45" stroke-linecap="round" />
      <path d="M262 118 Q246 96 224 100 M258 136 Q250 156 232 160" fill="none" stroke="#d9c7ac" stroke-width="2" opacity="0.45" stroke-linecap="round" />
      <ellipse cx="150" cy="438" rx="86" ry="9" fill="#d8c8b2" opacity="0.5" />

      <g class="figure-layer">
        <!-- 后层头发：柔顺长发 -->
        <path d="M108 106 C102 52 126 34 150 34 C174 34 198 52 192 106 L196 176 C190 186 178 186 176 172 L174 108 C170 76 130 76 126 108 L124 172 C122 186 110 186 104 176 Z" fill="url(#figHair)" />
        <!-- 脖子与锁骨 -->
        <path d="M140 118 L160 118 L162 148 Q150 156 138 148 Z" :fill="shade(skin, -0.12)" />
        <path d="M138 146 Q150 152 162 146" fill="none" :stroke="shade(skin, -0.22)" stroke-width="1.4" opacity="0.6" />
        <!-- 耳朵 -->
        <ellipse cx="121" cy="94" rx="5.5" ry="8.5" :fill="skin" />
        <ellipse cx="179" cy="94" rx="5.5" ry="8.5" :fill="skin" />
        <!-- 脸 -->
        <path d="M150 50 C131 50 120 65 120 86 C120 109 133 126 150 132 C167 126 180 109 180 86 C180 65 169 50 150 50 Z" fill="url(#figFace)" />
        <!-- 刘海：偏分层次 -->
        <path d="M119 86 C116 58 132 42 150 42 C170 42 185 58 181 86 C176 70 166 62 152 62 C140 62 130 68 119 86 Z" fill="url(#figHair)" />
        <path d="M150 42 C146 56 138 66 132 74" fill="none" :stroke="shade(hair, 0.32)" stroke-width="2.2" opacity="0.5" stroke-linecap="round" />
        <path d="M158 44 C164 58 170 66 174 74" fill="none" :stroke="shade(hair, 0.22)" stroke-width="1.6" opacity="0.4" stroke-linecap="round" />
        <!-- 眉毛 -->
        <path d="M131 82 Q137 78 143 82" fill="none" :stroke="shade(hair, 0.12)" stroke-width="2.2" stroke-linecap="round" />
        <path d="M157 82 Q163 78 169 82" fill="none" :stroke="shade(hair, 0.12)" stroke-width="2.2" stroke-linecap="round" />
        <!-- 眼睛：带睫毛与高光 -->
        <path d="M130 94 Q136 88 143 94 Q136 100 130 94 Z" fill="#fffaf4" />
        <path d="M157 94 Q164 88 170 94 Q164 100 157 94 Z" fill="#fffaf4" />
        <circle cx="136.5" cy="94" r="3.4" fill="#4a3128" />
        <circle cx="163.5" cy="94" r="3.4" fill="#4a3128" />
        <circle cx="137.8" cy="92.8" r="1.2" fill="#ffffff" />
        <circle cx="164.8" cy="92.8" r="1.2" fill="#ffffff" />
        <path d="M130 93 Q136 87 143 93" fill="none" stroke="#4a3128" stroke-width="1" stroke-linecap="round" />
        <path d="M157 93 Q164 87 170 93" fill="none" stroke="#4a3128" stroke-width="1" stroke-linecap="round" />
        <!-- 鼻子与微笑 -->
        <path d="M149 98 Q150 104 152 104" fill="none" :stroke="shade(skin, -0.26)" stroke-width="1.3" stroke-linecap="round" />
        <path d="M144 113 Q150 119 156 113" fill="none" stroke="#a8584c" stroke-width="1.9" stroke-linecap="round" />
        <path d="M146 116 Q150 118 154 116" fill="none" stroke="#c27260" stroke-width="1" stroke-linecap="round" opacity="0.7" />
        <!-- 腮红 -->
        <ellipse cx="130" cy="105" rx="7" ry="3.6" fill="#d9856f" opacity="0.24" />
        <ellipse cx="170" cy="105" rx="7" ry="3.6" fill="#d9856f" opacity="0.24" />

        <!-- 手臂 -->
        <path d="M124 150 L113 242 Q111 251 119 253 L127 251 L134 156 Z" :fill="shade(skin, -0.05)" />
        <path d="M176 150 L187 242 Q189 251 181 253 L173 251 L166 156 Z" :fill="shade(skin, -0.05)" />
        <!-- 腿（先画，由下装盖住上段） -->
        <path d="M128 248 L146 248 L144 420 L130 420 Z" :fill="shade(skin, -0.04)" />
        <path d="M154 248 L172 248 L170 420 L156 420 Z" :fill="shade(skin, -0.04)" />
        <path d="M130 300 L143 300" :stroke="shade(skin, -0.12)" stroke-width="1" opacity="0.5" />

        <!-- 外套（在里层上衣之外） -->
        <template v-if="outer">
          <path d="M124 144 Q150 136 176 144 L185 158 L181 254 Q150 262 119 254 L115 158 Z" fill="url(#figOuter)" />
          <path d="M124 146 Q150 160 139 252 L124 252 L115 158 Z" :fill="shade(outerColor, -0.18)" opacity="0.8" />
          <path d="M176 146 Q150 160 161 252 L176 252 L185 158 Z" :fill="shade(outerColor, -0.18)" opacity="0.8" />
          <path d="M150 158 L150 254" stroke="rgba(255,255,255,0.24)" stroke-width="1.8" />
          <path d="M128 152 L113 246 L123 248 L134 156 Z" fill="url(#figOuter)" />
          <path d="M172 152 L187 246 L177 248 L166 156 Z" fill="url(#figOuter)" />
          <path d="M148 156 L136 202 L144 204 L152 160 Z" :fill="shade(outerColor, -0.2)" />
          <path d="M152 156 L164 202 L156 204 L148 160 Z" :fill="shade(outerColor, -0.2)" />
          <circle cx="144" cy="196" r="1.6" :fill="shade(outerColor, 0.5)" />
          <circle cx="156" cy="196" r="1.6" :fill="shade(outerColor, 0.5)" />
        </template>

        <!-- 上衣 -->
        <path d="M126 146 Q150 138 174 146 L181 158 L177 250 Q150 258 123 250 L119 158 Z" fill="url(#figTop)" />
        <!-- 领口 -->
        <path d="M136 146 Q150 162 164 146 Q150 152 136 146 Z" :fill="shade(skin, -0.06)" />
        <template v-if="isArt(top, 'tee', 't-shirt', 'tshirt', 'sweat')">
          <path d="M126 148 L108 162 L104 208 L120 212 L124 160 Z" fill="url(#figTop)" />
          <path d="M174 148 L192 162 L196 208 L180 212 L176 160 Z" fill="url(#figTop)" />
        </template>
        <template v-else-if="isArt(top, 'shirt', 'knit', 'blouse')">
          <path d="M126 148 L110 160 L104 240 L122 242 L126 158 Z" fill="url(#figTop)" />
          <path d="M174 148 L190 160 L196 240 L178 242 L174 158 Z" fill="url(#figTop)" />
          <path d="M150 156 L150 248" stroke="rgba(255,255,255,0.24)" stroke-width="1.6" />
          <path d="M138 150 Q150 160 162 150" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
        </template>
        <template v-else-if="isArt(top, 'hoodie')">
          <path d="M126 148 L106 164 L100 228 L118 232 L124 162 Z" fill="url(#figTop)" />
          <path d="M174 148 L194 164 L200 228 L182 232 L176 162 Z" fill="url(#figTop)" />
          <path d="M134 140 Q150 126 166 140 Q150 152 134 140 Z" :fill="shade(topColor, -0.18)" />
          <path d="M144 148 L144 174 M156 148 L156 174" stroke="#f6eee2" stroke-width="1.5" stroke-linecap="round" />
          <path d="M132 242 Q150 248 168 242" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.4" />
        </template>
        <template v-else>
          <path d="M126 148 L110 162 L106 234 L122 236 L126 160 Z" fill="url(#figTop)" />
          <path d="M174 148 L190 162 L194 234 L178 236 L174 160 Z" fill="url(#figTop)" />
        </template>
        <path d="M123 244 Q150 252 177 244 L177 250 Q150 258 123 250 Z" :fill="shade(topColor, -0.2)" opacity="0.4" />
        <circle cx="118" cy="251" r="6.5" :fill="shade(skin, -0.03)" />
        <circle cx="182" cy="251" r="6.5" :fill="shade(skin, -0.03)" />

        <!-- 下装 -->
        <template v-if="bottom">
          <template v-if="isArt(bottom, 'skirt')">
            <path d="M120 244 L180 244 L206 334 Q150 348 94 334 Z" fill="url(#figBottom)" />
            <path d="M132 248 L120 332 M150 248 L150 338 M168 248 L180 332" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" />
            <path d="M120 244 L180 244" stroke="rgba(255,255,255,0.3)" stroke-width="2.4" />
          </template>
          <template v-else-if="isArt(bottom, 'shorts')">
            <path d="M120 244 L180 244 L178 310 L154 310 L150 278 L146 310 L122 310 Z" fill="url(#figBottom)" />
            <path d="M150 248 L150 278" stroke="rgba(0,0,0,0.1)" stroke-width="1.6" />
          </template>
          <template v-else>
            <rect x="118" y="242" width="64" height="16" rx="5" :fill="shade(bottomColor, -0.12)" />
            <path d="M120 254 L148 254 L145 406 L124 406 Z" fill="url(#figBottom)" />
            <path d="M152 254 L180 254 L176 406 L155 406 Z" fill="url(#figBottom)" />
            <path d="M134 260 L132 398 M166 260 L168 398" stroke="rgba(255,255,255,0.14)" stroke-width="1.6" fill="none" />
            <path d="M126 262 Q136 266 146 262 M154 262 Q164 266 174 262" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1.2" />
          </template>
        </template>
        <template v-else>
          <rect x="118" y="242" width="64" height="14" rx="5" fill="#d9cbb8" />
          <path d="M124 252 L148 252 L146 402 L126 402 Z" fill="#e2d6c4" />
          <path d="M152 252 L176 252 L174 402 L154 402 Z" fill="#e2d6c4" />
        </template>

        <!-- 鞋 -->
        <template v-if="shoes">
          <path d="M122 414 Q138 408 148 418 L150 430 Q138 438 114 434 Q110 424 122 414 Z" fill="url(#figShoe)" />
          <path d="M178 414 Q162 408 152 418 L150 430 Q162 438 186 434 Q190 424 178 414 Z" fill="url(#figShoe)" />
          <path d="M114 432 Q134 439 148 432 M152 432 Q166 439 186 432" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="2" />
          <path d="M126 418 L138 423 M174 418 L162 423" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.4" />
        </template>
        <template v-else>
          <path d="M122 414 Q138 408 148 418 L150 430 Q138 438 114 434 Q110 424 122 414 Z" fill="#f0e8dc" />
          <path d="M178 414 Q162 408 152 418 L150 430 Q162 438 186 434 Q190 424 178 414 Z" fill="#f0e8dc" />
        </template>

        <!-- 配饰 -->
        <template v-if="accessory">
          <template v-if="isArt(accessory, 'earring')">
            <circle cx="120" cy="100" r="3.2" :fill="accessoryColor" />
            <circle cx="180" cy="100" r="3.2" :fill="accessoryColor" />
            <path d="M120 103 L120 110 M180 103 L180 110" :stroke="accessoryColor" stroke-width="1.4" />
          </template>
          <template v-else-if="isArt(accessory, 'necklace')">
            <path d="M134 148 Q150 172 166 148" fill="none" :stroke="accessoryColor" stroke-width="2" />
            <circle cx="150" cy="170" r="4" :fill="accessoryColor" />
            <circle cx="150" cy="170" r="1.6" fill="#ffffff" opacity="0.6" />
          </template>
          <template v-else-if="isArt(accessory, 'cap', 'hat')">
            <path d="M118 72 Q150 42 182 72 L180 80 Q150 68 120 80 Z" :fill="accessoryColor" />
            <path d="M178 78 Q200 78 206 86 L178 88 Z" :fill="shade(accessoryColor, -0.16)" />
            <path d="M132 60 Q150 50 168 60" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" />
          </template>
          <template v-else-if="isArt(accessory, 'hairclip')">
            <rect x="166" y="60" width="16" height="6" rx="3" :fill="accessoryColor" transform="rotate(18 174 63)" />
          </template>
          <template v-else>
            <circle cx="150" cy="164" r="4.5" :fill="accessoryColor" />
          </template>
        </template>

        <!-- 包 -->
        <template v-if="bag">
          <path d="M118 158 Q156 190 186 258" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="4" />
          <rect x="170" y="256" width="44" height="48" rx="10" :fill="bagColor" />
          <path d="M180 256 Q192 238 204 256" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="3" />
          <rect x="186" y="272" width="12" height="4" rx="2" :fill="shade(bagColor, 0.4)" />
        </template>

        <!-- 耳机 -->
        <template v-if="audio">
          <template v-if="isArt(audio, 'headphone', 'headphones')">
            <path d="M114 94 Q150 38 186 94" fill="none" :stroke="audioColor" stroke-width="7" stroke-linecap="round" />
            <rect x="107" y="86" width="14" height="28" rx="7" :fill="audioColor" />
            <rect x="179" y="86" width="14" height="28" rx="7" :fill="audioColor" />
            <rect x="111" y="90" width="6" height="20" rx="3" :fill="shade(audioColor, -0.2)" />
            <rect x="183" y="90" width="6" height="20" rx="3" :fill="shade(audioColor, -0.2)" />
          </template>
          <template v-else>
            <circle cx="120" cy="95" r="4.5" :fill="audioColor" />
            <circle cx="180" cy="95" r="4.5" :fill="audioColor" />
            <path d="M124 98 Q150 114 176 98" fill="none" :stroke="audioColor" stroke-width="1.8" opacity="0.6" />
          </template>
        </template>
      </g>
    </svg>
    <p class="figure-caption">上身效果示意 · 颜色随所选单品实物图变化</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { figureColor } from '../data/wardrobe-palette'

const props = defineProps({
  selected: { type: Object, default: () => ({}) }
})

const skin = '#c78e63'
const hair = '#3a2a22'

const top = computed(() => props.selected.top || null)
const bottom = computed(() => props.selected.bottom || null)
const outer = computed(() => props.selected.outer || null)
const shoes = computed(() => props.selected.shoes || null)
const accessory = computed(() => props.selected.accessory || null)
const bag = computed(() => props.selected.bag || null)
const audio = computed(() => props.selected.audio || null)

const topColor = computed(() => figureColor(top.value, '#cbb9a3'))
const bottomColor = computed(() => figureColor(bottom.value, '#8e8577'))
const outerColor = computed(() => figureColor(outer.value, '#a08b72'))
const shoesColor = computed(() => figureColor(shoes.value, '#efe8dc'))
const accessoryColor = computed(() => figureColor(accessory.value, '#c9a24a'))
const bagColor = computed(() => figureColor(bag.value, '#4a4038'))
const audioColor = computed(() => figureColor(audio.value, '#e6e2da'))

function isArt(item, ...words) {
  const art = String(item?.art || '').toLowerCase()
  return words.some((word) => art.includes(word))
}

function shade(hex, amount) {
  const s = String(hex || '').replace('#', '')
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return hex
  const num = parseInt(s, 16)
  const channel = (shift) => {
    const v = (num >> shift) & 255
    return Math.max(0, Math.min(255, Math.round(v + (amount >= 0 ? (255 - v) * amount : v * amount))))
  }
  return '#' + [channel(16), channel(8), channel(0)].map((v) => v.toString(16).padStart(2, '0')).join('')
}
</script>

<style scoped>
.figure-wrap { text-align: center; }
.figure { width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; }
.figure-layer path, .figure-layer rect, .figure-layer circle, .figure-layer ellipse { transition: fill 0.25s ease, stroke 0.25s ease; }
.figure-caption { margin: 4px 0 0; font-size: 11px; color: var(--muted); letter-spacing: 0.02em; }
</style>
