<template>
  <div class="figure-wrap">
    <svg viewBox="0 0 300 470" class="figure" role="img" aria-label="所选单品的上身效果示意图">
      <defs>
        <radialGradient id="figBg" cx="50%" cy="36%" r="74%">
          <stop offset="0%" stop-color="#fdf9f2" />
          <stop offset="100%" stop-color="#efe4d3" />
        </radialGradient>
        <linearGradient id="figFace" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" :stop-color="shade(skin, 0.18)" />
          <stop offset="62%" :stop-color="skin" />
          <stop offset="100%" :stop-color="shade(skin, -0.16)" />
        </linearGradient>
        <linearGradient id="figHair" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" :stop-color="shade(hair, 0.26)" />
          <stop offset="100%" :stop-color="hair" />
        </linearGradient>
        <linearGradient id="figTop" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" :stop-color="shade(topColor, 0.16)" />
          <stop offset="100%" :stop-color="shade(topColor, -0.12)" />
        </linearGradient>
        <linearGradient id="figBottom" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" :stop-color="shade(bottomColor, 0.12)" />
          <stop offset="100%" :stop-color="shade(bottomColor, -0.14)" />
        </linearGradient>
        <linearGradient id="figOuter" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" :stop-color="shade(outerColor, 0.14)" />
          <stop offset="100%" :stop-color="shade(outerColor, -0.16)" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="284" height="454" rx="20" fill="url(#figBg)" />
      <circle cx="150" cy="180" r="108" fill="#faf5ec" opacity="0.7" />
      <ellipse cx="150" cy="438" rx="84" ry="9" fill="#dccbb5" opacity="0.55" />

      <g class="figure-layer">
        <!-- 后层头发 -->
        <path d="M110 104 C104 54 126 38 150 38 C174 38 196 54 190 104 L194 160 C186 168 178 166 176 156 L174 108 C170 78 130 78 126 108 L124 156 C122 166 114 168 106 160 Z" fill="url(#figHair)" />
        <!-- 脖子 -->
        <path d="M140 120 L160 120 L162 150 Q150 156 138 150 Z" :fill="shade(skin, -0.12)" />
        <!-- 耳朵 -->
        <ellipse cx="121" cy="96" rx="6" ry="9" :fill="skin" />
        <ellipse cx="179" cy="96" rx="6" ry="9" :fill="skin" />
        <!-- 脸部（带柔和高光与阴影） -->
        <path d="M150 54 C131 54 120 68 120 88 C120 110 133 128 150 134 C167 128 180 110 180 88 C180 68 169 54 150 54 Z" fill="url(#figFace)" />
        <!-- 刘海与发丝 -->
        <path d="M119 88 C116 60 132 46 150 46 C168 46 184 60 181 88 C174 74 164 68 150 68 C136 68 126 74 119 88 Z" fill="url(#figHair)" />
        <path d="M150 46 C144 58 140 66 138 76" fill="none" :stroke="shade(hair, 0.3)" stroke-width="2" opacity="0.55" />
        <!-- 眉毛 -->
        <path d="M131 85 Q137 81 143 85" fill="none" :stroke="shade(hair, 0.12)" stroke-width="2" stroke-linecap="round" />
        <path d="M157 85 Q163 81 169 85" fill="none" :stroke="shade(hair, 0.12)" stroke-width="2" stroke-linecap="round" />
        <!-- 眼睛（含高光） -->
        <path d="M130 96 Q136 90 143 96 Q136 102 130 96 Z" fill="#fffaf4" />
        <path d="M157 96 Q164 90 170 96 Q164 102 157 96 Z" fill="#fffaf4" />
        <circle cx="137" cy="96" r="3.3" fill="#4a3128" />
        <circle cx="164" cy="96" r="3.3" fill="#4a3128" />
        <circle cx="138.2" cy="94.8" r="1.1" fill="#ffffff" />
        <circle cx="165.2" cy="94.8" r="1.1" fill="#ffffff" />
        <!-- 鼻子与微笑 -->
        <path d="M149 100 Q150 106 152 106" fill="none" :stroke="shade(skin, -0.24)" stroke-width="1.4" stroke-linecap="round" />
        <path d="M144 114 Q150 120 156 114" fill="none" stroke="#a8584c" stroke-width="1.8" stroke-linecap="round" />
        <!-- 腮红 -->
        <ellipse cx="130" cy="107" rx="7" ry="3.5" fill="#d9856f" opacity="0.26" />
        <ellipse cx="170" cy="107" rx="7" ry="3.5" fill="#d9856f" opacity="0.26" />

        <!-- 手臂 -->
        <path d="M124 152 L114 244 Q112 252 120 254 L128 252 L134 158 Z" :fill="shade(skin, -0.06)" />
        <path d="M176 152 L186 244 Q188 252 180 254 L172 252 L166 158 Z" :fill="shade(skin, -0.06)" />

        <!-- 腿（先画，由下装盖住上段） -->
        <path d="M126 250 L146 250 L144 420 L128 420 Z" :fill="shade(skin, -0.05)" />
        <path d="M154 250 L174 250 L172 420 L156 420 Z" :fill="shade(skin, -0.05)" />

        <!-- 外套 -->
        <template v-if="outer">
          <path d="M124 146 Q150 138 176 146 L184 158 L180 252 Q150 260 120 252 L116 158 Z" fill="url(#figOuter)" />
          <path d="M124 148 Q150 160 138 250 L124 250 L116 158 Z" :fill="shade(outerColor, -0.16)" opacity="0.85" />
          <path d="M176 148 Q150 160 162 250 L176 250 L184 158 Z" :fill="shade(outerColor, -0.16)" opacity="0.85" />
          <path d="M150 158 L150 252" stroke="rgba(255,255,255,0.26)" stroke-width="1.8" />
          <path d="M128 154 L114 246 L124 248 L134 158 Z" fill="url(#figOuter)" />
          <path d="M172 154 L186 246 L176 248 L166 158 Z" fill="url(#figOuter)" />
          <path d="M148 158 L136 202 L144 204 L152 162 Z" :fill="shade(outerColor, -0.18)" />
          <path d="M152 158 L164 202 L156 204 L148 162 Z" :fill="shade(outerColor, -0.18)" />
        </template>

        <!-- 上衣 -->
        <path d="M126 148 Q150 140 174 148 L180 158 L176 250 Q150 258 124 250 L120 158 Z" fill="url(#figTop)" />
        <path d="M136 148 Q150 164 164 148 Q150 154 136 148 Z" :fill="shade(skin, -0.08)" />
        <template v-if="isArt(top, 'tee', 't-shirt', 'tshirt', 'sweat')">
          <path d="M126 150 L108 164 L104 210 L120 214 L124 162 Z" fill="url(#figTop)" />
          <path d="M174 150 L192 164 L196 210 L180 214 L176 162 Z" fill="url(#figTop)" />
        </template>
        <template v-else-if="isArt(top, 'shirt', 'knit', 'blouse')">
          <path d="M126 150 L110 162 L104 238 L122 240 L126 160 Z" fill="url(#figTop)" />
          <path d="M174 150 L190 162 L196 238 L178 240 L174 160 Z" fill="url(#figTop)" />
          <path d="M150 158 L150 248" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" />
        </template>
        <template v-else-if="isArt(top, 'hoodie')">
          <path d="M126 150 L106 166 L100 226 L118 230 L124 164 Z" fill="url(#figTop)" />
          <path d="M174 150 L194 166 L200 226 L182 230 L176 164 Z" fill="url(#figTop)" />
          <path d="M134 142 Q150 128 166 142 Q150 152 134 142 Z" :fill="shade(topColor, -0.16)" />
          <path d="M145 148 L145 172 M155 148 L155 172" stroke="#f4ece0" stroke-width="1.4" />
        </template>
        <template v-else>
          <path d="M126 150 L110 164 L106 232 L122 234 L126 162 Z" fill="url(#figTop)" />
          <path d="M174 150 L190 164 L194 232 L178 234 L174 162 Z" fill="url(#figTop)" />
        </template>
        <path d="M124 244 Q150 252 176 244 L176 250 Q150 258 124 250 Z" :fill="shade(topColor, -0.18)" opacity="0.45" />
        <circle cx="118" cy="252" r="7" :fill="shade(skin, -0.04)" />
        <circle cx="182" cy="252" r="7" :fill="shade(skin, -0.04)" />

        <!-- 下装 -->
        <template v-if="bottom">
          <template v-if="isArt(bottom, 'skirt')">
            <path d="M120 246 L180 246 L204 336 Q150 348 96 336 Z" fill="url(#figBottom)" />
            <path d="M132 250 L118 334 M150 250 L150 340 M168 250 L182 334" stroke="rgba(255,255,255,0.18)" stroke-width="2" fill="none" />
          </template>
          <template v-else-if="isArt(bottom, 'shorts')">
            <path d="M120 246 L180 246 L178 312 L154 312 L150 280 L146 312 L122 312 Z" fill="url(#figBottom)" />
            <path d="M150 250 L150 280" stroke="rgba(0,0,0,0.08)" stroke-width="1.6" />
          </template>
          <template v-else>
            <rect x="118" y="244" width="64" height="16" rx="5" :fill="shade(bottomColor, -0.1)" />
            <path d="M120 256 L148 256 L145 404 L124 404 Z" fill="url(#figBottom)" />
            <path d="M152 256 L180 256 L176 404 L155 404 Z" fill="url(#figBottom)" />
            <path d="M134 262 L132 398 M166 262 L168 398" stroke="rgba(255,255,255,0.12)" stroke-width="1.6" fill="none" />
          </template>
        </template>
        <template v-else>
          <rect x="118" y="244" width="64" height="14" rx="5" fill="#d9cbb8" />
          <path d="M124 254 L148 254 L146 400 L126 400 Z" fill="#e0d3c0" />
          <path d="M152 254 L176 254 L174 400 L154 400 Z" fill="#e0d3c0" />
        </template>

        <!-- 鞋 -->
        <template v-if="shoes">
          <path d="M122 414 Q138 410 148 418 L150 430 Q138 438 114 434 Q110 424 122 414 Z" :fill="shoesColor" />
          <path d="M178 414 Q162 410 152 418 L150 430 Q162 438 186 434 Q190 424 178 414 Z" :fill="shoesColor" />
          <path d="M116 430 Q134 436 148 430 M152 430 Q166 436 184 430" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="2" />
        </template>
        <template v-else>
          <path d="M122 414 Q138 410 148 418 L150 430 Q138 438 114 434 Q110 424 122 414 Z" fill="#f0e8dc" />
          <path d="M178 414 Q162 410 152 418 L150 430 Q162 438 186 434 Q190 424 178 414 Z" fill="#f0e8dc" />
        </template>

        <!-- 配饰 -->
        <template v-if="accessory">
          <template v-if="isArt(accessory, 'earring')">
            <circle cx="120" cy="102" r="3" :fill="accessoryColor" />
            <circle cx="180" cy="102" r="3" :fill="accessoryColor" />
            <path d="M120 105 L120 112 M180 105 L180 112" :stroke="accessoryColor" stroke-width="1.4" />
          </template>
          <template v-else-if="isArt(accessory, 'necklace')">
            <path d="M134 148 Q150 172 166 148" fill="none" :stroke="accessoryColor" stroke-width="2" />
            <circle cx="150" cy="170" r="4" :fill="accessoryColor" />
            <circle cx="150" cy="170" r="1.6" fill="#ffffff" opacity="0.6" />
          </template>
          <template v-else-if="isArt(accessory, 'cap', 'hat')">
            <path d="M118 74 Q150 44 182 74 L180 82 Q150 70 120 82 Z" :fill="accessoryColor" />
            <path d="M178 80 Q200 80 206 88 L178 90 Z" :fill="shade(accessoryColor, -0.16)" />
          </template>
          <template v-else-if="isArt(accessory, 'hairclip')">
            <rect x="166" y="62" width="16" height="6" rx="3" :fill="accessoryColor" transform="rotate(18 174 65)" />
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
          <rect x="186" y="272" width="12" height="4" rx="2" :fill="shade(bagColor, 0.35)" />
        </template>

        <!-- 耳机 -->
        <template v-if="audio">
          <template v-if="isArt(audio, 'headphone', 'headphones')">
            <path d="M114 96 Q150 40 186 96" fill="none" :stroke="audioColor" stroke-width="7" stroke-linecap="round" />
            <rect x="107" y="88" width="14" height="28" rx="7" :fill="audioColor" />
            <rect x="179" y="88" width="14" height="28" rx="7" :fill="audioColor" />
            <rect x="111" y="92" width="6" height="20" rx="3" :fill="shade(audioColor, -0.2)" />
            <rect x="183" y="92" width="6" height="20" rx="3" :fill="shade(audioColor, -0.2)" />
          </template>
          <template v-else>
            <circle cx="120" cy="97" r="4.5" :fill="audioColor" />
            <circle cx="180" cy="97" r="4.5" :fill="audioColor" />
            <path d="M124 100 Q150 116 176 100" fill="none" :stroke="audioColor" stroke-width="1.8" opacity="0.6" />
          </template>
        </template>
      </g>
    </svg>
    <p class="figure-caption">上身效果示意 · 颜色随所选单品实时变化</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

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

const topColor = computed(() => top.value?.color_hex || '#cbb9a3')
const bottomColor = computed(() => bottom.value?.color_hex || '#8e8577')
const outerColor = computed(() => outer.value?.color_hex || '#a08b72')
const shoesColor = computed(() => shoes.value?.color_hex || '#efe8dc')
const accessoryColor = computed(() => accessory.value?.color_hex || '#c9a24a')
const bagColor = computed(() => bag.value?.color_hex || '#4a4038')
const audioColor = computed(() => audio.value?.color_hex || '#e6e2da')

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
