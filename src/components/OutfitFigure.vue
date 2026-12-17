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
        <!-- 1. 后层头发 -->
        <path d="M106 118 C100 54 124 34 150 34 C176 34 200 54 194 118 L198 180 C192 192 178 192 176 176 L174 112 C170 76 130 76 126 112 L124 176 C122 192 108 192 102 180 Z" fill="url(#figHair)" />

        <!-- 2. 卫衣帽子：画在脖子和头后面，下端由脖子自然遮住 -->
        <template v-if="hoodItem">
          <path d="M92 142 Q88 24 150 20 Q212 24 208 142 Q182 160 150 160 Q118 160 92 142 Z" :fill="shade(hoodColor, -0.28)" />
          <path d="M104 138 Q100 40 150 36 Q200 40 196 138 Q174 152 150 152 Q126 152 104 138 Z" :fill="shade(hoodColor, -0.1)" />
        </template>

        <!-- 3. 腿（真实比例：上宽下略收，不再像细棍） -->
        <path d="M128 246 L149 246 L146 412 L131 412 Z" :fill="shade(skin, -0.04)" />
        <path d="M151 246 L172 246 L169 412 L154 412 Z" :fill="shade(skin, -0.04)" />
        <path d="M139 252 L138 408 M161 252 L162 408" stroke="rgba(0,0,0,0.05)" stroke-width="1.2" fill="none" />

        <!-- 4. 手臂（贴合身体两侧） -->
        <path d="M124 148 L112 234 Q111 242 119 243 L126 240 L132 156 Z" :fill="shade(skin, -0.05)" />
        <path d="M176 148 L188 234 Q189 242 181 243 L174 240 L168 156 Z" :fill="shade(skin, -0.05)" />

        <!-- 5. 躯干皮肤（领口处自然露出，替代原来那块浅色弧形） -->
        <path d="M116 144 Q150 136 184 144 L180 252 L120 252 Z" :fill="shade(skin, -0.05)" />

        <!-- 6. 脖子：盖在帽子下端之上 -->
        <path d="M140 114 L160 114 L162 148 Q150 156 138 148 Z" :fill="shade(skin, -0.1)" />
        <path d="M140 114 Q150 124 160 114 L160 122 Q150 132 140 122 Z" :fill="shade(skin, -0.24)" opacity="0.42" />

        <!-- 7. 耳朵 -->
        <ellipse cx="120" cy="95" rx="5.5" ry="8.5" :fill="skin" />
        <ellipse cx="180" cy="95" rx="5.5" ry="8.5" :fill="skin" />

        <!-- 8. 脸 -->
        <path d="M150 50 C131 50 120 66 120 87 C120 108 133 122 150 126 C167 122 180 108 180 87 C180 66 169 50 150 50 Z" fill="url(#figFace)" />
        <path d="M119 87 C116 58 132 42 150 42 C170 42 185 58 181 87 C176 70 166 62 152 62 C140 62 130 68 119 87 Z" fill="url(#figHair)" />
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

        <!-- 9. 下装 -->
        <template v-if="bottom">
          <template v-if="isArt(bottom, 'skirt')">
            <path d="M126 244 L174 244 L198 328 Q150 344 102 328 Z" fill="url(#figBottom)" />
            <path d="M136 248 L124 332 M150 248 L150 336 M164 248 L176 332" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" />
            <path d="M126 244 L174 244" stroke="rgba(255,255,255,0.3)" stroke-width="2.4" />
          </template>
          <template v-else-if="isArt(bottom, 'shorts')">
            <path d="M128 246 L172 246 L171 302 L154 302 L150 284 L146 302 L129 302 Z" fill="url(#figBottom)" />
            <path d="M150 250 L150 284" stroke="rgba(0,0,0,0.1)" stroke-width="1.6" />
            <path d="M128 246 L172 246" stroke="rgba(255,255,255,0.28)" stroke-width="2.2" />
          </template>
          <template v-else>
            <path d="M126 240 Q150 246 174 240 L174 254 Q150 260 126 254 Z" :fill="shade(bottomColor, -0.12)" />
            <path d="M127 252 L148 252 L146 412 L130 412 Z" fill="url(#figBottom)" />
            <path d="M152 252 L173 252 L170 412 L154 412 Z" fill="url(#figBottom)" />
            <path d="M150 258 L150 405" stroke="rgba(0,0,0,0.1)" stroke-width="1.2" />
            <path d="M135 258 L134 404 M165 258 L166 404" stroke="rgba(255,255,255,0.14)" stroke-width="1.4" fill="none" />
          </template>
        </template>
        <template v-else>
          <path d="M126 240 Q150 246 174 240 L174 254 Q150 260 126 254 Z" fill="#d9cbb8" />
          <path d="M128 252 L148 252 L146 410 L131 410 Z" fill="#e2d6c4" />
          <path d="M152 252 L172 252 L169 410 L154 410 Z" fill="#e2d6c4" />
        </template>

        <!-- 10. 上衣：领口挖出 U 形，脖子与锁骨自然露出，不再压一块皮肤色 -->
        <template v-if="top">
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146 L186 160 Q180 174 177 202 L175 244 Q150 250 125 244 L123 202 Q120 174 114 160 Z" fill="url(#figTop)" />
          <!-- 领口包边 -->
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146" fill="none" :stroke="shade(topColor, -0.2)" stroke-width="2.4" stroke-linecap="round" />
          <template v-if="isArt(top, 'tee', 't-shirt', 'tshirt')">
            <path d="M116 146 L106 194 L120 198 L126 160 Z" fill="url(#figTop)" />
            <path d="M184 146 L194 194 L180 198 L174 160 Z" fill="url(#figTop)" />
          </template>
          <template v-else-if="isArt(top, 'shirt', 'knit', 'blouse', 'sweat')">
            <path d="M116 146 L104 234 Q103 242 111 243 L121 238 L126 160 Z" fill="url(#figTop)" />
            <path d="M184 146 L196 234 Q197 242 189 243 L179 238 L174 160 Z" fill="url(#figTop)" />
            <path d="M150 166 L150 236" stroke="rgba(255,255,255,0.2)" stroke-width="1.4" />
          </template>
          <template v-else-if="isArt(top, 'hoodie')">
            <path d="M116 146 L104 234 Q103 242 111 243 L121 238 L126 160 Z" fill="url(#figTop)" />
            <path d="M184 146 L196 234 Q197 242 189 243 L179 238 L174 160 Z" fill="url(#figTop)" />
            <!-- 抽绳在领口下方，不经过脖子 -->
            <path d="M143 168 L141 190 M157 168 L159 190" stroke="#f6eee2" stroke-width="1.6" stroke-linecap="round" fill="none" />
            <circle cx="141" cy="191" r="2" fill="#f6eee2" />
            <circle cx="159" cy="191" r="2" fill="#f6eee2" />
            <path d="M125 238 Q150 244 175 238" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.4" />
          </template>
          <template v-else>
            <path d="M116 146 L104 234 Q103 242 111 243 L121 238 L126 160 Z" fill="url(#figTop)" />
            <path d="M184 146 L196 234 Q197 242 189 243 L179 238 L174 160 Z" fill="url(#figTop)" />
          </template>
          <path d="M125 237 Q150 243 175 237 L175 244 Q150 250 125 244 Z" :fill="shade(topColor, -0.2)" opacity="0.4" />
        </template>
        <template v-else>
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146 L186 160 Q180 174 177 202 L175 244 Q150 250 125 244 L123 202 Q120 174 114 160 Z" fill="#e8dfd1" />
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146" fill="none" stroke="#d6c8b4" stroke-width="2.4" stroke-linecap="round" />
          <path d="M116 146 L104 234 Q103 242 111 243 L121 238 L126 160 Z" fill="#e8dfd1" />
          <path d="M184 146 L196 234 Q197 242 189 243 L179 238 L174 160 Z" fill="#e8dfd1" />
        </template>

        <!-- 11. 外套：开襟 V 口露出内搭，袖子穿在上臂 -->
        <template v-if="outer">
          <path d="M114 144 Q132 139 141 152 L150 172 L159 152 Q168 139 186 144 L188 160 Q182 176 180 206 L178 248 Q150 254 122 248 L120 206 Q118 176 112 160 Z" fill="url(#figOuter)" />
          <path d="M136 146 L150 168 L132 162 Z" :fill="shade(outerColor, -0.2)" />
          <path d="M164 146 L150 168 L168 162 Z" :fill="shade(outerColor, -0.2)" />
          <path d="M114 146 L102 234 Q101 242 109 243 L119 238 L124 158 Z" fill="url(#figOuter)" />
          <path d="M186 146 L198 234 Q199 242 191 243 L181 238 L176 158 Z" fill="url(#figOuter)" />
          <circle cx="145" cy="198" r="1.5" :fill="shade(outerColor, 0.5)" />
          <circle cx="155" cy="198" r="1.5" :fill="shade(outerColor, 0.5)" />
        </template>

        <!-- 12. 鞋（对齐腿型） -->
        <template v-if="shoes">
          <path d="M129 408 Q139 405 147 416 L147 430 Q132 438 116 434 Q114 422 129 408 Z" fill="url(#figShoe)" />
          <path d="M171 408 Q161 405 153 416 L153 430 Q168 438 184 434 Q186 422 171 408 Z" fill="url(#figShoe)" />
          <path d="M116 434 Q132 440 147 432 M153 432 Q168 440 184 434" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="2" />
          <path d="M130 418 L138 423 M170 418 L162 423" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.4" />
        </template>
        <template v-else>
          <path d="M129 408 Q139 405 147 416 L147 430 Q132 438 116 434 Q114 422 129 408 Z" fill="#f0e8dc" />
          <path d="M171 408 Q161 405 153 416 L153 430 Q168 438 184 434 Q186 422 171 408 Z" fill="#f0e8dc" />
        </template>

        <!-- 13. 配饰 -->
        <template v-if="accessory">
          <template v-if="isArt(accessory, 'earring')">
            <circle cx="120" cy="101" r="3.2" :fill="accessoryColor" />
            <circle cx="180" cy="101" r="3.2" :fill="accessoryColor" />
            <path d="M120 104 L120 111 M180 104 L180 111" :stroke="accessoryColor" stroke-width="1.4" />
          </template>
          <template v-else-if="isArt(accessory, 'necklace')">
            <path d="M137 151 Q150 174 163 151" fill="none" :stroke="accessoryColor" stroke-width="2" />
            <circle cx="150" cy="173" r="4" :fill="accessoryColor" />
            <circle cx="150" cy="173" r="1.6" fill="#ffffff" opacity="0.6" />
          </template>
          <template v-else-if="isArt(accessory, 'cap', 'hat')">
            <path d="M118 74 Q150 44 182 74 L180 82 Q150 70 120 82 Z" :fill="accessoryColor" />
            <path d="M178 80 Q200 80 206 88 L178 90 Z" :fill="shade(accessoryColor, -0.16)" />
            <path d="M132 62 Q150 52 168 62" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" />
          </template>
          <template v-else-if="isArt(accessory, 'hairclip')">
            <rect x="166" y="60" width="16" height="6" rx="3" :fill="accessoryColor" transform="rotate(18 174 63)" />
          </template>
          <template v-else>
            <circle cx="150" cy="168" r="4.5" :fill="accessoryColor" />
          </template>
        </template>

        <!-- 包 -->
        <template v-if="bag">
          <path d="M120 166 Q156 198 186 254" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="3.5" />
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

// 只有卫衣才画帽子；外套若也是连帽款，同样画在脖子后面
const isHoodie = (item) => isArt(item, 'hoodie', 'hood')
const hoodItem = computed(() => (isHoodie(top.value) ? top.value : isHoodie(outer.value) ? outer.value : null))
const hoodColor = computed(() => figureColor(hoodItem.value, topColor.value))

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
