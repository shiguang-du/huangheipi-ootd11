<template>
  <div class="figure-wrap">
    <svg viewBox="0 0 300 470" class="figure" role="img" aria-label="所选单品的立体上身效果">
      <defs>
        <radialGradient :id="gid('figBg')" cx="50%" cy="28%" r="82%">
          <stop offset="0%" stop-color="#fffdf9" />
          <stop offset="100%" stop-color="#efe4d2" />
        </radialGradient>
        <radialGradient :id="gid('figFloor')" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9a68e" stop-opacity="0.5" />
          <stop offset="100%" stop-color="#b9a68e" stop-opacity="0" />
        </radialGradient>

        <!-- 皮肤：横向圆柱明暗，塑造体积 -->
        <linearGradient :id="gid('skinTrunk')" gradientUnits="userSpaceOnUse" x1="114" y1="0" x2="186" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.2)" />
          <stop offset="24%" :stop-color="shade(skin, 0.12)" />
          <stop offset="52%" :stop-color="skin" />
          <stop offset="100%" :stop-color="shade(skin, -0.22)" />
        </linearGradient>
        <linearGradient :id="gid('skinLegL')" gradientUnits="userSpaceOnUse" x1="126" y1="0" x2="150" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.18)" />
          <stop offset="42%" :stop-color="shade(skin, 0.1)" />
          <stop offset="100%" :stop-color="shade(skin, -0.12)" />
        </linearGradient>
        <linearGradient :id="gid('skinLegR')" gradientUnits="userSpaceOnUse" x1="152" y1="0" x2="176" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.22)" />
          <stop offset="45%" :stop-color="shade(skin, 0.04)" />
          <stop offset="100%" :stop-color="shade(skin, -0.16)" />
        </linearGradient>
        <linearGradient :id="gid('skinArmL')" gradientUnits="userSpaceOnUse" x1="104" y1="0" x2="132" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.2)" />
          <stop offset="45%" :stop-color="shade(skin, 0.1)" />
          <stop offset="100%" :stop-color="shade(skin, -0.12)" />
        </linearGradient>
        <linearGradient :id="gid('skinArmR')" gradientUnits="userSpaceOnUse" x1="168" y1="0" x2="196" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.22)" />
          <stop offset="45%" :stop-color="shade(skin, 0.04)" />
          <stop offset="100%" :stop-color="shade(skin, -0.16)" />
        </linearGradient>
        <linearGradient :id="gid('skinNeck')" gradientUnits="userSpaceOnUse" x1="136" y1="0" x2="164" y2="0">
          <stop offset="0%" :stop-color="shade(skin, -0.26)" />
          <stop offset="35%" :stop-color="shade(skin, 0.08)" />
          <stop offset="100%" :stop-color="shade(skin, -0.2)" />
        </linearGradient>

        <!-- 脸：左上受光的柔和径向 -->
        <radialGradient :id="gid('faceGrad')" gradientUnits="userSpaceOnUse" cx="140" cy="78" r="56">
          <stop offset="0%" :stop-color="shade(skin, 0.22)" />
          <stop offset="55%" :stop-color="skin" />
          <stop offset="100%" :stop-color="shade(skin, -0.26)" />
        </radialGradient>
        <!-- 头发：偏分方向的斜向光泽 -->
        <linearGradient :id="gid('hairGrad')" gradientUnits="userSpaceOnUse" x1="108" y1="36" x2="196" y2="176">
          <stop offset="0%" :stop-color="shade(hair, 0.46)" />
          <stop offset="42%" :stop-color="shade(hair, 0.14)" />
          <stop offset="100%" :stop-color="shade(hair, -0.28)" />
        </linearGradient>

        <!-- 衣服：躯干与袖子共享横向坐标，明暗连续 -->
        <linearGradient :id="gid('topGrad')" gradientUnits="userSpaceOnUse" x1="104" y1="0" x2="196" y2="0">
          <stop offset="0%" :stop-color="shade(topColor, -0.3)" />
          <stop offset="22%" :stop-color="shade(topColor, 0.16)" />
          <stop offset="52%" :stop-color="topColor" />
          <stop offset="100%" :stop-color="shade(topColor, -0.32)" />
        </linearGradient>
        <linearGradient :id="gid('bottomGrad')" gradientUnits="userSpaceOnUse" x1="122" y1="0" x2="178" y2="0">
          <stop offset="0%" :stop-color="shade(bottomColor, -0.28)" />
          <stop offset="30%" :stop-color="shade(bottomColor, 0.14)" />
          <stop offset="100%" :stop-color="shade(bottomColor, -0.26)" />
        </linearGradient>
        <linearGradient :id="gid('outerGrad')" gradientUnits="userSpaceOnUse" x1="104" y1="0" x2="196" y2="0">
          <stop offset="0%" :stop-color="shade(outerColor, -0.3)" />
          <stop offset="22%" :stop-color="shade(outerColor, 0.16)" />
          <stop offset="52%" :stop-color="outerColor" />
          <stop offset="100%" :stop-color="shade(outerColor, -0.32)" />
        </linearGradient>
        <linearGradient :id="gid('shoeGrad')" gradientUnits="userSpaceOnUse" x1="116" y1="0" x2="184" y2="0">
          <stop offset="0%" :stop-color="shade(shoesColor, -0.26)" />
          <stop offset="40%" :stop-color="shade(shoesColor, 0.14)" />
          <stop offset="100%" :stop-color="shade(shoesColor, -0.24)" />
        </linearGradient>
      </defs>

      <!-- 影棚背景与地面 -->
      <rect x="8" y="8" width="284" height="454" rx="22" :fill="gurl('figBg')" />
      <ellipse cx="150" cy="438" rx="76" ry="13" :fill="gurl('figFloor')" />

      <!-- 双肩包：包体在身后 -->
      <g v-if="bagType === 'backpack'">
        <path d="M116 196 Q104 200 105 224 L108 252 Q120 258 132 250 L128 214 Q124 200 116 196 Z" :fill="shade(bagColor, -0.1)" />
        <path d="M126 146 Q116 176 124 224" fill="none" :stroke="shade(bagColor, -0.18)" stroke-width="7" stroke-linecap="round" />
        <path d="M174 146 Q184 176 176 224" fill="none" :stroke="shade(bagColor, -0.18)" stroke-width="7" stroke-linecap="round" />
        <path d="M126 146 Q116 176 124 224 M174 146 Q184 176 176 224" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.8" stroke-linecap="round" />
      </g>

      <g class="figure-layer">
        <!-- 后层头发：偏分及肩波波头，实心轮廓 + 发尾层次，无脸侧竖绺 -->
        <path d="M150 28 C115 28 101 52 101 88 C101 120 105 148 115 168 Q121 177 129 171 Q150 180 171 171 Q179 177 185 168 C195 148 199 120 199 88 C199 52 185 28 150 28 Z" :fill="gurl('hairGrad')" />
        <!-- 发尾内侧柔和暗部与高光，横向弧线不触及脸侧 -->
        <path d="M116 158 Q123 172 134 170 M184 158 Q177 172 166 170" fill="none" :stroke="shade(hair, -0.16)" stroke-width="2" opacity="0.45" stroke-linecap="round" />
        <path d="M118 152 Q125 166 135 164 M182 152 Q175 166 165 164" fill="none" :stroke="shade(hair, 0.36)" stroke-width="1.5" opacity="0.4" stroke-linecap="round" />
        <!-- 头顶左侧光泽 -->
        <path d="M114 74 C118 50 134 37 151 37 C139 44 127 56 123 78 Z" :fill="shade(hair, 0.5)" opacity="0.22" />
        <!-- 右侧暗部 -->
        <path d="M186 76 C190 116 186 148 176 166 C184 146 187 116 182 80 Z" :fill="shade(hair, -0.24)" opacity="0.3" />

        <!-- 连帽衫兜帽：放下堆在肩颈后；穿外套时被完全遮住 -->
        <template v-if="hoodItem && !outer">
          <path d="M112 153 Q107 126 128 123 Q150 117 172 123 Q193 126 188 153 Q168 143 150 143 Q132 143 112 153 Z" :fill="shade(hoodColor, -0.32)" />
          <path d="M119 150 Q115 130 132 128 Q150 123 168 128 Q185 130 181 150 Q166 141 150 141 Q134 141 119 150 Z" :fill="shade(hoodColor, -0.12)" />
        </template>

        <!-- 腿：圆柱渐变 + 高光 + 膝盖 -->
        <path d="M127 246 L149 246 L146 412 L131 412 Z" :fill="gurl('skinLegL')" />
        <path d="M151 246 L173 246 L169 412 L154 412 Z" :fill="gurl('skinLegR')" />
        <path d="M134 258 L133 405 M162 258 L163 405" stroke="rgba(255,255,255,0.16)" stroke-width="2.4" fill="none" />
        <path d="M147 258 L147 406" stroke="rgba(0,0,0,0.06)" stroke-width="2" />
        <ellipse cx="138" cy="330" rx="5" ry="7" fill="rgba(255,255,255,0.12)" />
        <ellipse cx="163" cy="330" rx="5" ry="7" fill="rgba(255,255,255,0.08)" />

        <!-- 躯干皮肤 -->
        <path d="M116 144 Q150 136 184 144 L180 252 L120 252 Z" :fill="gurl('skinTrunk')" />

        <!-- 手臂：在袖下，袖口处露手腕 -->
        <path d="M125 150 L116 232 Q115 240 122 241 L127 238 L132 158 Z" :fill="gurl('skinArmL')" />
        <path d="M175 150 L184 232 Q185 240 178 241 L173 238 L168 158 Z" :fill="gurl('skinArmR')" />
        <path d="M123 162 L119 228 M177 162 L181 228" stroke="rgba(255,255,255,0.18)" stroke-width="2" fill="none" />

        <!-- 上衣袖子：按款式区分长短，背心无袖 -->
        <template v-if="top && topType !== 'tank'">
          <!-- 短袖：T恤 -->
          <template v-if="topType === 'tee'">
            <path d="M120 148 L109 189 Q108 197 117 198 L126 194 L134 158 Z" :fill="gurl('topGrad')" />
            <path d="M180 148 L191 189 Q192 197 183 198 L174 194 L166 158 Z" :fill="gurl('topGrad')" />
            <path d="M109 192 Q113 198 118 198 L126 194" fill="none" :stroke="shade(topColor, -0.28)" stroke-width="2" />
            <path d="M191 192 Q187 198 182 198 L174 194" fill="none" :stroke="shade(topColor, -0.28)" stroke-width="2" />
          </template>
          <!-- 长袖：针织/卫衣/衬衫/高领 -->
          <template v-else>
            <path d="M120 148 L107 231 Q106 241 116 242 L125 237 L134 158 Z" :fill="gurl('topGrad')" />
            <path d="M180 148 L193 231 Q194 241 184 242 L175 237 L166 158 Z" :fill="gurl('topGrad')" />
            <path d="M118 160 L111 229 M182 160 L189 229" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="2" />
            <path d="M127 160 L122 231 M173 160 L178 231" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1.6" />
            <!-- 罗纹袖口：针织衫/高领 -->
            <template v-if="topType === 'knit' || topType === 'turtleneck'">
              <path d="M107 228 Q111 234 117 234 L124 230 L123 239 Q114 243 107 237 Z" :fill="shade(topColor, -0.2)" />
              <path d="M193 228 Q189 234 183 234 L176 230 L177 239 Q186 243 193 237 Z" :fill="shade(topColor, -0.2)" />
            </template>
            <path d="M107 232 Q111 239 116 242 L125 237 L124 231 Z" :fill="shade(topColor, -0.26)" />
            <path d="M193 232 Q189 239 184 242 L175 237 L176 231 Z" :fill="shade(topColor, -0.26)" />
          </template>
        </template>

        <!-- 脖子：只保留一道柔和的下颌阴影，避免多层叠加形成奇怪领口 -->
        <path d="M140 114 L160 114 L162 148 Q150 157 138 148 Z" :fill="gurl('skinNeck')" />
        <path d="M140 115 Q150 123 160 115 L160 120 Q150 128 140 120 Z" :fill="shade(skin, -0.26)" opacity="0.28" />

        <!-- 头：耳、脸、五官 -->
        <ellipse cx="120" cy="98" rx="5" ry="8.5" :fill="shade(skin, -0.08)" />
        <ellipse cx="180" cy="98" rx="5" ry="8.5" :fill="shade(skin, -0.14)" />
        <path d="M150 52 C133 52 123 66 123 86 C123 104 131 120 150 130 C169 120 177 104 177 86 C177 66 167 52 150 52 Z" :fill="gurl('faceGrad')" />
        <!-- 右侧颊部与下颌阴影塑立体 -->
        <path d="M168 64 C176 76 175 100 163 115 C171 105 171 78 164 64 Z" :fill="shade(skin, -0.2)" opacity="0.32" />
        <path d="M133 110 Q150 124 167 110 Q160 124 150 126 Q140 124 133 110 Z" :fill="shade(skin, -0.2)" opacity="0.24" />

        <!-- 前发：偏分刘海，左侧饱满、右侧露出额头，下缘斜向上不压眉 -->
        <path d="M118 94 C112 48 134 30 157 33 C176 35 187 55 178 80 C168 60 152 55 138 66 C130 73 124 84 118 94 Z" :fill="gurl('hairGrad')" />
        <!-- 仅头顶一处极淡高光，额头不叠加发丝线 -->
        <path d="M140 47 Q151 42 162 47" fill="none" :stroke="shade(hair, 0.44)" stroke-width="1.4" opacity="0.26" stroke-linecap="round" />

        <!-- 眉毛：细而有自然弧度 -->
        <path d="M130 87 Q137 82.5 145 86 M155 86 Q163 82.5 170 87" fill="none" :stroke="shade(hair, 0.1)" stroke-width="1.6" stroke-linecap="round" />
        <!-- 眼：眼白 + 虹膜 + 瞳孔 + 高光 + 上眼睑 + 睫毛 -->
        <path d="M129 96 Q137 88.5 145 95 Q137 101.5 129 96 Z" fill="#fbf5ee" />
        <path d="M155 95 Q163 88.5 171 96 Q163 101.5 155 95 Z" fill="#fbf5ee" />
        <circle cx="137" cy="95.5" r="3.9" fill="#5b3b2b" />
        <circle cx="163" cy="95.5" r="3.9" fill="#5b3b2b" />
        <circle cx="137" cy="95.5" r="1.85" fill="#241812" />
        <circle cx="163" cy="95.5" r="1.85" fill="#241812" />
        <circle cx="138.4" cy="94.2" r="1.3" fill="#ffffff" />
        <circle cx="164.4" cy="94.2" r="1.3" fill="#ffffff" />
        <circle cx="135.7" cy="97.2" r="0.55" fill="#ffffff" opacity="0.7" />
        <circle cx="161.7" cy="97.2" r="0.55" fill="#ffffff" opacity="0.7" />
        <path d="M129 95 Q137 87.5 145 94 M155 94 Q163 87.5 171 95" fill="none" :stroke="shade(hair, 0.05)" stroke-width="1.5" stroke-linecap="round" />
        <path d="M131 98 Q137 100 143 98 M157 98 Q163 100 169 98" fill="none" :stroke="shade(skin, -0.2)" stroke-width="0.7" opacity="0.35" />
        <!-- 鼻 -->
        <path d="M149 99 L149 107" stroke="rgba(255,255,255,0.3)" stroke-width="1.5" stroke-linecap="round" />
        <path d="M146 109 Q150 112 154 109" fill="none" :stroke="shade(skin, -0.3)" stroke-width="1.1" stroke-linecap="round" />
        <path d="M147 109 L146 111 M153 109 L154 111" stroke="rgba(0,0,0,0.14)" stroke-width="0.9" stroke-linecap="round" />
        <!-- 嘴：带笑意的唇形 -->
        <path d="M143 118 Q146 116 150 117 Q154 116 157 118 Q150 123 143 118 Z" fill="#b96b63" />
        <path d="M143 118 Q150 121 157 118" fill="none" :stroke="shade('#b96b63', -0.3)" stroke-width="0.9" />
        <path d="M147 120 Q150 122 153 120" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="0.7" />
        <!-- 腮红 -->
        <ellipse cx="131" cy="107" rx="6.5" ry="3.2" fill="#d9856f" opacity="0.2" />
        <ellipse cx="169" cy="107" rx="6.5" ry="3.2" fill="#d9856f" opacity="0.2" />

        <!-- 下装：按款式画真正不同的裤型 -->
        <template v-if="bottom">
          <!-- 半身裙：A 字裙摆 -->
          <template v-if="bottomType === 'skirt'">
            <path d="M126 244 L174 244 L199 330 Q150 346 101 330 Z" :fill="gurl('bottomGrad')" />
            <path d="M138 248 L126 334 M150 248 L150 338 M162 248 L174 334" stroke="rgba(255,255,255,0.14)" stroke-width="2" fill="none" />
            <path d="M144 250 L138 336 M156 250 L162 336" stroke="rgba(0,0,0,0.1)" stroke-width="1.4" fill="none" />
            <path d="M126 244 L174 244" stroke="rgba(255,255,255,0.26)" stroke-width="2.4" />
          </template>
          <!-- 短裤：裤长到大腿中 -->
          <template v-else-if="bottomType === 'shorts'">
            <path d="M127 246 L173 246 L172 308 L153 308 L150 288 L147 308 L128 308 Z" :fill="gurl('bottomGrad')" />
            <path d="M150 250 L150 288" stroke="rgba(0,0,0,0.14)" stroke-width="1.6" />
            <path d="M127 246 L173 246" stroke="rgba(255,255,255,0.24)" stroke-width="2.2" />
            <path d="M128 302 L146 302 M154 302 L172 302" stroke="rgba(0,0,0,0.12)" stroke-width="1.6" />
          </template>
          <!-- 工装裤：宽松裤腿 + 大腿立体口袋 + 束脚 -->
          <template v-else-if="bottomType === 'cargo'">
            <path d="M124 240 Q150 247 176 240 L178 258 Q150 265 122 258 Z" :fill="shade(bottomColor, -0.16)" />
            <path d="M123 254 L149 254 L148 405 L126 405 Z" :fill="gurl('bottomGrad')" />
            <path d="M151 254 L177 254 L174 405 L152 405 Z" :fill="gurl('bottomGrad')" />
            <!-- 立体大侧袋 + 袋盖 -->
            <path d="M124 292 L142 294 L141 332 L125 330 Z" :fill="shade(bottomColor, -0.2)" stroke="rgba(0,0,0,0.14)" stroke-width="0.8" />
            <path d="M158 294 L176 292 L175 330 L159 332 Z" :fill="shade(bottomColor, -0.2)" stroke="rgba(0,0,0,0.14)" stroke-width="0.8" />
            <path d="M124 292 L142 294 L159 294 L176 292" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" />
            <path d="M125 300 L141 302 M159 302 L175 300" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="1.2" />
            <!-- 裆部与腿部褶皱 -->
            <path d="M150 260 L150 292" stroke="rgba(0,0,0,0.14)" stroke-width="1.6" />
            <path d="M130 344 Q136 348 143 345 M157 345 Q164 348 170 344" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1.2" />
            <!-- 束脚口 -->
            <path d="M126 396 L148 396 L147 410 L127 410 Z" :fill="shade(bottomColor, -0.22)" />
            <path d="M152 396 L174 396 L173 410 L153 410 Z" :fill="shade(bottomColor, -0.22)" />
            <path d="M127 400 L147 400 M153 400 L173 400" stroke="rgba(255,255,255,0.18)" stroke-width="1.4" />
          </template>
          <!-- 牛仔裤：贴身修身 + 门襟 + 斜插袋 + 明线 -->
          <template v-else-if="bottomType === 'jeans'">
            <path d="M127 241 Q150 247 173 241 L173 256 Q150 262 127 256 Z" :fill="shade(bottomColor, -0.18)" />
            <path d="M129 253 L149 253 L147 412 L132 412 Z" :fill="gurl('bottomGrad')" />
            <path d="M151 253 L171 253 L168 412 L153 412 Z" :fill="gurl('bottomGrad')" />
            <!-- 斜插袋 + 门襟 -->
            <path d="M130 256 Q136 270 142 274 M170 256 Q164 270 158 274" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.5" stroke-dasharray="3 2" />
            <path d="M150 258 L150 282" stroke="rgba(0,0,0,0.24)" stroke-width="1.6" />
            <path d="M151 258 L151 282" stroke="rgba(255,255,255,0.34)" stroke-width="1.2" />
            <circle cx="150" cy="258" r="1.4" :fill="shade(bottomColor, 0.5)" />
            <!-- 外侧明线 + 中缝 -->
            <path d="M133 264 L135 408 M167 264 L165 408" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" stroke-dasharray="4 3" />
            <path d="M150 286 L150 408" stroke="rgba(0,0,0,0.14)" stroke-width="1.4" />
            <!-- 后贴袋轮廓 -->
            <path d="M134 300 L134 322 L143 322 L143 300 M166 300 L166 322 L157 322 L157 300" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.1" />
          </template>
          <!-- 直筒裤：简洁垂坠 -->
          <template v-else>
            <path d="M126 240 Q150 246 174 240 L174 256 Q150 262 126 256 Z" :fill="shade(bottomColor, -0.16)" />
            <path d="M127 252 L148 252 L146 412 L130 412 Z" :fill="gurl('bottomGrad')" />
            <path d="M152 252 L173 252 L170 412 L154 412 Z" :fill="gurl('bottomGrad')" />
            <path d="M135 258 L134 404" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" />
            <path d="M165 258 L166 404" stroke="rgba(255,255,255,0.1)" stroke-width="2" fill="none" />
            <path d="M150 258 L150 405" stroke="rgba(0,0,0,0.12)" stroke-width="1.6" />
            <path d="M132 255 L131 266 M168 255 L169 266" stroke="rgba(0,0,0,0.12)" stroke-width="1.2" />
          </template>
        </template>
        <template v-else>
          <path d="M126 240 Q150 246 174 240 L174 256 Q150 262 126 256 Z" fill="#d6c8b4" />
          <path d="M128 252 L148 252 L146 410 L131 410 Z" fill="#e0d4c0" />
          <path d="M152 252 L172 252 L169 410 L154 410 Z" fill="#dcd0bc" />
        </template>

        <!-- 上衣衣身：按款式画不同的领型与版型；有外套时内搭只保留下摆 -->
        <template v-if="top && !outer">
          <!-- 背心：无袖，肩带细，V 领 -->
          <template v-if="topType === 'tank'">
            <path d="M116 138 Q130 134 140 150 L150 168 L160 150 Q170 134 184 138 L180 170 Q172 200 170 238 Q150 244 130 238 L120 170 Z" :fill="gurl('topGrad')" />
            <path d="M140 150 L150 168 L160 150" fill="none" :stroke="shade(topColor, -0.34)" stroke-width="2.4" stroke-linejoin="round" />
            <path d="M130 236 Q150 242 170 236" fill="none" :stroke="shade(topColor, -0.24)" stroke-width="2" />
            <path d="M133 170 Q130 200 132 228" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.8" />
          </template>
          <!-- 衬衫：翻领 + 门襟纽扣 + 直身 -->
          <template v-else-if="topType === 'shirt'">
            <path d="M114 138 Q130 134 139 150 L150 172 L161 150 Q170 134 186 138 L186 160 Q180 176 177 204 L175 246 Q150 252 125 246 L123 204 Q120 176 114 160 Z" :fill="gurl('topGrad')" />
            <!-- 翻领 -->
            <path d="M139 150 L150 172 L134 162 Z M161 150 L150 172 L166 162 Z" :fill="shade(topColor, 0.14)" :stroke="shade(topColor, -0.22)" stroke-width="0.8" />
            <!-- 门襟 -->
            <path d="M150 172 L150 246" stroke="rgba(0,0,0,0.2)" stroke-width="1.4" />
            <path d="M152 173 L152 246" stroke="rgba(255,255,255,0.24)" stroke-width="1" />
            <circle cx="150" cy="190" r="1.3" :fill="shade(topColor, -0.4)" />
            <circle cx="150" cy="210" r="1.3" :fill="shade(topColor, -0.4)" />
            <circle cx="150" cy="230" r="1.3" :fill="shade(topColor, -0.4)" />
            <path d="M132 176 Q138 200 134 226" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.8" />
          </template>
          <!-- 高领：贴合脖颈的高领口 -->
          <template v-else-if="topType === 'turtleneck'">
            <path d="M114 138 Q130 134 140 146 Q150 154 160 146 Q170 134 186 138 L186 160 Q180 174 177 202 L175 244 Q150 250 125 244 L123 202 Q120 174 114 160 Z" :fill="gurl('topGrad')" />
            <!-- 高领：包住脖子下半 -->
            <path d="M138 116 Q150 126 162 116 L163 148 Q150 158 137 148 Z" :fill="gurl('topGrad')" />
            <path d="M138 121 Q150 131 162 121" fill="none" :stroke="shade(topColor, -0.28)" stroke-width="2" />
            <path d="M137 144 Q150 154 163 144" fill="none" :stroke="shade(topColor, -0.3)" stroke-width="1.6" />
            <path d="M132 168 Q138 192 134 224" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
          </template>
          <!-- 卫衣：圆领 + 抽绳 + 袋鼠兜 -->
          <template v-else-if="topType === 'hoodie'">
            <path d="M114 138 Q130 134 140 146 Q150 154 160 146 Q170 134 186 138 L186 160 Q180 176 177 206 L175 246 Q150 252 125 246 L123 206 Q120 176 114 160 Z" :fill="gurl('topGrad')" />
            <path d="M140 146 Q150 154 160 146 Q150 149 140 146 Z" :fill="shade(topColor, -0.34)" opacity="0.26" />
            <!-- 抽绳 -->
            <path d="M144 168 L142 192 M156 168 L158 192" stroke="#f6eee2" stroke-width="1.6" stroke-linecap="round" fill="none" />
            <circle cx="142" cy="193" r="2" fill="#f6eee2" />
            <circle cx="158" cy="193" r="2" fill="#f6eee2" />
            <!-- 袋鼠兜 -->
            <path d="M133 206 Q150 202 167 206 L165 228 Q150 232 135 228 Z" :fill="shade(topColor, -0.14)" :stroke="shade(topColor, -0.24)" stroke-width="1" />
            <path d="M138 208 L136 222 M162 208 L164 222" stroke="rgba(255,255,255,0.16)" stroke-width="1.2" />
          </template>
          <!-- 针织衫/T恤：圆领罗纹，针织有罗纹下摆 -->
          <template v-else>
            <path d="M114 138 Q130 134 140 146 Q150 154 160 146 Q170 134 186 138 L186 160 Q180 174 177 202 L175 244 Q150 250 125 244 L123 202 Q120 174 114 160 Z" :fill="gurl('topGrad')" />
            <path d="M140 146 Q150 154 160 146" fill="none" :stroke="shade(topColor, -0.32)" stroke-width="2.4" />
            <path d="M140 146 Q150 154 160 146 Q150 149 140 146 Z" :fill="shade(topColor, -0.34)" opacity="0.26" />
            <path d="M132 166 Q138 190 134 224" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2" />
            <path d="M168 166 Q162 190 166 224" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1.6" />
            <!-- 针织罗纹下摆 -->
            <template v-if="topType === 'knit'">
              <path d="M125 236 Q150 242 175 236 L175 245 Q150 251 125 245 Z" :fill="shade(topColor, -0.2)" />
              <path d="M131 238 L131 244 M140 240 L140 246 M150 240 L150 247 M160 240 L160 246 M169 238 L169 244" stroke="rgba(0,0,0,0.12)" stroke-width="1" />
            </template>
          </template>
        </template>
        <!-- 有外套时：内搭身体全部遮住，只在外套下摆之下露出一截衣摆 -->
        <template v-else-if="outer">
          <path d="M125 220 Q150 226 175 220 L175 246 Q150 252 125 246 Z" :fill="gurl('topGrad')" />
          <path d="M125 243 Q150 249 175 243" fill="none" :stroke="shade(topColor, -0.26)" stroke-width="1.6" />
        </template>
        <template v-else>
          <path d="M114 138 Q130 134 140 146 Q150 154 160 146 Q170 134 186 138 L186 160 Q180 174 177 202 L175 244 Q150 250 125 244 L123 202 Q120 174 114 160 Z" fill="#e8dfd1" />
          <path d="M114 138 Q130 134 140 146 Q150 154 160 146 Q170 134 186 138" fill="none" stroke="#d0c1ab" stroke-width="2.6" stroke-linecap="round" />
          <path d="M119 146 L105 233 Q104 242 114 243 L124 238 L129 158 Z" fill="#e8dfd1" />
          <path d="M181 146 L195 233 Q196 242 186 243 L176 238 L171 158 Z" fill="#ddd2c1" />
        </template>

        <!-- 外套：按款式画不同长度与结构 -->
        <template v-if="outer">
          <!-- 马甲：无袖，仅衣身 -->
          <template v-if="outerType === 'vest'">
            <!-- 打底实片：封住 V 口，内搭不会从领口/前襟露出 -->
            <path d="M114 138 Q130 134 140 146 Q150 154 160 146 Q170 134 186 138 L187 160 L184 244 Q150 252 116 244 L113 160 Z" :fill="gurl('outerGrad')" />
            <path d="M114 144 Q132 139 141 152 L150 178 L159 152 Q168 139 186 144 L187 160 L184 244 Q150 252 116 244 L113 160 Z" :fill="gurl('outerGrad')" />
            <path d="M141 152 L150 178 L133 162 Z M159 152 L150 178 L167 162 Z" :fill="shade(outerColor, -0.26)" />
            <path d="M150 178 L150 244" stroke="rgba(0,0,0,0.18)" stroke-width="1.4" />
            <path d="M120 168 Q118 208 120 238 M180 168 Q182 208 180 238" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.8" />
            <circle cx="146" cy="196" r="1.5" :fill="shade(outerColor, 0.5)" />
            <circle cx="154" cy="196" r="1.5" :fill="shade(outerColor, 0.5)" />
          </template>
          <!-- 呢子大衣：长款过膝 + 大翻领 + 双排扣 + 腰带 -->
          <template v-else-if="outerType === 'coat'">
            <!-- 打底实片：前襟完全闭合感，内搭不外露 -->
            <path d="M114 138 Q130 134 140 146 Q150 154 160 146 Q170 134 186 138 L189 162 L192 300 Q150 316 108 300 L111 162 Z" :fill="gurl('outerGrad')" />
            <path d="M181 146 L196 236 Q198 248 187 250 L178 244 L170 158 Z" :fill="gurl('outerGrad')" />
            <path d="M119 146 L104 236 Q102 248 113 250 L122 244 L130 158 Z" :fill="gurl('outerGrad')" />
            <path d="M114 144 Q132 139 141 152 L150 178 L159 152 Q168 139 186 144 L189 162 L192 300 Q150 316 108 300 L111 162 Z" :fill="gurl('outerGrad')" />
            <!-- 大翻领 -->
            <path d="M141 152 L150 182 L130 168 Z M159 152 L150 182 L170 168 Z" :fill="shade(outerColor, 0.12)" :stroke="shade(outerColor, -0.22)" stroke-width="1" />
            <!-- 门襟 -->
            <path d="M150 182 L150 302" stroke="rgba(0,0,0,0.2)" stroke-width="1.6" />
            <!-- 双排扣 -->
            <circle cx="141" cy="212" r="2" :fill="shade(outerColor, -0.34)" />
            <circle cx="159" cy="212" r="2" :fill="shade(outerColor, -0.34)" />
            <circle cx="141" cy="240" r="2" :fill="shade(outerColor, -0.34)" />
            <circle cx="159" cy="240" r="2" :fill="shade(outerColor, -0.34)" />
            <!-- 腰带 -->
            <path d="M112 258 Q150 268 188 258 L188 268 Q150 278 112 268 Z" :fill="shade(outerColor, -0.22)" />
            <rect x="146" y="259" width="9" height="8" rx="1" :fill="shade(outerColor, 0.4)" />
            <!-- 衣摆开衩 -->
            <path d="M150 286 L150 312" stroke="rgba(0,0,0,0.2)" stroke-width="1.4" />
            <path d="M120 176 L116 232 M180 176 L184 232" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2" />
          </template>
          <!-- 防晒衬衫：轻薄长款 + 窄翻领 + 敞开门襟 -->
          <template v-else-if="outerType === 'shirt'">
            <!-- 打底实片：只露脖颈，内搭不穿透 -->
            <path d="M114 138 Q130 134 140 146 Q150 154 160 146 Q170 134 186 138 L188 160 L186 262 Q150 272 114 262 L112 160 Z" :fill="gurl('outerGrad')" />
            <path d="M181 146 L194 232 Q196 242 186 243 L176 238 L170 158 Z" :fill="gurl('outerGrad')" />
            <path d="M119 146 L106 232 Q104 242 114 243 L124 238 L130 158 Z" :fill="gurl('outerGrad')" />
            <path d="M114 144 Q132 139 141 152 L150 174 L159 152 Q168 139 186 144 L188 160 L186 262 Q150 272 114 262 L112 160 Z" :fill="gurl('outerGrad')" />
            <path d="M141 152 L150 174 L134 164 Z M159 152 L150 174 L166 164 Z" :fill="shade(outerColor, 0.12)" :stroke="shade(outerColor, -0.18)" stroke-width="0.8" />
            <path d="M150 174 L150 264" stroke="rgba(0,0,0,0.16)" stroke-width="1.3" />
            <path d="M123 164 Q120 214 122 256 M177 164 Q180 214 178 256" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.6" />
          </template>
          <!-- 牛仔夹克：短款 + 翻领 + 明线 + 胸前口袋 -->
          <template v-else>
            <!-- 打底实片：领口与前襟由外套自身封闭，里面衣服不会露出 -->
            <path d="M114 138 Q130 134 140 146 Q150 154 160 146 Q170 134 186 138 L188 160 L185 224 Q150 232 115 224 L112 160 Z" :fill="gurl('outerGrad')" />
            <path d="M181 146 L195 232 Q196 242 186 243 L176 238 L170 158 Z" :fill="gurl('outerGrad')" />
            <path d="M119 146 L105 232 Q104 242 114 243 L124 238 L130 158 Z" :fill="gurl('outerGrad')" />
            <path d="M114 144 Q132 139 141 152 L150 172 L159 152 Q168 139 186 144 L188 160 L185 224 Q150 232 115 224 L112 160 Z" :fill="gurl('outerGrad')" />
            <path d="M141 152 L150 172 L134 163 Z M159 152 L150 172 L166 163 Z" :fill="shade(outerColor, 0.14)" :stroke="shade(outerColor, -0.24)" stroke-width="0.8" />
            <path d="M150 172 L150 228" stroke="rgba(0,0,0,0.2)" stroke-width="1.6" />
            <!-- 胸前翻盖口袋 -->
            <path d="M122 182 L137 182 L136 198 L123 198 Z M163 182 L178 182 L177 198 L164 198 Z" :fill="shade(outerColor, -0.12)" :stroke="shade(outerColor, -0.3)" stroke-width="0.8" />
            <path d="M122 182 L137 182 L163 182 L178 182" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1" stroke-dasharray="3 2" />
            <path d="M123 190 L136 190 M164 190 L177 190" stroke="rgba(255,255,255,0.24)" stroke-width="1" stroke-dasharray="3 2" />
            <!-- 金属纽扣 -->
            <circle cx="150" cy="188" r="1.6" :fill="shade(outerColor, 0.55)" />
            <circle cx="150" cy="208" r="1.6" :fill="shade(outerColor, 0.55)" />
          </template>
        </template>

        <!-- 手：画在外套之后，确保穿任何外套都能看到手；位置随袖口长度下移 -->
        <g :transform="`translate(0 ${handShift})`">
          <path d="M115 241 Q111 247 112 255 Q113 261 118 260 Q122 259 123 251 L123 242 Z" :fill="gurl('skinArmL')" />
          <path d="M185 241 Q189 247 188 255 Q187 261 182 260 Q178 259 177 251 L177 242 Z" :fill="gurl('skinArmR')" />
        </g>

        <!-- 鞋子：按单品画不同鞋型 -->
        <template v-if="shoes">
          <g v-if="shoeType === 'canvas'">
            <path d="M131 406 L148 406 L149 424 Q149 432 134 433 Q118 433 118 425 Q118 414 131 406 Z" :fill="gurl('shoeGrad')" />
            <path d="M169 406 L152 406 L151 424 Q151 432 166 433 Q182 433 182 425 Q182 414 169 406 Z" :fill="gurl('shoeGrad')" />
            <path d="M118 426 Q134 434 149 426 M151 426 Q166 434 182 426" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="3" />
            <path d="M131 410 Q138 412 144 410 M169 410 Q162 412 156 410" fill="none" stroke="rgba(0,0,0,0.14)" stroke-width="1" />
          </g>
          <g v-else-if="shoeType === 'sneaker'">
            <path d="M131 409 L148 409 L150 427 Q150 432 142 432 L119 432 Q113 430 115 423 Q120 413 131 409 Z" :fill="gurl('shoeGrad')" />
            <path d="M169 409 L152 409 L150 427 Q150 432 158 432 L181 432 Q187 430 185 423 Q180 413 169 409 Z" :fill="gurl('shoeGrad')" />
            <path d="M115 429 Q133 435 150 429 M150 429 Q167 435 185 429" fill="none" stroke="#f4f1ea" stroke-width="3.4" />
            <path d="M126 415 L138 417 M126 420 L138 422 M174 415 L162 417 M174 420 L162 422" stroke="rgba(255,255,255,0.5)" stroke-width="1.2" />
          </g>
          <g v-else-if="shoeType === 'boots'">
            <path d="M131 384 L147 384 L148 422 Q148 432 133 433 Q117 433 117 424 L118 390 Q123 384 131 384 Z" :fill="gurl('shoeGrad')" />
            <path d="M169 384 L153 384 L152 422 Q152 432 167 433 Q183 433 183 424 L182 390 Q177 384 169 384 Z" :fill="gurl('shoeGrad')" />
            <path d="M131 390 L131 416 M169 390 L169 416" stroke="rgba(0,0,0,0.2)" stroke-width="1.4" />
            <path d="M118 425 Q133 434 148 425 M152 425 Q167 434 182 425" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="2.4" />
          </g>
          <g v-else>
            <path d="M131 406 L148 406 L149 424 Q149 432 134 433 Q118 433 118 425 Q118 414 131 406 Z" :fill="gurl('shoeGrad')" />
            <path d="M169 406 L152 406 L151 424 Q151 432 166 433 Q182 433 182 425 Q182 414 169 406 Z" :fill="gurl('shoeGrad')" />
            <path d="M125 411 L140 415 M140 411 L125 415 M127 417 L142 421 M142 417 L127 421 M175 411 L160 415 M160 411 L175 415 M173 417 L158 421 M158 417 L173 421" stroke="rgba(255,255,255,0.75)" stroke-width="1.3" stroke-linecap="round" />
            <path d="M118 426 Q122 433 134 433 M182 426 Q178 433 166 433" fill="none" stroke="#f4f1ea" stroke-width="3.2" />
          </g>
        </template>
        <template v-else>
          <path d="M131 406 L148 406 L149 424 Q149 432 134 433 Q118 433 118 425 Q118 414 131 406 Z" fill="#f0e8dc" />
          <path d="M169 406 L152 406 L151 424 Q151 432 166 433 Q182 433 182 425 Q182 414 169 406 Z" fill="#e9e0d1" />
        </template>

        <!-- 配饰 -->
        <template v-if="accessory">
          <!-- 耳环：贴合耳垂 -->
          <template v-if="isArt(accessory, 'earring')">
            <circle cx="121" cy="104" r="2.8" :fill="accessoryColor" />
            <circle cx="179" cy="104" r="2.8" :fill="accessoryColor" />
            <path d="M121 106 L121 111 M179 106 L179 111" :stroke="accessoryColor" stroke-width="1.3" stroke-linecap="round" />
          </template>
          <!-- 项链：贴锁骨，落在领口内 -->
          <template v-else-if="isArt(accessory, 'necklace')">
            <path d="M138 150 Q150 166 162 150" fill="none" :stroke="accessoryColor" stroke-width="1.8" stroke-linecap="round" />
            <circle cx="150" cy="164" r="3.2" :fill="accessoryColor" />
            <circle cx="149" cy="163" r="1" fill="#ffffff" opacity="0.6" />
          </template>
          <!-- 棒球帽：六片式圆顶帽冠完整包住整个头部，前伸弧形帽舌 -->
          <template v-else-if="isArt(accessory, 'cap')">
            <!-- 帽冠：左右包到头部外缘，两侧下探到耳上 -->
            <path d="M99 94 C96 42 117 20 150 20 C183 20 204 42 201 94 Q150 64 99 94 Z" :fill="accessoryColor" />
            <!-- 六片拼缝与顶钮 -->
            <path d="M150 21 Q148 46 150 72" stroke="rgba(255,255,255,0.13)" stroke-width="1.4" fill="none" />
            <path d="M122 27 Q128 50 124 74 M178 27 Q172 50 176 74" stroke="rgba(0,0,0,0.08)" stroke-width="1.2" fill="none" />
            <circle cx="150" cy="21" r="3" :fill="shade(accessoryColor, -0.22)" />
            <!-- 帽舌：向前伸出的弧形帽檐 -->
            <path d="M97 78 Q150 68 203 78 Q211 82 205 88 Q150 96 95 88 Q89 82 97 78 Z" :fill="shade(accessoryColor, -0.16)" />
            <path d="M101 83 Q150 91 199 83" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.2" />
          </template>
          <!-- 草帽：圆顶 + 宽大草编帽檐环抱头部，配帽带 -->
          <template v-else-if="isArt(accessory, 'hat')">
            <!-- 宽帽檐：左右大幅伸出，完整环绕头部 -->
            <path d="M68 74 C68 66 104 61 150 61 C196 61 232 66 232 74 C232 82 196 87 150 87 C104 87 68 82 68 74 Z" :fill="shade(accessoryColor, -0.12)" />
            <!-- 帽檐草编纹 -->
            <path d="M86 72 Q150 63 214 72 M82 77 Q150 70 218 77" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.1" />
            <!-- 圆顶帽冠：包住头顶 -->
            <path d="M103 80 C101 40 122 20 150 20 C178 20 199 40 197 80 Q150 88 103 80 Z" :fill="accessoryColor" />
            <!-- 草编横纹 -->
            <path d="M110 46 Q150 54 190 46 M106 58 Q150 66 194 58" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1.2" />
            <!-- 帽带 -->
            <path d="M104 68 Q150 80 196 68 L196 76 Q150 88 104 76 Z" :fill="shade(accessoryColor, -0.3)" />
          </template>
          <template v-else-if="isArt(accessory, 'hairclip')">
            <rect x="163" y="62" width="15" height="5.5" rx="2.75" :fill="accessoryColor" transform="rotate(-16 170 64)" />
          </template>
          <template v-else>
            <circle cx="150" cy="164" r="4" :fill="accessoryColor" />
          </template>
        </template>

        <!-- 包袋：提手挂在右手，包身自然垂在手下方 -->
        <template v-if="bag && bagType !== 'backpack'">
          <g v-if="bagType === 'tote'">
            <path d="M175 255 Q174 271 182 272 Q190 271 189 255" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="2.8" stroke-linecap="round" />
            <path d="M169 271 L195 271 L199 314 Q182 320 165 314 Z" :fill="bagColor" />
            <path d="M169 271 L195 271" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
            <path d="M175 275 L173 309" stroke="rgba(255,255,255,0.12)" stroke-width="1.6" />
          </g>
          <g v-else-if="bagType === 'kraft'">
            <path d="M175 255 Q182 249 189 255" fill="none" :stroke="shade(bagColor, -0.25)" stroke-width="2.4" stroke-linecap="round" />
            <path d="M169 272 L195 272 L191 313 L173 313 Z" :fill="bagColor" />
            <path d="M169 272 L195 272 L193 281 L171 281 Z" :fill="shade(bagColor, -0.16)" />
            <path d="M175 282 L177 311 M189 282 L187 311" stroke="rgba(0,0,0,0.1)" stroke-width="1.3" />
          </g>
          <g v-else>
            <path d="M128 152 Q162 194 190 248" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="3.4" stroke-linecap="round" />
            <path d="M180 240 L212 240 L215 284 Q196 290 177 284 Z" :fill="bagColor" />
            <path d="M188 240 Q196 228 204 240" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="2.4" />
            <path d="M180 240 L212 240" stroke="rgba(255,255,255,0.2)" stroke-width="1.8" />
          </g>
        </template>

        <!-- 耳机 -->
        <template v-if="audio">
          <!-- 头戴耳机：头梁沿头部外轮廓拱过头顶，耳罩罩住左右耳外缘 -->
          <template v-if="isArt(audio, 'headphone', 'headphones')">
            <path d="M104 102 C98 54 120 22 150 21 C180 22 202 54 196 102" fill="none" :stroke="audioColor" stroke-width="6.5" stroke-linecap="round" />
            <path d="M104 102 C98 54 120 22 150 21 C180 22 202 54 196 102" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.6" stroke-linecap="round" />
            <rect x="93" y="84" width="21" height="32" rx="10" :fill="audioColor" />
            <rect x="186" y="84" width="21" height="32" rx="10" :fill="audioColor" />
            <rect x="97" y="88" width="13" height="24" rx="6.5" :fill="shade(audioColor, -0.18)" />
            <rect x="190" y="88" width="13" height="24" rx="6.5" :fill="shade(audioColor, -0.18)" />
          </template>
          <!-- 半入耳耳机：小耳塞贴在耳甲，短柄向下，无连线 -->
          <template v-else>
            <ellipse cx="121" cy="96" rx="3.2" ry="4.2" :fill="audioColor" />
            <ellipse cx="179" cy="96" rx="3.2" ry="4.2" :fill="audioColor" />
            <path d="M121 99 L121 107 M179 99 L179 107" :stroke="audioColor" stroke-width="2.4" stroke-linecap="round" />
            <circle cx="120.2" cy="95" r="0.9" fill="#ffffff" opacity="0.75" />
            <circle cx="178.2" cy="95" r="0.9" fill="#ffffff" opacity="0.75" />
          </template>
        </template>
      </g>
    </svg>
    <p class="figure-caption">立体上身示意 · 随所选单品颜色变化</p>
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

const skin = '#d2a176'
const hair = '#372920'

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

// 按 art 细分款式，让不同单品呈现真正不同的轮廓（不只是换色）
const topType = computed(() => {
  const art = String(top.value?.art || '').toLowerCase()
  if (art.includes('hoodie') || art.includes('hood')) return 'hoodie'
  if (art.includes('turtleneck') || art.includes('turtle')) return 'turtleneck'
  if (art.includes('tank') || art.includes('vest')) return 'tank'
  if (art.includes('shirt') || art.includes('blouse')) return 'shirt'
  if (art.includes('tee') || art.includes('tshirt') || art.includes('t-shirt')) return 'tee'
  return 'knit'
})
const outerType = computed(() => {
  const art = String(outer.value?.art || '').toLowerCase()
  if (art.includes('coat') || art.includes('trench')) return 'coat'
  if (art.includes('vest')) return 'vest'
  if (art.includes('shirt')) return 'shirt'
  return 'jacket'
})
const bottomType = computed(() => {
  const art = String(bottom.value?.art || '').toLowerCase()
  if (art.includes('skirt')) return 'skirt'
  if (art.includes('shorts')) return 'shorts'
  if (art.includes('cargo')) return 'cargo'
  if (art.includes('jeans') || art.includes('denim')) return 'jeans'
  return 'pants'
})

// 手的位置随外套袖口长度下移，保证从袖口自然露出且始终可见
const handShift = computed(() => {
  if (!outer.value) return 0
  if (outerType.value === 'coat') return 7
  return 0
})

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
.figure { width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; }
.figure-layer path, .figure-layer rect, .figure-layer circle, .figure-layer ellipse { transition: fill 0.25s ease, stroke 0.25s ease; }
.figure-caption { margin: 4px 0 0; font-size: 11px; color: var(--muted); letter-spacing: 0.02em; }
</style>
