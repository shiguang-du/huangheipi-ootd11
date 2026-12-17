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
      <circle cx="150" cy="182" r="104" fill="#ffffff" opacity="0.5" />
      <path d="M40 92 Q56 66 82 70 M44 108 Q52 132 74 138" fill="none" stroke="#d9c7ac" stroke-width="2" opacity="0.45" stroke-linecap="round" />
      <path d="M262 118 Q246 96 224 100 M258 136 Q250 156 232 160" fill="none" stroke="#d9c7ac" stroke-width="2" opacity="0.45" stroke-linecap="round" />
      <ellipse cx="150" cy="438" rx="86" ry="9" fill="#d8c8b2" opacity="0.5" />

      <g class="figure-layer">
        <!-- 后层头发 -->
        <path d="M108 106 C102 52 126 34 150 34 C174 34 198 52 192 106 L196 176 C190 186 178 186 176 172 L174 108 C170 76 130 76 126 108 L124 172 C122 186 110 186 104 176 Z" fill="url(#figHair)" />

        <!-- 腿（修身，先画，由下装覆盖上段） -->
        <path d="M128 248 L146 248 L144 412 L130 412 Z" :fill="shade(skin, -0.04)" />
        <path d="M154 248 L172 248 L170 412 L156 412 Z" :fill="shade(skin, -0.04)" />

        <!-- 手臂（纤细、贴近身体） -->
        <path d="M126 150 L115 236 Q114 244 121 245 L128 242 L133 156 Z" :fill="shade(skin, -0.05)" />
        <path d="M174 150 L185 236 Q186 244 179 245 L172 242 L167 156 Z" :fill="shade(skin, -0.05)" />

        <!-- 脖子与锁骨 -->
        <path d="M141 120 L159 120 L161 148 Q150 155 139 148 Z" :fill="shade(skin, -0.12)" />
        <path d="M139 146 Q150 152 161 146" fill="none" :stroke="shade(skin, -0.22)" stroke-width="1.4" opacity="0.6" />

        <!-- 耳朵 -->
        <ellipse cx="121" cy="94" rx="5.5" ry="8.5" :fill="skin" />
        <ellipse cx="179" cy="94" rx="5.5" ry="8.5" :fill="skin" />

        <!-- 脸 -->
        <path d="M150 50 C131 50 120 65 120 86 C120 109 133 126 150 132 C167 126 180 109 180 86 C180 65 169 50 150 50 Z" fill="url(#figFace)" />
        <!-- 刘海 -->
        <path d="M119 86 C116 58 132 42 150 42 C170 42 185 58 181 86 C176 70 166 62 152 62 C140 62 130 68 119 86 Z" fill="url(#figHair)" />
        <path d="M150 42 C146 56 138 66 132 74" fill="none" :stroke="shade(hair, 0.32)" stroke-width="2.2" opacity="0.5" stroke-linecap="round" />
        <path d="M158 44 C164 58 170 66 174 74" fill="none" :stroke="shade(hair, 0.22)" stroke-width="1.6" opacity="0.4" stroke-linecap="round" />
        <!-- 眉毛 -->
        <path d="M131 82 Q137 78 143 82" fill="none" :stroke="shade(hair, 0.12)" stroke-width="2.2" stroke-linecap="round" />
        <path d="M157 82 Q163 78 169 82" fill="none" :stroke="shade(hair, 0.12)" stroke-width="2.2" stroke-linecap="round" />
        <!-- 眼睛 -->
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
        <ellipse cx="130" cy="105" rx="7" ry="3.6" fill="#d9856f" opacity="0.24" />
        <ellipse cx="170" cy="105" rx="7" ry="3.6" fill="#d9856f" opacity="0.24" />

        <!-- ===== 下装（修身剪裁，贴合腿部） ===== -->
        <template v-if="bottom">
          <template v-if="isArt(bottom, 'skirt')">
            <path d="M130 244 L170 244 L196 330 Q150 344 104 330 Z" fill="url(#figBottom)" />
            <path d="M140 248 L128 332 M150 248 L150 336 M160 248 L172 332" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" />
            <path d="M130 244 L170 244" stroke="rgba(255,255,255,0.3)" stroke-width="2.4" />
          </template>
          <template v-else-if="isArt(bottom, 'shorts')">
            <path d="M132 246 L168 246 L167 302 L153 302 L150 282 L147 302 L133 302 Z" fill="url(#figBottom)" />
            <path d="M150 250 L150 282" stroke="rgba(0,0,0,0.1)" stroke-width="1.6" />
            <path d="M132 246 L168 246" stroke="rgba(255,255,255,0.28)" stroke-width="2.2" />
          </template>
          <template v-else>
            <rect x="132" y="238" width="36" height="12" rx="4" :fill="shade(bottomColor, -0.12)" />
            <path d="M133 249 L149 249 L147 410 L134 410 Z" fill="url(#figBottom)" />
            <path d="M151 249 L167 249 L166 410 L153 410 Z" fill="url(#figBottom)" />
            <path d="M150 254 L150 402" stroke="rgba(0,0,0,0.1)" stroke-width="1.2" />
            <path d="M135 256 L135 404 M166 256 L166 404" stroke="rgba(255,255,255,0.14)" stroke-width="1.4" fill="none" />
          </template>
        </template>
        <template v-else>
          <rect x="132" y="238" width="36" height="12" rx="4" fill="#d9cbb8" />
          <path d="M133 249 L149 249 L147 408 L134 408 Z" fill="#e2d6c4" />
          <path d="M151 249 L167 249 L166 408 L153 408 Z" fill="#e2d6c4" />
        </template>

        <!-- ===== 上衣（收腰合身剪裁） ===== -->
        <template v-if="top">
          <path d="M126 146 Q150 140 174 146 L176 158 Q171 170 170 192 Q169 216 168 238 L132 238 Q131 216 130 192 Q129 170 124 158 Z" fill="url(#figTop)" />
          <path d="M138 145 Q150 157 162 145 Q150 151 138 145 Z" :fill="shade(skin, -0.06)" />
          <template v-if="isArt(top, 'tee', 't-shirt', 'tshirt', 'sweat')">
            <path d="M126 147 L118 194 L127 197 L132 156 Z" fill="url(#figTop)" />
            <path d="M174 147 L182 194 L173 197 L168 156 Z" fill="url(#figTop)" />
          </template>
          <template v-else-if="isArt(top, 'shirt', 'knit', 'blouse')">
            <path d="M126 147 L116 234 Q115 242 122 243 L128 240 L132 156 Z" fill="url(#figTop)" />
            <path d="M174 147 L184 234 Q185 242 178 243 L172 240 L168 156 Z" fill="url(#figTop)" />
            <path d="M150 156 L150 236" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
            <path d="M139 148 Q150 158 161 148" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
          </template>
          <template v-else-if="isArt(top, 'hoodie')">
            <path d="M126 147 L116 234 Q115 242 122 243 L128 240 L132 156 Z" fill="url(#figTop)" />
            <path d="M174 147 L184 234 Q185 242 178 243 L172 240 L168 156 Z" fill="url(#figTop)" />
            <path d="M134 142 Q150 128 166 142 Q150 152 134 142 Z" :fill="shade(topColor, -0.18)" />
            <path d="M144 146 L144 168 M156 146 L156 168" stroke="#f6eee2" stroke-width="1.4" stroke-linecap="round" />
            <path d="M134 234 Q150 240 166 234" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.4" />
          </template>
          <template v-else>
            <path d="M126 147 L116 234 Q115 242 122 243 L128 240 L132 156 Z" fill="url(#figTop)" />
            <path d="M174 147 L184 234 Q185 242 178 243 L172 240 L168 156 Z" fill="url(#figTop)" />
          </template>
          <path d="M132 233 Q150 239 168 233 L168 238 L132 238 Z" :fill="shade(topColor, -0.2)" opacity="0.4" />
        </template>
        <template v-else>
          <path d="M126 146 Q150 140 174 146 L176 158 Q171 170 170 192 Q169 216 168 238 L132 238 Q131 216 130 192 Q129 170 124 158 Z" fill="#e8dfd1" />
          <path d="M138 145 Q150 157 162 145 Q150 151 138 145 Z" :fill="shade(skin, -0.06)" />
        </template>

        <!-- ===== 外套（合身，穿在上衣之外） ===== -->
        <template v-if="outer">
          <path d="M124 145 Q150 138 176 145 L178 158 Q173 172 172 194 Q171 218 170 246 L130 246 Q129 218 128 194 Q127 172 122 158 Z" fill="url(#figOuter)" />
          <path d="M150 154 L150 244" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" />
          <path d="M138 145 L150 164 L134 159 Z" :fill="shade(outerColor, -0.2)" />
          <path d="M162 145 L150 164 L166 159 Z" :fill="shade(outerColor, -0.2)" />
          <path d="M124 146 L114 236 Q113 244 120 245 L127 242 L132 157 Z" fill="url(#figOuter)" />
          <path d="M176 146 L186 236 Q187 244 180 245 L173 242 L168 157 Z" fill="url(#figOuter)" />
          <circle cx="145" cy="196" r="1.5" :fill="shade(outerColor, 0.5)" />
          <circle cx="155" cy="196" r="1.5" :fill="shade(outerColor, 0.5)" />
        </template>

        <!-- ===== 鞋（对齐修身腿型） ===== -->
        <template v-if="shoes">
          <path d="M131 410 Q141 407 149 417 L149 430 Q135 437 119 433 Q117 422 131 410 Z" fill="url(#figShoe)" />
          <path d="M169 410 Q159 407 151 417 L151 430 Q165 437 181 433 Q183 422 169 410 Z" fill="url(#figShoe)" />
          <path d="M119 432 Q135 439 149 432 M151 432 Q165 439 181 432" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="2" />
          <path d="M132 418 L140 423 M168 418 L160 423" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.4" />
        </template>
        <template v-else>
          <path d="M131 410 Q141 407 149 417 L149 430 Q135 437 119 433 Q117 422 131 410 Z" fill="#f0e8dc" />
          <path d="M169 410 Q159 407 151 417 L151 430 Q165 437 181 433 Q183 422 169 410 Z" fill="#f0e8dc" />
        </template>

        <!-- ===== 配饰 ===== -->
        <template v-if="accessory">
          <template v-if="isArt(accessory, 'earring')">
            <circle cx="121" cy="100" r="3.2" :fill="accessoryColor" />
            <circle cx="179" cy="100" r="3.2" :fill="accessoryColor" />
            <path d="M121 103 L121 110 M179 103 L179 110" :stroke="accessoryColor" stroke-width="1.4" />
          </template>
          <template v-else-if="isArt(accessory, 'necklace')">
            <path d="M137 148 Q150 170 163 148" fill="none" :stroke="accessoryColor" stroke-width="2" />
            <circle cx="150" cy="169" r="4" :fill="accessoryColor" />
            <circle cx="150" cy="169" r="1.6" fill="#ffffff" opacity="0.6" />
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
          <path d="M120 158 Q156 190 186 254" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="3.5" />
          <rect x="172" y="252" width="40" height="44" rx="9" :fill="bagColor" />
          <path d="M181 252 Q192 236 203 252" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="2.6" />
          <rect x="187" y="266" width="11" height="4" rx="2" :fill="shade(bagColor, 0.4)" />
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
            <circle cx="121" cy="95" r="4.5" :fill="audioColor" />
            <circle cx="179" cy="95" r="4.5" :fill="audioColor" />
            <path d="M125 98 Q150 114 175 98" fill="none" :stroke="audioColor" stroke-width="1.8" opacity="0.6" />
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
