<template>
  <div class="figure-wrap">
    <svg viewBox="0 0 320 500" class="figure" role="img" aria-label="所选单品的穿搭效果">
      <defs>
        <radialGradient :id="gid('figBg')" cx="50%" cy="28%" r="82%">
          <stop offset="0%" stop-color="#fffdf9" />
          <stop offset="100%" stop-color="#eee2d0" />
        </radialGradient>
        <radialGradient :id="gid('figFloor')" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9a68e" stop-opacity="0.5" />
          <stop offset="100%" stop-color="#b9a68e" stop-opacity="0" />
        </radialGradient>

        <!-- 皮肤：横向圆柱明暗，塑造体积 -->
        <linearGradient :id="gid('skinTrunk')" gradientUnits="userSpaceOnUse" x1="136" y1="0" x2="184" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.22)" />
          <stop offset="28%" :stop-color="shade(skin, 0.12)" />
          <stop offset="58%" :stop-color="skin" />
          <stop offset="100%" :stop-color="shade(skin, -0.24)" />
        </linearGradient>
        <linearGradient :id="gid('skinLegL')" gradientUnits="userSpaceOnUse" x1="142" y1="0" x2="158" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.2)" />
          <stop offset="45%" :stop-color="shade(skin, 0.1)" />
          <stop offset="100%" :stop-color="shade(skin, -0.14)" />
        </linearGradient>
        <linearGradient :id="gid('skinLegR')" gradientUnits="userSpaceOnUse" x1="162" y1="0" x2="178" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.24)" />
          <stop offset="45%" :stop-color="shade(skin, 0.06)" />
          <stop offset="100%" :stop-color="shade(skin, -0.18)" />
        </linearGradient>
        <linearGradient :id="gid('skinArmL')" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="150" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.22)" />
          <stop offset="48%" :stop-color="shade(skin, 0.1)" />
          <stop offset="100%" :stop-color="shade(skin, -0.14)" />
        </linearGradient>
        <linearGradient :id="gid('skinArmR')" gradientUnits="userSpaceOnUse" x1="170" y1="0" x2="200" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.24)" />
          <stop offset="48%" :stop-color="shade(skin, 0.06)" />
          <stop offset="100%" :stop-color="shade(skin, -0.18)" />
        </linearGradient>
        <linearGradient :id="gid('skinNeck')" gradientUnits="userSpaceOnUse" x1="148" y1="0" x2="172" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.28)" />
          <stop offset="40%" :stop-color="shade(skin, 0.06)" />
          <stop offset="100%" :stop-color="shade(skin, -0.22)" />
        </linearGradient>
        <radialGradient :id="gid('faceGrad')" gradientUnits="userSpaceOnUse" cx="148" cy="80" r="50">
          <stop offset="0%" :stop-color="shade(skin, 0.18)" />
          <stop offset="58%" :stop-color="skin" />
          <stop offset="100%" :stop-color="shade(skin, -0.26)" />
        </radialGradient>

        <!-- 头发：上亮下暗，带自然发色层次 -->
        <linearGradient :id="gid('hairGrad')" gradientUnits="userSpaceOnUse" x1="124" y1="44" x2="196" y2="216">
          <stop offset="0%" :stop-color="shade(hair, 0.42)" />
          <stop offset="34%" :stop-color="shade(hair, 0.12)" />
          <stop offset="70%" :stop-color="hair" />
          <stop offset="100%" :stop-color="shade(hair, -0.3)" />
        </linearGradient>
        <linearGradient :id="gid('hairSide')" gradientUnits="userSpaceOnUse" x1="124" y1="0" x2="146" y2="0">
          <stop offset="0%" :stop-color="shade(hair, -0.24)" />
          <stop offset="55%" :stop-color="shade(hair, 0.14)" />
          <stop offset="100%" :stop-color="shade(hair, -0.1)" />
        </linearGradient>

        <!-- 衣服：躯干与袖子共享横向坐标系，明暗连续 -->
        <linearGradient :id="gid('topGrad')" gradientUnits="userSpaceOnUse" x1="118" y1="0" x2="202" y2="0">
          <stop offset="0%" :stop-color="shade(topColor, -0.32)" />
          <stop offset="24%" :stop-color="shade(topColor, 0.16)" />
          <stop offset="54%" :stop-color="topColor" />
          <stop offset="100%" :stop-color="shade(topColor, -0.34)" />
        </linearGradient>
        <linearGradient :id="gid('bottomGrad')" gradientUnits="userSpaceOnUse" x1="138" y1="0" x2="182" y2="0">
          <stop offset="0%" :stop-color="shade(bottomColor, -0.3)" />
          <stop offset="32%" :stop-color="shade(bottomColor, 0.14)" />
          <stop offset="100%" :stop-color="shade(bottomColor, -0.28)" />
        </linearGradient>
        <linearGradient :id="gid('outerGrad')" gradientUnits="userSpaceOnUse" x1="116" y1="0" x2="204" y2="0">
          <stop offset="0%" :stop-color="shade(outerColor, -0.34)" />
          <stop offset="24%" :stop-color="shade(outerColor, 0.16)" />
          <stop offset="54%" :stop-color="outerColor" />
          <stop offset="100%" :stop-color="shade(outerColor, -0.36)" />
        </linearGradient>
        <linearGradient :id="gid('shoeGrad')" gradientUnits="userSpaceOnUse" x1="134" y1="0" x2="186" y2="0">
          <stop offset="0%" :stop-color="shade(shoesColor, -0.28)" />
          <stop offset="42%" :stop-color="shade(shoesColor, 0.14)" />
          <stop offset="100%" :stop-color="shade(shoesColor, -0.26)" />
        </linearGradient>
      </defs>

      <!-- 影棚背景与地面 -->
      <rect x="10" y="10" width="300" height="480" rx="24" :fill="gurl('figBg')" />
      <ellipse cx="160" cy="452" rx="70" ry="12" :fill="gurl('figFloor')" />

      <!-- 双肩包：包体在身后 -->
      <g v-if="bagType === 'backpack'">
        <path d="M124 190 Q112 196 113 222 L116 252 Q130 258 140 250 L136 210 Q132 194 124 190 Z" :fill="shade(bagColor, -0.12)" />
        <path d="M136 124 Q126 158 132 210 M184 124 Q194 158 188 210" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="7" stroke-linecap="round" />
        <path d="M136 124 Q126 158 132 210 M184 124 Q194 158 188 210" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.8" stroke-linecap="round" />
      </g>

      <g class="figure-layer">
        <!-- 后层头发：自然披在肩后，发尾收拢 -->
        <path d="M160 44 C132 44 120 68 122 98 C120 138 126 176 134 202 Q139 212 145 202 C137 172 137 138 138 116 L182 116 C183 138 183 172 175 202 Q181 212 186 202 C194 176 200 138 198 98 C200 68 188 44 160 44 Z" :fill="gurl('hairGrad')" />
        <path d="M128 100 C128 140 132 172 138 196 M192 100 C192 140 188 172 182 196" fill="none" :stroke="shade(hair, 0.28)" stroke-width="1.5" opacity="0.38" stroke-linecap="round" />

        <!-- 连帽衫兜帽：放下堆在肩后 -->
        <template v-if="hoodItem">
          <path d="M122 142 Q118 118 140 116 Q160 110 180 116 Q202 118 198 142 Q180 132 160 132 Q140 132 122 142 Z" :fill="shade(hoodColor, -0.34)" />
          <path d="M128 139 Q125 121 141 119 Q160 114 179 119 Q195 121 192 139 Q176 130 160 130 Q144 130 128 139 Z" :fill="shade(hoodColor, -0.12)" />
        </template>

        <!-- 腿：圆柱渐变 + 高光 -->
        <path d="M143 226 L158 226 L156 428 L146 428 Z" :fill="gurl('skinLegL')" />
        <path d="M162 226 L177 226 L174 428 L164 428 Z" :fill="gurl('skinLegR')" />
        <path d="M148 238 L147 420 M172 238 L173 420" stroke="rgba(255,255,255,0.14)" stroke-width="2.2" fill="none" />
        <ellipse cx="150" cy="326" rx="4.5" ry="6" fill="rgba(255,255,255,0.1)" />
        <ellipse cx="170" cy="326" rx="4.5" ry="6" fill="rgba(255,255,255,0.07)" />

        <!-- 下装 -->
        <template v-if="bottom">
          <template v-if="isArt(bottom, 'skirt')">
            <path d="M140 224 L180 224 L200 322 Q160 336 120 322 Z" :fill="gurl('bottomGrad')" />
            <path d="M152 228 L138 326 M160 228 L160 330 M168 228 L182 326" stroke="rgba(255,255,255,0.14)" stroke-width="2" fill="none" />
            <path d="M146 230 L142 328 M174 230 L178 328" stroke="rgba(0,0,0,0.09)" stroke-width="1.4" fill="none" />
            <path d="M140 224 L180 224" stroke="rgba(255,255,255,0.24)" stroke-width="2.4" />
          </template>
          <template v-else-if="isArt(bottom, 'shorts')">
            <path d="M140 224 L180 224 L179 288 L162 288 L160 268 L158 288 L141 288 Z" :fill="gurl('bottomGrad')" />
            <path d="M160 228 L160 268" stroke="rgba(0,0,0,0.14)" stroke-width="1.6" />
            <path d="M140 224 L180 224" stroke="rgba(255,255,255,0.22)" stroke-width="2.2" />
          </template>
          <template v-else>
            <path d="M139 222 Q160 228 181 222 L181 238 Q160 244 139 238 Z" :fill="shade(bottomColor, -0.18)" />
            <path d="M140 232 L157 234 L156 428 L142 428 Z" :fill="gurl('bottomGrad')" />
            <path d="M163 234 L180 232 L178 428 L164 428 Z" :fill="gurl('bottomGrad')" />
            <path d="M148 240 L147 422 M172 240 L173 422" stroke="rgba(255,255,255,0.14)" stroke-width="2" fill="none" />
            <path d="M160 242 L160 424" stroke="rgba(0,0,0,0.12)" stroke-width="1.6" />
            <path d="M144 236 L143 248 M176 236 L177 248" stroke="rgba(0,0,0,0.1)" stroke-width="1.2" />
          </template>
        </template>

        <!-- 鞋子：按单品画真实鞋型 -->
        <template v-if="shoes">
          <g v-if="shoeType === 'boots'">
            <!-- 短靴：高筒包脚踝 -->
            <path d="M143 392 L158 392 L159 442 L144 442 Z" :fill="gurl('shoeGrad')" />
            <path d="M177 392 L162 392 L161 442 L176 442 Z" :fill="gurl('shoeGrad')" />
            <path d="M143 392 L158 392 M177 392 L162 392" stroke="rgba(0,0,0,0.16)" stroke-width="1.6" />
            <path d="M144 436 L159 436 L161 448 Q160 452 148 452 L137 452 Q133 450 135 444 Z" :fill="gurl('shoeGrad')" />
            <path d="M176 436 L161 436 L159 448 Q160 452 172 452 L183 452 Q187 450 185 444 Z" :fill="gurl('shoeGrad')" />
            <path d="M135 447 Q134 453 147 453 L159 452 Q163 451 161 447 M185 447 Q186 453 173 453 L161 452 Q157 451 159 447" fill="none" stroke="#efe9df" stroke-width="2.6" />
            <path d="M147 398 L148 432 M173 398 L172 432" stroke="rgba(255,255,255,0.16)" stroke-width="1.6" />
          </g>
          <g v-else-if="shoeType === 'sneaker' || shoeType === 'lace'">
            <!-- 板鞋/系带鞋：鞋面 + 白鞋底 + 鞋带 -->
            <path d="M144 424 L157 424 L160 442 Q150 447 136 442 Z" :fill="gurl('shoeGrad')" />
            <path d="M176 424 L163 424 L160 442 Q170 447 184 442 Z" :fill="gurl('shoeGrad')" />
            <path d="M136 441 Q135 449 147 450 L158 450 Q163 449 161 442 Q150 447 136 441 Z" fill="#f7f3ec" />
            <path d="M184 441 Q185 449 173 450 L162 450 Q157 449 159 442 Q170 447 184 441 Z" fill="#f7f3ec" />
            <path d="M145 428 L154 431 M145 433 L154 436 M175 428 L166 431 M175 433 L166 436" stroke="rgba(255,255,255,0.82)" stroke-width="1.4" stroke-linecap="round" />
            <path d="M138 439 Q148 443 158 439 M182 439 Q172 443 162 439" fill="none" stroke="rgba(0,0,0,0.14)" stroke-width="1.2" />
            <circle cx="147" cy="427" r="1" fill="rgba(0,0,0,0.2)" /><circle cx="173" cy="427" r="1" fill="rgba(0,0,0,0.2)" />
          </g>
          <g v-else>
            <!-- 帆布鞋：圆头 + 厚白底 + 侧面 -->
            <path d="M144 424 L157 424 L159 440 Q159 447 147 448 L137 448 Q133 446 135 440 Z" :fill="gurl('shoeGrad')" />
            <path d="M176 424 L163 424 L161 440 Q161 447 173 448 L183 448 Q187 446 185 440 Z" :fill="gurl('shoeGrad')" />
            <path d="M135 443 Q135 451 146 451 L158 451 Q162 450 160 443 Q148 449 135 443 Z" fill="#f7f3ec" />
            <path d="M185 443 Q185 451 174 451 L162 451 Q158 450 160 443 Q172 449 185 443 Z" fill="#f7f3ec" />
            <path d="M144 429 L155 431 M144 434 L154 436 M176 429 L165 431 M176 434 L166 436" stroke="rgba(255,255,255,0.75)" stroke-width="1.2" stroke-linecap="round" />
            <path d="M140 439 Q136 440 136 445 M180 439 Q184 440 184 445" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="1" />
          </g>
        </template>
        <template v-else>
          <path d="M144 424 L157 424 L159 440 Q159 447 147 448 L137 448 Q133 446 135 440 Z" fill="#efe7db" />
          <path d="M176 424 L163 424 L161 440 Q161 447 173 448 L183 448 Q187 446 185 440 Z" fill="#e8dfd0" />
          <path d="M135 443 Q135 451 146 451 L158 451 Q162 450 160 443 Z M185 443 Q185 451 174 451 L162 451 Q158 450 160 443 Z" fill="#f7f3ec" />
        </template>

        <!-- 躯干皮肤 -->
        <path d="M136 120 Q160 114 184 120 L180 236 L140 236 Z" :fill="gurl('skinTrunk')" />
        <path d="M148 118 Q160 126 172 118 L171 123 Q160 131 149 123 Z" :fill="shade(skin, -0.24)" opacity="0.4" />

        <!-- 手臂：画在袖子之下，被袖子完整包住，仅袖口下露出手腕 -->
        <path d="M138 126 L124 272 Q123 280 130 281 L136 278 L148 138 Z" :fill="gurl('skinArmL')" />
        <path d="M182 126 L196 272 Q197 280 190 281 L184 278 L172 138 Z" :fill="gurl('skinArmR')" />

        <!-- 上衣袖子：盖住手臂与躯干边缘 -->
        <template v-if="top">
          <path d="M137 124 L121 274 Q120 283 130 284 L139 280 L150 138 Z" :fill="gurl('topGrad')" />
          <path d="M183 124 L199 274 Q200 283 190 284 L181 280 L170 138 Z" :fill="gurl('topGrad')" />
          <path d="M132 140 L124 270 M188 140 L196 270" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
          <path d="M143 142 L137 270 M177 142 L183 270" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1.6" />
          <path d="M121 274 Q126 282 130 284 L139 280 L138 273 Z" :fill="shade(topColor, -0.28)" />
          <path d="M199 274 Q194 282 190 284 L181 280 L182 273 Z" :fill="shade(topColor, -0.28)" />
        </template>

        <!-- 上衣衣身：U 形领 -->
        <template v-if="top">
          <path d="M136 122 Q148 116 158 132 Q160 135 162 132 Q172 116 184 122 L188 138 Q184 156 182 188 L180 240 Q160 246 140 240 L138 188 Q136 156 132 138 Z" :fill="gurl('topGrad')" />
          <path d="M136 122 Q148 116 158 132 Q160 135 162 132 Q172 116 184 122" fill="none" :stroke="shade(topColor, -0.32)" stroke-width="2.4" stroke-linecap="round" />
          <path d="M158 132 Q160 135 162 132 Q160 140 158 132 Z" :fill="shade(topColor, -0.36)" opacity="0.5" />
          <path d="M148 148 Q152 184 150 226 M172 148 Q168 184 170 226" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.8" />
          <path d="M140 236 Q160 242 180 236 L180 240 Q160 246 140 240 Z" :fill="shade(topColor, -0.3)" opacity="0.4" />
          <template v-if="isArt(top, 'hoodie')">
            <path d="M152 150 L150 172 M168 150 L170 172" stroke="#f6eee2" stroke-width="1.6" stroke-linecap="round" fill="none" />
            <circle cx="150" cy="173" r="2" fill="#f6eee2" />
            <circle cx="170" cy="173" r="2" fill="#f6eee2" />
          </template>
          <template v-else-if="isArt(top, 'shirt', 'knit', 'blouse')">
            <path d="M160 140 L160 232" stroke="rgba(255,255,255,0.16)" stroke-width="1.4" />
          </template>
        </template>
        <template v-else>
          <path d="M136 122 Q148 116 158 132 Q160 135 162 132 Q172 116 184 122 L188 138 Q184 156 182 188 L180 240 Q160 246 140 240 L138 188 Q136 156 132 138 Z" fill="#e8dfd1" />
          <path d="M137 124 L121 274 Q120 283 130 284 L139 280 L150 138 Z" fill="#e8dfd1" />
          <path d="M183 124 L199 274 Q200 283 190 284 L181 280 L170 138 Z" fill="#ddd2c1" />
        </template>

        <!-- 外套：真实长大衣版型 -->
        <template v-if="outer">
          <!-- 大衣袖子：盖住上衣袖子 -->
          <path d="M135 122 L117 278 Q116 288 128 289 L138 284 L150 138 Z" :fill="gurl('outerGrad')" />
          <path d="M185 122 L203 278 Q204 288 192 289 L182 284 L170 138 Z" :fill="gurl('outerGrad')" />
          <path d="M129 140 L122 274 M191 140 L198 274" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="2" />
          <path d="M117 278 Q122 287 128 289 L138 284 L137 277 Z" :fill="shade(outerColor, -0.3)" />
          <path d="M203 278 Q198 287 192 289 L182 284 L183 277 Z" :fill="shade(outerColor, -0.3)" />
          <!-- 大衣衣身：长款，微微收腰后张开 -->
          <path d="M134 120 Q160 114 186 120 L192 140 L188 190 L186 306 Q160 314 134 306 L132 190 L128 140 Z" :fill="gurl('outerGrad')" />
          <!-- 翻领 -->
          <path d="M134 120 L160 156 L146 168 L126 138 Z" :fill="shade(outerColor, -0.2)" />
          <path d="M186 120 L160 156 L174 168 L194 138 Z" :fill="shade(outerColor, -0.24)" />
          <path d="M134 120 L160 156 L146 168 Z M186 120 L160 156 L174 168 Z" fill="none" :stroke="shade(outerColor, -0.38)" stroke-width="1" />
          <!-- 门襟与纽扣 -->
          <path d="M160 156 L160 306" stroke="rgba(0,0,0,0.2)" stroke-width="1.6" />
          <path d="M136 156 Q160 166 184 156" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1" />
          <circle cx="152" cy="186" r="2.4" :fill="shade(outerColor, 0.45)" />
          <circle cx="168" cy="186" r="2.4" :fill="shade(outerColor, 0.35)" />
          <circle cx="152" cy="222" r="2.4" :fill="shade(outerColor, 0.45)" />
          <circle cx="168" cy="222" r="2.4" :fill="shade(outerColor, 0.35)" />
          <circle cx="152" cy="258" r="2.4" :fill="shade(outerColor, 0.45)" />
          <circle cx="168" cy="258" r="2.4" :fill="shade(outerColor, 0.35)" />
          <!-- 口袋 -->
          <path d="M139 248 L153 250 L153 262 L139 260 Z M181 248 L167 250 L167 262 L181 260 Z" fill="rgba(0,0,0,0.09)" />
          <!-- 衣摆 -->
          <path d="M134 306 Q160 314 186 306" fill="none" stroke="rgba(0,0,0,0.16)" stroke-width="1.4" />
          <path d="M160 306 L160 312" stroke="rgba(0,0,0,0.14)" stroke-width="1.2" />
        </template>

        <!-- 脖子 -->
        <path d="M150 108 L170 108 L172 130 Q160 138 148 130 Z" :fill="gurl('skinNeck')" />
        <path d="M150 108 Q160 118 170 108 L170 114 Q160 124 150 114 Z" :fill="shade(skin, -0.3)" opacity="0.38" />

        <!-- 头：耳、脸、五官 -->
        <ellipse cx="136" cy="94" rx="4.5" ry="8" :fill="shade(skin, -0.1)" />
        <ellipse cx="184" cy="94" rx="4.5" ry="8" :fill="shade(skin, -0.16)" />
        <path d="M160 56 C143 56 136 70 136 88 C136 110 147 124 160 124 C173 124 184 110 184 88 C184 70 177 56 160 56 Z" :fill="gurl('faceGrad')" />
        <path d="M176 70 C183 80 182 102 170 116 C178 104 180 82 174 70 Z" :fill="shade(skin, -0.22)" opacity="0.32" />
        <path d="M146 112 Q160 122 174 112 Q168 124 160 125 Q152 124 146 112 Z" :fill="shade(skin, -0.2)" opacity="0.26" />

        <!-- 前发：自然侧分刘海，柔顺贴额 -->
        <path d="M160 48 C136 48 126 66 128 92 Q133 72 147 68 Q156 66 160 74 Q164 66 173 68 Q187 72 192 92 C194 66 184 48 160 48 Z" :fill="gurl('hairGrad')" />
        <path d="M140 66 Q148 58 158 62 M164 62 Q176 60 182 70" fill="none" :stroke="shade(hair, 0.44)" stroke-width="1.8" opacity="0.45" stroke-linecap="round" />
        <!-- 两侧发绺：贴脸垂到肩、发尾错落外翻，由几缕发束组成 -->
        <path d="M131 88 C126 108 127 138 133 156 Q136 164 141 158 C137 138 137 108 142 90 Z" :fill="gurl('hairSide')" />
        <path d="M135 120 C133 140 135 158 139 168 Q142 174 145 166 C141 152 141 134 143 122 Z" :fill="shade(hair, 0.08)" opacity="0.9" />
        <path d="M189 88 C194 108 193 138 187 156 Q184 164 179 158 C183 138 183 108 178 90 Z" :fill="gurl('hairSide')" />
        <path d="M185 120 C187 140 185 158 181 168 Q178 174 175 166 C179 152 179 134 177 122 Z" :fill="shade(hair, 0.08)" opacity="0.9" />
        <!-- 发丝层次高光 -->
        <path d="M133 100 C130 128 132 150 137 162 M187 100 C190 128 188 150 183 162" fill="none" :stroke="shade(hair, 0.36)" stroke-width="1.4" opacity="0.42" stroke-linecap="round" />
        <path d="M137 158 Q140 166 143 160 M183 158 Q180 166 177 160" fill="none" :stroke="shade(hair, 0.5)" stroke-width="1.5" opacity="0.5" stroke-linecap="round" />

        <!-- 眉毛 -->
        <path d="M143 85 Q149 82 155 85 M165 85 Q171 82 177 85" fill="none" :stroke="shade(hair, 0.12)" stroke-width="2" stroke-linecap="round" />
        <!-- 眼：杏仁形，适中大小 -->
        <path d="M142 95 Q148 90 154 95 Q148 100 142 95 Z" fill="#fbf5ee" />
        <path d="M166 95 Q172 90 178 95 Q172 100 166 95 Z" fill="#fbf5ee" />
        <circle cx="148" cy="95" r="2.7" fill="#5b3b2b" />
        <circle cx="172" cy="95" r="2.7" fill="#5b3b2b" />
        <circle cx="148" cy="95" r="1.3" fill="#241812" />
        <circle cx="172" cy="95" r="1.3" fill="#241812" />
        <circle cx="149.1" cy="94" r="0.9" fill="#ffffff" />
        <circle cx="173.1" cy="94" r="0.9" fill="#ffffff" />
        <path d="M142 94 Q148 89 154 94 M166 94 Q172 89 178 94" fill="none" :stroke="shade(hair, 0.05)" stroke-width="1.3" stroke-linecap="round" />
        <!-- 鼻 -->
        <path d="M160 96 L160 106" stroke="rgba(255,255,255,0.26)" stroke-width="1.5" stroke-linecap="round" />
        <path d="M157 108 Q160 110 163 108" fill="none" :stroke="shade(skin, -0.32)" stroke-width="1.1" stroke-linecap="round" />
        <!-- 嘴 -->
        <path d="M153 115 Q160 112 167 115 Q160 119 153 115 Z" fill="#b4645c" />
        <path d="M153 115 Q160 114 167 115" fill="none" :stroke="shade('#b4645c', -0.28)" stroke-width="0.9" />
        <path d="M156 117 Q160 119 164 117" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="0.7" />
        <!-- 腮红 -->
        <ellipse cx="143" cy="105" rx="6" ry="2.8" fill="#d9856f" opacity="0.18" />
        <ellipse cx="177" cy="105" rx="6" ry="2.8" fill="#d9856f" opacity="0.18" />

        <!-- 配饰 -->
        <template v-if="accessory">
          <template v-if="isArt(accessory, 'earring')">
            <circle cx="135" cy="104" r="2.8" :fill="accessoryColor" />
            <circle cx="185" cy="104" r="2.8" :fill="accessoryColor" />
            <path d="M135 107 L135 113 M185 107 L185 113" :stroke="accessoryColor" stroke-width="1.2" />
          </template>
          <template v-else-if="isArt(accessory, 'necklace')">
            <path d="M145 132 Q160 156 175 132" fill="none" :stroke="accessoryColor" stroke-width="2" />
            <circle cx="160" cy="155" r="3.6" :fill="accessoryColor" />
            <circle cx="159" cy="154" r="1.2" fill="#ffffff" opacity="0.6" />
          </template>
          <template v-else-if="isArt(accessory, 'cap')">
            <path d="M126 74 Q160 46 194 74 L192 82 Q160 70 128 82 Z" :fill="accessoryColor" />
            <path d="M192 80 Q214 80 220 88 L192 90 Z" :fill="shade(accessoryColor, -0.16)" />
            <path d="M140 62 Q160 52 180 62" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.6" />
          </template>
          <template v-else-if="isArt(accessory, 'hat')">
            <path d="M122 84 Q160 42 198 84 Q160 76 122 84 Z" :fill="accessoryColor" />
            <path d="M116 86 Q160 98 204 86 Q160 106 116 86 Z" :fill="shade(accessoryColor, -0.14)" />
          </template>
          <template v-else-if="isArt(accessory, 'hairclip')">
            <rect x="174" y="64" width="16" height="6" rx="3" :fill="accessoryColor" transform="rotate(18 182 67)" />
          </template>
          <template v-else>
            <circle cx="160" cy="158" r="4.2" :fill="accessoryColor" />
          </template>
        </template>

        <!-- 包袋：按单品画不同包型 -->
        <template v-if="bag && bagType !== 'backpack'">
          <g v-if="bagType === 'tote'">
            <path d="M184 250 Q192 230 204 244 M196 250 Q204 230 216 244" fill="none" :stroke="shade(bagColor, -0.22)" stroke-width="3" />
            <path d="M180 250 L222 250 L218 296 Q201 302 184 296 Z" :fill="bagColor" />
            <path d="M180 250 L222 250" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
            <path d="M186 254 L184 292" stroke="rgba(255,255,255,0.12)" stroke-width="1.6" />
          </g>
          <g v-else-if="bagType === 'kraft'">
            <path d="M180 250 L222 250 L216 296 L186 296 Z" :fill="bagColor" />
            <path d="M180 250 L222 250 L218 260 L184 260 Z" :fill="shade(bagColor, -0.16)" />
            <path d="M186 260 L190 296 M216 260 L212 296" stroke="rgba(0,0,0,0.1)" stroke-width="1.4" />
            <path d="M194 250 Q201 238 208 250" fill="none" :stroke="shade(bagColor, -0.25)" stroke-width="2.4" />
          </g>
          <g v-else>
            <path d="M128 158 Q164 190 194 254" fill="none" :stroke="shade(bagColor, -0.22)" stroke-width="3.5" />
            <rect x="180" y="250" width="40" height="44" rx="9" :fill="bagColor" />
            <path d="M189 250 Q200 234 211 250" fill="none" :stroke="shade(bagColor, -0.22)" stroke-width="2.6" />
          </g>
        </template>

        <!-- 耳机 -->
        <template v-if="audio">
          <template v-if="isArt(audio, 'headphone', 'headphones')">
            <path d="M122 94 Q160 38 198 94" fill="none" :stroke="audioColor" stroke-width="7" stroke-linecap="round" />
            <rect x="115" y="86" width="14" height="28" rx="7" :fill="audioColor" />
            <rect x="191" y="86" width="14" height="28" rx="7" :fill="audioColor" />
          </template>
          <template v-else>
            <circle cx="129" cy="95" r="4" :fill="audioColor" />
            <circle cx="191" cy="95" r="4" :fill="audioColor" />
            <path d="M133 98 Q160 114 187 98" fill="none" :stroke="audioColor" stroke-width="1.8" opacity="0.6" />
          </template>
        </template>
      </g>
    </svg>
    <p class="figure-caption">穿搭效果示意 · 随所选单品变化</p>
  </div>
</template>

<script setup>
import { computed, getCurrentInstance } from 'vue'
import { figureColor } from '../data/wardrobe-palette'

const props = defineProps({
  selected: { type: Object, default: () => ({}) }
})

const uid = 'of' + (getCurrentInstance()?.uid || Math.floor(Math.random() * 100000))
const gid = (name) => uid + '-' + name
const gurl = (name) => 'url(#' + uid + '-' + name + ')'

const skin = '#c68a5f'
const hair = '#2b201a'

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

const bagType = computed(() => {
  const item = bag.value
  if (!item) return ''
  const id = Number(item.id)
  if (id === 31 || isArt(item, 'backpack')) return 'backpack'
  if (id === 30) return 'kraft'
  if (id === 29 || isArt(item, 'tote')) return 'tote'
  return 'tote'
})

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
.figure { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
.figure-layer path, .figure-layer rect, .figure-layer circle, .figure-layer ellipse { transition: fill 0.25s ease, stroke 0.25s ease; }
.figure-caption { margin: 4px 0 0; font-size: 11px; color: var(--muted); letter-spacing: 0.02em; }
</style>
