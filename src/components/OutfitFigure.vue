<template>
  <div class="figure-wrap">
    <svg viewBox="0 0 300 470" class="figure" role="img" aria-label="所选单品的立体上身效果">
      <defs>
        <radialGradient :id="gid('figBg')" cx="50%" cy="30%" r="80%">
          <stop offset="0%" stop-color="#fffdf9" />
          <stop offset="100%" stop-color="#ece0ce" />
        </radialGradient>
        <radialGradient :id="gid('figFloor')" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9a68e" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#b9a68e" stop-opacity="0" />
        </radialGradient>

        <!-- 皮肤：圆柱式横向明暗，塑造体积 -->
        <linearGradient :id="gid('skinTrunk')" gradientUnits="userSpaceOnUse" x1="112" y1="0" x2="188" y2="0">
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

        <!-- 脸：径向受光，左上亮 -->
        <radialGradient :id="gid('faceGrad')" gradientUnits="userSpaceOnUse" cx="139" cy="74" r="52">
          <stop offset="0%" :stop-color="shade(skin, 0.2)" />
          <stop offset="55%" :stop-color="skin" />
          <stop offset="100%" :stop-color="shade(skin, -0.24)" />
        </radialGradient>
        <linearGradient :id="gid('hairGrad')" gradientUnits="userSpaceOnUse" x1="106" y1="40" x2="196" y2="180">
          <stop offset="0%" :stop-color="shade(hair, 0.4)" />
          <stop offset="40%" :stop-color="shade(hair, 0.14)" />
          <stop offset="100%" :stop-color="shade(hair, -0.25)" />
        </linearGradient>

        <!-- 衣服：躯干与袖子共享同一横向坐标系，明暗连续，模拟立体 -->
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
      <ellipse cx="150" cy="438" rx="78" ry="14" :fill="gurl('figFloor')" />

      <!-- 双肩包：包体在身后 -->
      <g v-if="bagType === 'backpack'">
        <path d="M116 196 Q104 200 105 224 L108 252 Q120 258 132 250 L128 214 Q124 200 116 196 Z" :fill="shade(bagColor, -0.1)" />
        <path d="M126 146 Q116 176 124 224" fill="none" :stroke="shade(bagColor, -0.18)" stroke-width="7" stroke-linecap="round" />
        <path d="M174 146 Q184 176 176 224" fill="none" :stroke="shade(bagColor, -0.18)" stroke-width="7" stroke-linecap="round" />
        <path d="M126 146 Q116 176 124 224 M174 146 Q184 176 176 224" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.8" stroke-linecap="round" />
      </g>

      <g class="figure-layer">
        <!-- 后层头发：柔顺波波头（Bob），发尾收在下颌附近并自然内扣 -->
        <path d="M150 28 C118 28 103 50 103 84 C103 112 108 134 117 147 Q123 155 129 145 C124 125 124 100 128 80 C134 61 140 55 150 55 C160 55 166 61 172 80 C176 100 176 125 171 145 Q177 155 183 147 C192 134 197 112 197 84 C197 50 182 28 150 28 Z" :fill="gurl('hairGrad')" />
        <!-- 后层发尾内扣高光 -->
        <path d="M118 140 Q123 150 129 142 M182 140 Q177 150 171 142" fill="none" :stroke="shade(hair, 0.34)" stroke-width="1.6" opacity="0.5" stroke-linecap="round" />

        <!-- 连帽衫兜帽：放下，堆在肩颈后 -->
        <template v-if="hoodItem">
          <path d="M112 153 Q107 126 128 123 Q150 117 172 123 Q193 126 188 153 Q168 143 150 143 Q132 143 112 153 Z" :fill="shade(hoodColor, -0.32)" />
          <path d="M119 150 Q115 130 132 128 Q150 123 168 128 Q185 130 181 150 Q166 141 150 141 Q134 141 119 150 Z" :fill="shade(hoodColor, -0.12)" />
        </template>

        <!-- 腿：圆柱渐变 + 高光 + 内侧阴影 -->
        <path d="M127 246 L149 246 L146 412 L131 412 Z" :fill="gurl('skinLegL')" />
        <path d="M151 246 L173 246 L169 412 L154 412 Z" :fill="gurl('skinLegR')" />
        <path d="M134 258 L133 405 M162 258 L163 405" stroke="rgba(255,255,255,0.16)" stroke-width="2.4" fill="none" />
        <path d="M147 258 L147 406" stroke="rgba(0,0,0,0.06)" stroke-width="2" />
        <!-- 膝盖高光 -->
        <ellipse cx="138" cy="330" rx="5" ry="7" fill="rgba(255,255,255,0.12)" />
        <ellipse cx="163" cy="330" rx="5" ry="7" fill="rgba(255,255,255,0.08)" />

        <!-- 躯干皮肤：先画，让袖子盖在其边缘之上，避免肤色从袖口与衣身之间漏出 -->
        <path d="M116 144 Q150 136 184 144 L180 252 L120 252 Z" :fill="gurl('skinTrunk')" />
        <!-- 锁骨阴影 -->
        <path d="M138 134 Q150 142 162 134 L161 139 Q150 147 139 139 Z" :fill="shade(skin, -0.24)" opacity="0.45" />

        <!-- 手臂：画在袖子之下，宽度略小于袖子，被袖子完整包住，只在袖口下露出手腕 -->
        <path d="M125 150 L116 232 Q115 240 122 241 L127 238 L132 158 Z" :fill="gurl('skinArmL')" />
        <path d="M175 150 L184 232 Q185 240 178 241 L173 238 L168 158 Z" :fill="gurl('skinArmR')" />
        <path d="M123 162 L119 228 M177 162 L181 228" stroke="rgba(255,255,255,0.18)" stroke-width="2" fill="none" />

        <!-- 上衣袖子：盖住手臂与躯干边缘，宽松合身；随后衣身盖住肩部接缝 -->
        <template v-if="top">
          <path d="M119 146 L106 232 Q105 242 115 243 L125 238 L134 158 Z" :fill="gurl('topGrad')" />
          <path d="M181 146 L194 232 Q195 242 185 243 L175 238 L166 158 Z" :fill="gurl('topGrad')" />
          <path d="M117 158 L110 230 M183 158 L190 230" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="2" />
          <path d="M126 160 L121 232 M174 160 L179 232" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1.6" />
          <!-- 袖口 -->
          <path d="M106 233 Q110 240 115 243 L125 238 L124 232 Z" :fill="shade(topColor, -0.26)" />
          <path d="M194 233 Q190 240 185 243 L175 238 L176 232 Z" :fill="shade(topColor, -0.26)" />
        </template>

        <!-- 脖子 -->
        <path d="M140 114 L160 114 L162 148 Q150 157 138 148 Z" :fill="gurl('skinNeck')" />
        <path d="M140 114 Q150 124 160 114 L160 122 Q150 132 140 122 Z" :fill="shade(skin, -0.28)" opacity="0.4" />
        <!-- 脖子在下颌下的投影 -->
        <path d="M141 120 Q150 130 159 120 L159 125 Q150 135 141 125 Z" :fill="shade(skin, -0.34)" opacity="0.32" />

        <!-- 头：耳、脸、五官 -->
        <ellipse cx="120" cy="96" rx="5.5" ry="9" :fill="shade(skin, -0.08)" />
        <ellipse cx="180" cy="96" rx="5.5" ry="9" :fill="shade(skin, -0.14)" />
        <path d="M150 48 C131 48 119 64 119 86 C119 106 132 120 150 125 C168 120 181 106 181 86 C181 64 169 48 150 48 Z" :fill="gurl('faceGrad')" />
        <!-- 右侧脸颊阴影塑造立体 -->
        <path d="M170 66 C179 76 179 100 166 114 C175 104 175 78 166 66 Z" :fill="shade(skin, -0.2)" opacity="0.35" />
        <path d="M132 108 Q150 120 168 108 Q160 122 150 123 Q140 122 132 108 Z" :fill="shade(skin, -0.2)" opacity="0.28" />

        <!-- 前发：柔和中分刘海，紧贴额头，弧度自然（无垂落发绺） -->
        <path d="M119 86 C115 54 132 38 150 38 C168 38 185 54 181 86 C177 68 168 60 158 63 C154 64 151 68 150 72 C149 68 146 64 142 63 C132 60 123 68 119 86 Z" :fill="gurl('hairGrad')" />
        <!-- 刘海柔和高光与发丝纹理 -->
        <path d="M124 74 Q132 56 147 56 M153 56 Q168 56 176 74" fill="none" :stroke="shade(hair, 0.42)" stroke-width="1.7" opacity="0.42" stroke-linecap="round" />
        <path d="M137 53 Q150 48 163 53" fill="none" :stroke="shade(hair, 0.5)" stroke-width="1.4" opacity="0.36" stroke-linecap="round" />
        <!-- 两侧发尾贴脸自然内扣，收在下颌，不垂成长须 -->
        <path d="M120 84 C117 102 118 122 124 138 Q127 145 131 138 C127 120 127 100 129 86 Z" :fill="gurl('hairGrad')" />
        <path d="M180 84 C183 102 182 122 176 138 Q173 145 169 138 C173 120 173 100 171 86 Z" :fill="gurl('hairGrad')" />

        <!-- 眉毛 -->
        <path d="M130 82 Q137 78 144 82 M156 82 Q163 78 170 82" fill="none" :stroke="shade(hair, 0.15)" stroke-width="2" stroke-linecap="round" />
        <!-- 眼：眼白 + 虹膜 + 瞳孔 + 高光 + 上眼睑 -->
        <path d="M130 94 Q136 89 143 94 Q136 99 130 94 Z" fill="#fbf5ee" />
        <path d="M157 94 Q164 89 170 94 Q164 99 157 94 Z" fill="#fbf5ee" />
        <circle cx="136.5" cy="94" r="3.2" fill="#5b3b2b" />
        <circle cx="163.5" cy="94" r="3.2" fill="#5b3b2b" />
        <circle cx="136.5" cy="94" r="1.5" fill="#241812" />
        <circle cx="163.5" cy="94" r="1.5" fill="#241812" />
        <circle cx="137.8" cy="92.8" r="1.1" fill="#ffffff" />
        <circle cx="164.8" cy="92.8" r="1.1" fill="#ffffff" />
        <path d="M130 93 Q136 88 143 93 M157 93 Q164 88 170 93" fill="none" :stroke="shade(hair, 0.05)" stroke-width="1.4" stroke-linecap="round" />
        <path d="M132 95 Q136 97 141 95 M159 95 Q164 97 168 95" fill="none" :stroke="shade(skin, -0.2)" stroke-width="0.8" opacity="0.5" />
        <!-- 鼻：鼻梁高光 + 鼻头阴影 + 鼻孔 -->
        <path d="M149 92 L149 103" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" stroke-linecap="round" />
        <path d="M146 105 Q150 108 154 105" fill="none" :stroke="shade(skin, -0.3)" stroke-width="1.2" stroke-linecap="round" />
        <path d="M147 105 L146 107 M153 105 L154 107" stroke="rgba(0,0,0,0.16)" stroke-width="1" stroke-linecap="round" />
        <!-- 嘴 -->
        <path d="M143 113 Q150 109 157 113 Q150 117 143 113 Z" fill="#b4645c" />
        <path d="M143 113 Q150 112 157 113" fill="none" :stroke="shade('#b4645c', -0.28)" stroke-width="1" />
        <path d="M146 115 Q150 117 154 115" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="0.8" />
        <!-- 腮红 -->
        <ellipse cx="130" cy="104" rx="7" ry="3.4" fill="#d9856f" opacity="0.2" />
        <ellipse cx="170" cy="104" rx="7" ry="3.4" fill="#d9856f" opacity="0.2" />

        <!-- 下装 -->
        <template v-if="bottom">
          <template v-if="isArt(bottom, 'skirt')">
            <path d="M126 244 L174 244 L199 330 Q150 346 101 330 Z" :fill="gurl('bottomGrad')" />
            <path d="M138 248 L126 334 M150 248 L150 338 M162 248 L174 334" stroke="rgba(255,255,255,0.14)" stroke-width="2" fill="none" />
            <path d="M144 250 L138 336 M156 250 L162 336" stroke="rgba(0,0,0,0.1)" stroke-width="1.4" fill="none" />
            <path d="M126 244 L174 244" stroke="rgba(255,255,255,0.26)" stroke-width="2.4" />
          </template>
          <template v-else-if="isArt(bottom, 'shorts')">
            <path d="M127 246 L173 246 L172 304 L154 304 L150 286 L146 304 L128 304 Z" :fill="gurl('bottomGrad')" />
            <path d="M150 250 L150 286" stroke="rgba(0,0,0,0.14)" stroke-width="1.6" />
            <path d="M127 246 L173 246" stroke="rgba(255,255,255,0.24)" stroke-width="2.2" />
          </template>
          <template v-else>
            <path d="M126 240 Q150 246 174 240 L174 256 Q150 262 126 256 Z" :fill="shade(bottomColor, -0.16)" />
            <path d="M127 252 L148 252 L146 412 L130 412 Z" :fill="gurl('bottomGrad')" />
            <path d="M152 252 L173 252 L170 412 L154 412 Z" :fill="gurl('bottomGrad')" />
            <path d="M135 258 L134 404" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" />
            <path d="M165 258 L166 404" stroke="rgba(255,255,255,0.1)" stroke-width="2" fill="none" />
            <path d="M150 258 L150 405" stroke="rgba(0,0,0,0.12)" stroke-width="1.6" />
            <!-- 腰头褶皱 -->
            <path d="M132 255 L131 266 M168 255 L169 266" stroke="rgba(0,0,0,0.12)" stroke-width="1.2" />
          </template>
        </template>
        <template v-else>
          <path d="M126 240 Q150 246 174 240 L174 256 Q150 262 126 256 Z" fill="#d6c8b4" />
          <path d="M128 252 L148 252 L146 410 L131 410 Z" fill="#e0d4c0" />
          <path d="M152 252 L172 252 L169 410 L154 410 Z" fill="#dcd0bc" />
        </template>

        <!-- 上衣衣身：盖住袖子肩部接缝，U 形领 -->
        <template v-if="top">
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146 L186 160 Q180 174 177 202 L175 244 Q150 250 125 244 L123 202 Q120 174 114 160 Z" :fill="gurl('topGrad')" />
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146" fill="none" :stroke="shade(topColor, -0.3)" stroke-width="2.6" stroke-linecap="round" />
          <!-- 领口内阴影 -->
          <path d="M139 154 Q150 166 161 154 Q150 160 139 154 Z" :fill="shade(topColor, -0.34)" opacity="0.5" />
          <!-- 胸前褶皱与高光 -->
          <path d="M132 166 Q138 190 134 224" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2" />
          <path d="M168 166 Q162 190 166 224" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1.6" />
          <path d="M125 238 Q150 244 175 238 L175 244 Q150 250 125 244 Z" :fill="shade(topColor, -0.28)" opacity="0.42" />
          <template v-if="isArt(top, 'hoodie')">
            <path d="M143 168 L141 190 M157 168 L159 190" stroke="#f6eee2" stroke-width="1.6" stroke-linecap="round" fill="none" />
            <circle cx="141" cy="191" r="2" fill="#f6eee2" />
            <circle cx="159" cy="191" r="2" fill="#f6eee2" />
          </template>
          <template v-else-if="isArt(top, 'shirt', 'knit', 'blouse')">
            <path d="M150 166 L150 236" stroke="rgba(255,255,255,0.18)" stroke-width="1.4" />
          </template>
        </template>
        <template v-else>
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146 L186 160 Q180 174 177 202 L175 244 Q150 250 125 244 L123 202 Q120 174 114 160 Z" fill="#e8dfd1" />
          <path d="M116 146 Q132 141 139 154 Q150 166 161 154 Q168 141 184 146" fill="none" stroke="#d0c1ab" stroke-width="2.6" stroke-linecap="round" />
          <path d="M119 146 L105 233 Q104 242 114 243 L124 238 L129 158 Z" fill="#e8dfd1" />
          <path d="M181 146 L195 233 Q196 242 186 243 L176 238 L171 158 Z" fill="#ddd2c1" />
        </template>

        <!-- 外套：开襟露出内搭 -->
        <template v-if="outer">
          <path d="M181 146 L195 233 Q196 242 186 243 L176 238 L170 158 Z" :fill="gurl('outerGrad')" />
          <path d="M119 146 L105 233 Q104 242 114 243 L124 238 L130 158 Z" :fill="gurl('outerGrad')" />
          <path d="M114 144 Q132 139 141 152 L150 172 L159 152 Q168 139 186 144 L188 160 Q182 176 180 206 L178 248 Q150 254 122 248 L120 206 Q118 176 112 160 Z" :fill="gurl('outerGrad')" />
          <!-- 门襟 -->
          <path d="M141 152 L150 172 L138 166 Z M159 152 L150 172 L162 166 Z" :fill="shade(outerColor, -0.26)" />
          <path d="M150 172 L150 246" stroke="rgba(0,0,0,0.16)" stroke-width="1.4" />
          <path d="M123 160 L116 234 M177 160 L184 234" stroke="rgba(255,255,255,0.14)" stroke-width="2" fill="none" />
          <circle cx="145" cy="198" r="1.6" :fill="shade(outerColor, 0.5)" />
          <circle cx="155" cy="198" r="1.6" :fill="shade(outerColor, 0.5)" />
        </template>

        <!-- 鞋子：按单品 id 画不同鞋型 -->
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
          <template v-if="isArt(accessory, 'earring')">
            <circle cx="121" cy="100" r="3.2" :fill="accessoryColor" />
            <circle cx="179" cy="100" r="3.2" :fill="accessoryColor" />
            <path d="M121 103 L121 110 M179 103 L179 110" :stroke="accessoryColor" stroke-width="1.4" />
          </template>
          <template v-else-if="isArt(accessory, 'necklace')">
            <path d="M137 148 Q150 170 163 148" fill="none" :stroke="accessoryColor" stroke-width="2" />
            <circle cx="150" cy="169" r="4" :fill="accessoryColor" />
            <circle cx="149" cy="168" r="1.4" fill="#ffffff" opacity="0.6" />
          </template>
          <template v-else-if="isArt(accessory, 'cap')">
            <path d="M118 72 Q150 44 182 72 L180 80 Q150 68 120 80 Z" :fill="accessoryColor" />
            <path d="M178 78 Q200 78 206 86 L178 88 Z" :fill="shade(accessoryColor, -0.16)" />
            <path d="M132 60 Q150 50 168 60" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.6" />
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

        <!-- 包袋：按单品 id 画不同包型 -->
        <template v-if="bag && bagType !== 'backpack'">
          <g v-if="bagType === 'tote'">
            <path d="M176 258 Q184 238 196 252 M188 258 Q196 238 208 252" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="3" />
            <path d="M172 258 L214 258 L210 302 Q193 308 176 302 Z" :fill="bagColor" />
            <path d="M172 258 L214 258" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
            <path d="M178 262 L176 298" stroke="rgba(255,255,255,0.12)" stroke-width="1.6" />
          </g>
          <g v-else-if="bagType === 'kraft'">
            <path d="M172 258 L214 258 L208 302 L178 302 Z" :fill="bagColor" />
            <path d="M172 258 L214 258 L210 268 L176 268 Z" :fill="shade(bagColor, -0.16)" />
            <path d="M178 268 L182 302 M208 268 L204 302" stroke="rgba(0,0,0,0.1)" stroke-width="1.4" />
            <path d="M186 258 Q193 246 200 258" fill="none" :stroke="shade(bagColor, -0.25)" stroke-width="2.4" />
          </g>
          <g v-else>
            <path d="M120 158 Q156 190 186 254" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="3.5" />
            <rect x="172" y="252" width="40" height="44" rx="9" :fill="bagColor" />
            <path d="M181 252 Q192 236 203 252" fill="none" :stroke="shade(bagColor, -0.2)" stroke-width="2.6" />
          </g>
        </template>

        <!-- 耳机 -->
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
