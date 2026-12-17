<template>
  <div class="figure-wrap">
    <svg viewBox="0 0 300 470" class="figure" role="img" aria-label="所选单品的上身效果示意图">
      <rect x="8" y="8" width="284" height="454" rx="18" fill="#f3ecdf" />
      <circle cx="150" cy="176" r="104" fill="#faf6ee" />
      <ellipse cx="150" cy="432" rx="88" ry="10" fill="#e2d6c4" />

      <g class="figure-layer">
        <path d="M118 92 C110 38 190 38 182 92 L184 132 Q150 146 116 132 Z" :fill="hair" />
        <rect x="140" y="116" width="20" height="26" :fill="skin" />
        <ellipse cx="150" cy="88" rx="30" ry="36" :fill="skin" />
        <circle cx="120" cy="92" r="5" :fill="skin" />
        <circle cx="180" cy="92" r="5" :fill="skin" />
        <path d="M119 78 C124 50 176 50 181 78 C168 66 156 62 150 62 C140 62 129 68 119 78 Z" :fill="hair" />
        <ellipse cx="139" cy="88" rx="2.4" ry="3" fill="#3d2b22" />
        <ellipse cx="161" cy="88" rx="2.4" ry="3" fill="#3d2b22" />
        <path d="M145 101 Q150 105 155 101" fill="none" stroke="#8a5b48" stroke-width="1.6" stroke-linecap="round" />
        <ellipse cx="131" cy="97" rx="6" ry="3" fill="#d98c78" opacity="0.35" />
        <ellipse cx="169" cy="97" rx="6" ry="3" fill="#d98c78" opacity="0.35" />

        <path d="M124 142 L116 248 L140 252 L146 142 Z" :fill="skinDark" />
        <path d="M176 142 L184 248 L160 252 L154 142 Z" :fill="skinDark" />
        <rect x="124" y="246" width="22" height="160" :fill="skin" />
        <rect x="154" y="246" width="22" height="160" :fill="skin" />

        <template v-if="outer">
          <path d="M120 144 L106 240 L130 244 L136 144 Z" :fill="shade(outerColor, -0.12)" />
          <path d="M180 144 L194 240 L170 244 L164 144 Z" :fill="shade(outerColor, -0.12)" />
          <path d="M122 142 Q150 132 178 142 L184 252 Q150 262 116 252 Z" :fill="outerColor" />
          <path d="M150 142 L150 252" stroke="rgba(255,255,255,0.28)" stroke-width="2" />
        </template>

        <template v-if="top">
          <path d="M120 146 Q150 136 180 146 L174 154 L126 154 Z" :fill="shade(topColor, -0.16)" />
          <path d="M124 150 L116 246 Q150 254 184 246 L176 150 Q150 142 124 150 Z" :fill="topColor" />
          <template v-if="isArt(top, 'tee', 't-shirt', 'tshirt', 'knit', 'shirt', 'hoodie', 'sweat')">
            <path d="M124 152 L106 162 L100 226 L114 230 L120 166 Z" :fill="topColor" />
            <path d="M176 152 L194 162 L200 226 L186 230 L180 166 Z" :fill="topColor" />
          </template>
          <template v-if="isArt(top, 'turtleneck')">
            <rect x="138" y="126" width="24" height="20" rx="6" :fill="shade(topColor, -0.1)" />
          </template>
          <template v-if="isArt(top, 'tank', 'vest')">
            <path d="M132 146 L128 176 M168 146 L172 176" stroke="rgba(0,0,0,0.12)" stroke-width="2" fill="none" />
          </template>
          <template v-if="isArt(top, 'hoodie')">
            <path d="M128 138 Q150 124 172 138 L166 156 Q150 146 134 156 Z" :fill="shade(topColor, -0.18)" />
          </template>
        </template>
        <template v-else>
          <path d="M124 150 L116 244 Q150 252 184 244 L176 150 Q150 142 124 150 Z" fill="#e4d8c8" />
        </template>

        <template v-if="bottom">
          <template v-if="isArt(bottom, 'skirt')">
            <path d="M114 244 L186 244 L206 330 L94 330 Z" :fill="bottomColor" />
            <path d="M114 244 L186 244" stroke="rgba(255,255,255,0.35)" stroke-width="3" />
          </template>
          <template v-else-if="isArt(bottom, 'shorts')">
            <path d="M114 244 L186 244 L182 306 L154 306 L150 274 L146 306 L118 306 Z" :fill="bottomColor" />
          </template>
          <template v-else>
            <rect x="114" y="242" width="72" height="16" rx="4" :fill="shade(bottomColor, -0.08)" />
            <path d="M116 254 L146 254 L144 402 L122 402 Z" :fill="bottomColor" />
            <path d="M154 254 L184 254 L178 402 L156 402 Z" :fill="bottomColor" />
          </template>
        </template>
        <template v-else>
          <rect x="114" y="244" width="72" height="14" rx="4" fill="#d9cbb8" />
        </template>

        <template v-if="shoes">
          <path d="M118 400 Q134 396 144 404 L146 418 Q134 426 112 424 Q108 412 118 400 Z" :fill="shoesColor" />
          <path d="M182 400 Q166 396 156 404 L154 418 Q166 426 188 424 Q192 412 182 400 Z" :fill="shoesColor" />
        </template>
        <template v-else>
          <path d="M118 400 Q134 396 144 404 L146 418 Q134 426 112 424 Q108 412 118 400 Z" fill="#efe8dc" />
          <path d="M182 400 Q166 396 156 404 L154 418 Q166 426 188 424 Q192 412 182 400 Z" fill="#efe8dc" />
        </template>

        <template v-if="accessory">
          <template v-if="isArt(accessory, 'earring')">
            <circle cx="119" cy="100" r="3" :fill="accessoryColor" />
            <circle cx="181" cy="100" r="3" :fill="accessoryColor" />
          </template>
          <template v-else-if="isArt(accessory, 'necklace')">
            <path d="M134 136 Q150 158 166 136" fill="none" :stroke="accessoryColor" stroke-width="2.4" />
            <circle cx="150" cy="157" r="3.4" :fill="accessoryColor" />
          </template>
          <template v-else-if="isArt(accessory, 'cap', 'hat')">
            <path d="M120 70 Q150 44 180 70 L178 78 Q150 66 122 78 Z" :fill="accessoryColor" />
            <path d="M176 76 Q196 76 202 84 L176 86 Z" :fill="shade(accessoryColor, -0.14)" />
          </template>
          <template v-else-if="isArt(accessory, 'hairclip')">
            <rect x="168" y="62" width="14" height="5" rx="2" :fill="accessoryColor" transform="rotate(20 175 64)" />
          </template>
          <template v-else>
            <circle cx="150" cy="151" r="4" :fill="accessoryColor" />
          </template>
        </template>

        <template v-if="bag">
          <path d="M120 152 Q160 186 190 262" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="5" />
          <rect x="174" y="258" width="40" height="46" rx="8" :fill="bagColor" />
          <path d="M182 258 Q194 242 206 258" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="3" />
        </template>

        <template v-if="audio">
          <template v-if="isArt(audio, 'headphone', 'headphones')">
            <path d="M116 88 Q150 42 184 88" fill="none" :stroke="audioColor" stroke-width="6" stroke-linecap="round" />
            <rect x="110" y="82" width="12" height="24" rx="5" :fill="audioColor" />
            <rect x="178" y="82" width="12" height="24" rx="5" :fill="audioColor" />
          </template>
          <template v-else>
            <circle cx="120" cy="92" r="4" :fill="audioColor" />
            <circle cx="180" cy="92" r="4" :fill="audioColor" />
            <path d="M124 96 Q150 112 176 96" fill="none" :stroke="audioColor" stroke-width="1.6" opacity="0.55" />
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
const skinDark = '#b87e55'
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
