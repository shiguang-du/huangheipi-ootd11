<template>
  <div class="figure-wrap">
    <svg viewBox="0 0 300 470" class="figure" role="img" aria-label="所选单品的上身效果示意图">
      <defs>
        <radialGradient id="figBg" cx="50%" cy="34%" r="76%">
          <stop offset="0%" stop-color="#fffdf8" />
          <stop offset="100%" stop-color="#f0e6d6" />
        </radialGradient>
        <linearGradient id="figFace" gradientUnits="userSpaceOnUse" x1="120" y1="50" x2="180" y2="130">
          <stop offset="0%" :stop-color="shade(skin, 0.2)" />
          <stop offset="60%" :stop-color="skin" />
          <stop offset="100%" :stop-color="shade(skin, -0.14)" />
        </linearGradient>
        <linearGradient id="figHair" gradientUnits="userSpaceOnUse" x1="104" y1="34" x2="196" y2="190">
          <stop offset="0%" :stop-color="shade(hair, 0.28)" />
          <stop offset="100%" :stop-color="hair" />
        </linearGradient>
        <linearGradient id="figTop" gradientUnits="userSpaceOnUse" x1="114" y1="144" x2="186" y2="248">
          <stop offset="0%" :stop-color="shade(topColor, 0.18)" />
          <stop offset="100%" :stop-color="shade(topColor, -0.16)" />
        </linearGradient>
        <linearGradient id="figBottom" gradientUnits="userSpaceOnUse" x1="126" y1="240" x2="174" y2="412">
          <stop offset="0%" :stop-color="shade(bottomColor, 0.16)" />
          <stop offset="100%" :stop-color="shade(bottomColor, -0.16)" />
        </linearGradient>
        <linearGradient id="figOuter" gradientUnits="userSpaceOnUse" x1="112" y1="144" x2="188" y2="250">
          <stop offset="0%" :stop-color="shade(outerColor, 0.18)" />
          <stop offset="100%" :stop-color="shade(outerColor, -0.18)" />
        </linearGradient>
        <linearGradient id="figShoe" gradientUnits="userSpaceOnUse" x1="116" y1="404" x2="184" y2="436">
          <stop offset="0%" :stop-color="shade(shoesColor, 0.18)" />
          <stop offset="100%" :stop-color="shade(shoesColor, -0.16)" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="284" height="454" rx="22" fill="url(#figBg)" />
      <circle cx="150" cy="182" r="104" fill="#ffffff" opacity="0.5" />
      <path d="M40 92 Q56 66 82 70 M44 108 Q52 132 74 138" fill="none" stroke="#d9c7ac" stroke-width="2" opacity="0.45" stroke-linecap="round" />
      <path d="M262 118 Q246 96 224 100 M258 136 Q250 156 232 160" fill="none" stroke="#d9c7ac" stroke-width="2" opacity="0.45" stroke-linecap="round" />
      <ellipse cx="150" cy="438" rx="86" ry="9" fill="#d8c8b2" opacity="0.5" />

      <!-- 双肩包：包体在背后，肩带跨肩；身侧露出一角包体以提升正面辨识度 -->
      <g v-if="bagType === 'backpack'">
        <path d="M116 196 Q104 200 105 224 L108 252 Q120 258 132 250 L128 214 Q124 200 116 196 Z" :fill="shade(bagColor, -0.08)" />
        <path d="M116 196 Q104 200 105 224 M108 252 Q120 258 132 250" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.6" />
        <path d="M126 146 Q116 176 124 224" fill="none" :stroke="shade(bagColor, -0.15)" stroke-width="7" stroke-linecap="round" />
        <path d="M174 146 Q184 176 176 224" fill="none" :stroke="shade(bagColor, -0.15)" stroke-width="7" stroke-linecap="round" />
        <path d="M126 146 Q116 176 124 224 M174 146 Q184 176 176 224" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2" stroke-linecap="round" />
      </g>

      <g class="figure-layer">
        <!-- 1. 后层头发 -->
        <path d="M106 118 C100 54 124 34 150 34 C176 34 200 54 194 118 L198 180 C192 192 178 192 176 176 L174 112 C170 76 130 76 126 112 L124 176 C122 192 108 192 102 180 Z" fill="url(#figHair)" />

        <!-- 2. 连帽衫帽子：放下状态，堆在肩颈后，头顶完全露出头发 -->
        <template v-if="hoodItem">
          <path d="M113 151 Q108 126 128 123 Q150 117 172 123 Q192 126 187 151 Q168 142 150 142 Q132 142 113 151 Z" :fill="shade(hoodColor, -0.3)" />
          <path d="M120 148 Q116 130 132 128 Q150 123 168 128 Q184 130 180 148 Q166 140 150 140 Q134 140 120 148 Z" :fill="shade(hoodColor, -0.14)" />
        </template>

        <!-- 3. 腿 -->
        <path d="M128 246 L149 246 L146 412 L131 412 Z" :fill="shade(skin, -0.04)" />
        <path d="M151 246 L172 246 L169 412 L154 412 Z" :fill="shade(skin, -0.04)" />
        <path d="M139 252 L138 408 M161 252 L162 408" stroke="rgba(0,0,0,0.05)" stroke-width="1.2" fill="none" />

        <!-- 4. 手臂 -->
        <path d="M124 148 L112 234 Q111 242 119 243 L126 240 L132 156 Z" :fill="shade(skin, -0.05)" />
        <path d="M176 148 L188 234 Q189 242 181 243 L174 240 L168 156 Z" :fill="shade(skin, -0.05)" />

        <!-- 5. 上衣袖子：先画，稍后被衣身盖住肩部接缝，颜色与衣身共享渐变 -->
        <template v-if="top">
          <path d="M119 146 L105 233 Q104 241 113 242 L123 238 L129 158 Z" fill="url(#figTop)" />
          <path d="M181 146 L195 233 Q196 241 187 242 L177 238 L171 158 Z" fill="url(#figTop)" />
          <path d="M120 150 L108 232 M180 150 L192 232" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.4" />
        </template>

        <!-- 6. 躯干皮肤（领口处自然露出） -->
        <path d="M116 144 Q150 136 184 144 L180 252 L120 252 Z" :fill="shade(skin, -0.05)" />

        <!-- 7. 脖子 -->
        <path d="M140 114 L160 114 L162 148 Q150 156 138 148 Z" :fill="shade(skin, -0.1)" />
        <path d="M140 114 Q150 124 160 114 L160 122 Q150 132 140 122 Z" :fill="shade(skin, -0.24)" opacity="0.42" />

        <!-- 8. 耳朵、脸、五官 -->
        <ellipse cx="120" cy="95" rx="5.5" ry="8.5" :fill="skin" />
        <ellipse cx="180" cy="95" rx="5.5" ry="8.5" :fill="skin" />
        <path d="M150 50 C131 50 120 66 120 87 C120 108 133 122 150 126 C167 122 180 108 180 87 C180 66 169 50 150 50 Z" fill="url(#figFace)" />
        <path d="M119 87 C116 58 132 42 150 42 C170 42 185 58 181 87 C176 70 166 62 152 62 C140 62 130 68 119 87 Z" fill="url(#figHair)" />
        <path d="M150 42 C146 56 138 66 132 74" fill="none" :stroke="shade(hair, 0.32)" stroke-width="2.2" opacity="0.5" stroke-linecap="round" />
        <path d="M158 44 C164 58 170 66 174 74" fill="none" :stroke="shade(hair, 0.22)" stroke-width="1.6" opacity="0.4" stroke-linecap="round" />
        <path d="M131 82 Q137 78 143 82 M157 82 Q163 78 169 82" fill="none" :stroke="shade(hair, 0.12)" stroke-width="2.2" stroke-linecap="round" />
        <path d="M130 94 Q136 88 143 94 Q136 100 130 94 Z M157 94 Q164 88 170 94 Q164 100 157 94 Z" fill="#fffaf4" />
        <circle cx="136.5" cy="94" r="3.4" fill="#4a3128" />
        <circle cx="163.5" cy="94" r="3.4" fill="#4a3128" />
        <circle cx="137.8" cy="92.8" r="1.2" fill="#ffffff" />
        <circle cx="164.8" cy="92.8" r="1.2" fill="#ffffff" />
        <path d="M130 93 Q136 87 143 93 M157 93 Q164 87 170 93" fill="none" stroke="#4a3128" stroke-width="1" stroke-linecap="round" />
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

        <!-- 10. 上衣衣身：盖住袖子肩部接缝，U 形领露出脖子 -->
        <template v-if="top">
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146 L186 160 Q180 174 177 202 L175 244 Q150 250 125 244 L123 202 Q120 174 114 160 Z" fill="url(#figTop)" />
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146" fill="none" :stroke="shade(topColor, -0.22)" stroke-width="2.4" stroke-linecap="round" />
          <template v-if="isArt(top, 'hoodie')">
            <path d="M143 168 L141 190 M157 168 L159 190" stroke="#f6eee2" stroke-width="1.6" stroke-linecap="round" fill="none" />
            <circle cx="141" cy="191" r="2" fill="#f6eee2" />
            <circle cx="159" cy="191" r="2" fill="#f6eee2" />
          </template>
          <template v-else-if="isArt(top, 'shirt', 'knit', 'blouse')">
            <path d="M150 166 L150 236" stroke="rgba(255,255,255,0.2)" stroke-width="1.4" />
          </template>
          <path d="M125 237 Q150 243 175 237 L175 244 Q150 250 125 244 Z" :fill="shade(topColor, -0.2)" opacity="0.35" />
        </template>
        <template v-else>
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146 L186 160 Q180 174 177 202 L175 244 Q150 250 125 244 L123 202 Q120 174 114 160 Z" fill="#e8dfd1" />
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146" fill="none" stroke="#d6c8b4" stroke-width="2.4" stroke-linecap="round" />
          <path d="M119 146 L105 233 Q104 241 113 242 L123 238 L129 158 Z" fill="#e8dfd1" />
          <path d="M181 146 L195 233 Q196 241 187 242 L177 238 L171 158 Z" fill="#e8dfd1" />
        </template>

        <!-- 11. 外套 -->
        <template v-if="outer">
          <path d="M181 146 L195 233 Q196 241 187 242 L177 238 L171 158 Z" fill="url(#figOuter)" />
          <path d="M119 146 L105 233 Q104 241 113 242 L123 238 L129 158 Z" fill="url(#figOuter)" />
          <path d="M114 144 Q132 139 141 152 L150 172 L159 152 Q168 139 186 144 L188 160 Q182 176 180 206 L178 248 Q150 254 122 248 L120 206 Q118 176 112 160 Z" fill="url(#figOuter)" />
          <path d="M136 146 L150 168 L132 162 Z M164 146 L150 168 L168 162 Z" :fill="shade(outerColor, -0.2)" />
          <circle cx="145" cy="198" r="1.5" :fill="shade(outerColor, 0.5)" />
          <circle cx="155" cy="198" r="1.5" :fill="shade(outerColor, 0.5)" />
        </template>

        <!-- 12. 鞋子：按单品 id 画不同鞋型 -->
        <template v-if="shoes">
          <!-- 帆布鞋 -->
          <g v-if="shoeType === 'canvas'">
            <path d="M131 406 L148 406 L149 424 Q149 432 134 433 Q118 433 118 425 Q118 414 131 406 Z" fill="url(#figShoe)" />
            <path d="M169 406 L152 406 L151 424 Q151 432 166 433 Q182 433 182 425 Q182 414 169 406 Z" fill="url(#figShoe)" />
            <path d="M118 426 Q134 434 149 426 M151 426 Q166 434 182 426" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="3" />
          </g>
          <!-- 板鞋：扁长、平底、鞋头略尖 -->
          <g v-else-if="shoeType === 'sneaker'">
            <path d="M131 409 L148 409 L150 427 Q150 432 142 432 L119 432 Q113 430 115 423 Q120 413 131 409 Z" fill="url(#figShoe)" />
            <path d="M169 409 L152 409 L150 427 Q150 432 158 432 L181 432 Q187 430 185 423 Q180 413 169 409 Z" fill="url(#figShoe)" />
            <path d="M115 429 Q133 435 150 429 M150 429 Q167 435 185 429" fill="none" stroke="#f4f1ea" stroke-width="3.4" />
            <path d="M126 415 L138 417 M126 420 L138 422 M174 415 L162 417 M174 420 L162 422" stroke="rgba(255,255,255,0.5)" stroke-width="1.2" />
          </g>
          <!-- 短靴：高帮包脚踝 -->
          <g v-else-if="shoeType === 'boots'">
            <path d="M131 384 L147 384 L148 422 Q148 432 133 433 Q117 433 117 424 L118 390 Q123 384 131 384 Z" fill="url(#figShoe)" />
            <path d="M169 384 L153 384 L152 422 Q152 432 167 433 Q183 433 183 424 L182 390 Q177 384 169 384 Z" fill="url(#figShoe)" />
            <path d="M131 390 L131 416 M169 390 L169 416" stroke="rgba(0,0,0,0.18)" stroke-width="1.4" />
            <path d="M118 425 Q133 434 148 425 M152 425 Q167 434 182 425" fill="none" stroke="rgba(0,0,0,0.16)" stroke-width="2.4" />
          </g>
          <!-- 系带帆布鞋：交叉鞋带 + 橡胶鞋头 -->
          <g v-else>
            <path d="M131 406 L148 406 L149 424 Q149 432 134 433 Q118 433 118 425 Q118 414 131 406 Z" fill="url(#figShoe)" />
            <path d="M169 406 L152 406 L151 424 Q151 432 166 433 Q182 433 182 425 Q182 414 169 406 Z" fill="url(#figShoe)" />
            <path d="M125 411 L140 415 M140 411 L125 415 M127 417 L142 421 M142 417 L127 421 M175 411 L160 415 M160 411 L175 415 M173 417 L158 421 M158 417 L173 421" stroke="rgba(255,255,255,0.75)" stroke-width="1.3" stroke-linecap="round" />
            <path d="M118 426 Q122 433 134 433 M182 426 Q178 433 166 433" fill="none" stroke="#f4f1ea" stroke-width="3.2" />
          </g>
        </template>
        <template v-else>
          <path d="M131 406 L148 406 L149 424 Q149 432 134 433 Q118 433 118 425 Q118 414 131 406 Z" fill="#f0e8dc" />
          <path d="M169 406 L152 406 L151 424 Q151 432 166 433 Q182 433 182 425 Q182 414 169 406 Z" fill="#f0e8dc" />
        </template>

        <!-- 13. 配饰 -->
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
          <template v-else-if="isArt(accessory, 'cap')">
            <path d="M118 72 Q150 44 182 72 L180 80 Q150 68 120 80 Z" :fill="accessoryColor" />
            <path d="M178 78 Q200 78 206 86 L178 88 Z" :fill="shade(accessoryColor, -0.16)" />
            <path d="M132 60 Q150 50 168 60" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" />
          </template>
          <template v-else-if="isArt(accessory, 'hat')">
            <path d="M114 82 Q150 40 186 82 Q150 74 114 82 Z" :fill="accessoryColor" />
            <path d="M108 84 Q150 96 192 84 Q150 104 108 84 Z" :fill="shade(accessoryColor, -0.14)" />
          </template>
          <template v-else-if="isArt(accessory, 'hairclip')">
            <rect x="166" y="60" width="16" height="6" rx="3" :fill="accessoryColor" transform="rotate(18 174 63)" />
          </template>
          <template v-else>
            <circle cx="150" cy="164" r="4.5" :fill="accessoryColor" />
          </template>
        </template>

        <!-- 14. 包袋：按单品 id 画不同包型 -->
        <template v-if="bag && bagType !== 'backpack'">
          <!-- 托特包：软方包 + 两条长提手 -->
          <g v-if="bagType === 'tote'">
            <path d="M176 258 Q184 238 196 252 M188 258 Q196 238 208 252" fill="none" :stroke="shade(bagColor, -0.18)" stroke-width="3" />
            <path d="M172 258 L214 258 L210 302 Q193 308 176 302 Z" :fill="bagColor" />
            <path d="M172 258 L214 258" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
          </g>
          <!-- 牛皮纸袋：上宽下窄 + 折边 -->
          <g v-else-if="bagType === 'kraft'">
            <path d="M172 258 L214 258 L208 302 L178 302 Z" :fill="bagColor" />
            <path d="M172 258 L214 258 L210 268 L176 268 Z" :fill="shade(bagColor, -0.16)" />
            <path d="M178 268 L182 302 M208 268 L204 302" stroke="rgba(0,0,0,0.1)" stroke-width="1.4" />
            <path d="M186 258 Q193 246 200 258" fill="none" :stroke="shade(bagColor, -0.25)" stroke-width="2.4" />
          </g>
          <!-- 斜挎小方包兜底 -->
          <g v-else>
            <path d="M120 158 Q156 190 186 254" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="3.5" />
            <rect x="172" y="252" width="40" height="44" rx="9" :fill="bagColor" />
            <path d="M181 252 Q192 236 203 252" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="2.6" />
          </g>
        </template>

        <!-- 15. 耳机 -->
        <template v-if="audio">
          <template v-if="isArt(audio, 'headphone', 'headphones')">
            <path d="M114 94 Q150 38 186 94" fill="none" :stroke="audioColor" stroke-width="7" stroke-linecap="round" />
            <rect x="107" y="86" width="14" height="28" rx="7" :fill="audioColor" />
            <rect x="179" y="86" width="14" height="28" rx="7" :fill="audioColor" />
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

const isHoodie = (item) => isArt(item, 'hoodie', 'hood')
const hoodItem = computed(() => (isHoodie(top.value) ? top.value : isHoodie(outer.value) ? outer.value : null))
const hoodColor = computed(() => figureColor(hoodItem.value, topColor.value))

// 包型：按单品 id/art 区分，让每个产品形状不同
const bagType = computed(() => {
  const item = bag.value
  if (!item) return ''
  const id = Number(item.id)
  if (id === 31 || isArt(item, 'backpack')) return 'backpack'
  if (id === 30) return 'kraft'
  if (id === 29 || isArt(item, 'tote')) return 'tote'
  return 'tote'
})

// 鞋型：按单品 id/art 区分
const shoeType = computed(() => {
  const item = shoes.value
  if (!item) return ''
  const id = Number(item.id)
  if (id === 20 || isArt(item, 'sneaker')) return 'sneaker'
  if (id === 21 || isArt(item, 'boots')) return 'boots'
  if (id === 22) return 'lace'
  if (id === 19 || isArt(item, 'canvas')) return 'canvas'
  return 'canvas'
})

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
