<template>
  <div class="creators-page">
    <!-- 英雄区 -->
    <header class="hero">
      <div class="hero-glow hero-glow-a"></div>
      <div class="hero-glow hero-glow-b"></div>
      <div class="hero-inner">
        <div class="hero-copy">
          <span class="hero-kicker">INSPIRATION · BILIBILI</span>
          <h1>B 站灵感清单<span class="hero-dot">.</span></h1>
          <p>会挑颜色、懂真实身材、选得平价——这几位 UP 主和我们做推荐的标准一样。想看「穿在身上到底是什么样」，去他们主页找答案。</p>
          <div class="hero-stats">
            <div class="stat"><strong>6</strong><span>位精选 UP 主</span></div>
            <div class="stat"><strong>4</strong><span>类内容方向</span></div>
            <div class="stat"><strong>100<span class="pct">%</span></strong><span>真实上身分享</span></div>
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="art-card art-card-back"></div>
          <div class="art-card art-card-mid"></div>
          <div class="art-card art-card-front">
            <span class="art-play">▶</span>
            <span class="art-line art-line-a"></span>
            <span class="art-line art-line-b"></span>
            <span class="art-line art-line-c"></span>
          </div>
          <span class="art-spark art-spark-a">✦</span>
          <span class="art-spark art-spark-b">✦</span>
        </div>
      </div>
    </header>

    <div class="container">
      <!-- 使用说明 -->
      <div class="howto">
        <span class="howto-tag">HOW TO USE</span>
        <p><strong>本站</strong>把颜色、预算和适合理由讲清楚；<strong>他们</strong>把「穿上身到底怎么样」拍给你看。两边对照，踩雷概率小很多。</p>
      </div>

      <!-- 本期精选 -->
      <section class="spotlight">
        <div class="spotlight-cover" :style="{ backgroundImage: `url(${featured.bg})` }">
          <span class="cover-tint" :style="{ background: featured.cover }"></span>
          <span class="spotlight-tag">本周精选 · EDITOR'S PICK</span>
          <span v-if="featured.itemNote" class="item-note">{{ featured.itemNote }}</span>
          <span class="spotlight-word">{{ featured.word }}</span>
          <span class="spotlight-deco deco-a"></span>
          <span class="spotlight-deco deco-b"></span>
        </div>
        <div class="spotlight-body">
          <div class="spotlight-head">
            <div class="spotlight-avatar" :style="{ background: featured.tone }">{{ featured.mark }}</div>
            <div>
              <h2>{{ featured.name }}</h2>
              <div class="chip-row">
                <span v-for="t in featured.tags" :key="t" class="chip">{{ t }}</span>
              </div>
            </div>
          </div>
          <p class="spotlight-reason">{{ featured.reason }}</p>
          <div class="spotlight-video">
            <span class="play-dot">▶</span>
            <span>{{ featured.highlight }}</span>
          </div>
          <a class="btn btn-primary" :href="featured.url" target="_blank" rel="noopener noreferrer">去 B 站看 TA <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <!-- 筛选 -->
      <div class="filter-row">
        <div class="tabs">
          <button v-for="f in filters" :key="f" class="tab" :class="{ active: activeFilter === f }" @click="activeFilter = f">
            <span class="tab-dot" :style="{ background: dotColor(f) }"></span>{{ f }}
          </button>
        </div>
        <span class="filter-count">{{ filtered.length }} 位博主</span>
      </div>

      <!-- 博主卡片 -->
      <div class="creator-grid">
        <article v-for="c in filtered" :key="c.name" class="creator-card">
          <div class="cover" :style="{ backgroundImage: `url(${c.bg})` }">
            <span class="cover-tint" :style="{ background: c.cover }"></span>
            <span class="cover-index">{{ String(c.no).padStart(2, '0') }}</span>
            <span v-if="c.itemNote" class="item-note">{{ c.itemNote }}</span>
            <span class="cover-word">{{ c.word }}</span>
            <span class="cover-ring"></span>
            <span class="cover-ring ring2"></span>
          </div>
          <div class="card-main">
            <div class="creator-top">
              <div class="avatar" :style="{ background: c.tone }">{{ c.mark }}</div>
              <div class="creator-id">
                <h3>{{ c.name }}</h3>
                <span class="creator-meta">B站 · {{ c.fans }} 关注</span>
              </div>
            </div>
            <div class="chip-row chip-row-sm">
              <span v-for="t in c.tags" :key="t" class="chip">{{ t }}</span>
            </div>
            <p class="creator-reason">{{ c.reason }}</p>
            <div class="video-list">
              <div class="video-item" v-for="(v, vi) in c.videos" :key="vi">
                <span class="video-play">▶</span>
                <span class="video-title">{{ v }}</span>
              </div>
            </div>
            <a class="btn btn-outline creator-link" :href="c.url" target="_blank" rel="noopener noreferrer">去 B 站看 TA <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>

      <!-- 行动区 -->
      <div class="end-card">
        <div class="end-badge" aria-hidden="true">
          <svg viewBox="0 0 48 48">
            <path d="M15 18 h18 l2 22 a3 3 0 0 1 -3 3 H16 a3 3 0 0 1 -3 -3 Z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" />
            <path d="M19 18 v-4 a5 5 0 0 1 10 0 v4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
            <path d="M24 25 v9 M20 30 l4 4 4 -4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <div class="end-copy">
          <span class="eyebrow">NEXT STEP</span>
          <h3>看完灵感，回来配一套自己的</h3>
          <p>把学到的颜色思路用到自由搭配里，预算和黄黑皮友好度会自动帮你算。</p>
        </div>
        <RouterLink class="btn btn-gold" to="/mix">去自由搭配 <span aria-hidden="true">→</span></RouterLink>
      </div>

      <!-- 页脚说明：无框低调小字 -->
      <p class="page-note">博主信息整理自公开资料，账号与视频以 B 站实际页面为准；跳转为站内搜索结果。试色效果因人而异，建议先小范围试用。</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const search = (keyword) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(keyword)}`
// 项目部署在子路径下，用 BASE_URL 拼背景图地址
const asset = (name) => `${import.meta.env.BASE_URL}images/creator-bg/${name}`

const creators = [
  {
    no: 1,
    name: 'Gooddnesss',
    mark: 'G',
    tone: '#5f92b8',
    tags: ['穿搭', '黑黄皮男生', '170cm', '平价质感'],
    categories: ['穿搭', '平价好物'],
    cover: 'linear-gradient(135deg,#94c0dd,#4d82a8)',
    bg: asset('hoodie.jpg'),
    word: '配色',
    fans: '32.6万',
    reason: '从 170cm 黑黄皮男生的视角讲配色，把「黑白灰能不能穿、彩色怎么挑」拆得很明白，选品也控制在学生党能接受的价位。',
    videos: ['原来170黑黄皮才是穿搭圣体！', '119元加绒卫衣｜黑黄皮秋冬指南'],
    itemNote: '对应单品：加绒连帽卫衣 / 多色搭配',
    url: search('Gooddnesss')
  },
  {
    no: 2,
    name: '甜辣酱Sweetchili',
    mark: '甜',
    tone: '#d96f7e',
    tags: ['穿搭', '微胖梨形', '黑黄皮', '显瘦思路'],
    categories: ['穿搭'],
    cover: 'linear-gradient(135deg,#b9c9e0,#7b93bd)',
    bg: asset('skirt.jpg'),
    word: '显瘦',
    fans: '28.4万',
    reason: '主打微胖梨形和黑黄皮的真实试穿，不靠修图制造焦虑，重点讲「为什么这件显瘦」，很适合身材普通的同学参考。',
    videos: ['微胖申请入夏！5件梨形显瘦上衣', '马面裙+吊带=通勤王炸？'],
    itemNote: '对应单品：印花半裙 / 显瘦上衣',
    url: search('甜辣酱Sweetchili')
  },
  {
    no: 3,
    name: '啊哈哈哈哈哈黑猫警长',
    mark: '喵',
    tone: '#8a7fc4',
    tags: ['美妆', '黄黑皮试色', '平价好物'],
    categories: ['美妆', '平价好物'],
    cover: 'linear-gradient(135deg,#b6a6e6,#8779c9)',
    bg: asset('lipstick.jpg'),
    word: '试色',
    fans: '41.2万',
    reason: '黄黑皮唇釉试色做得早也做得细，低饱和色系、叠涂法的参考价值很高；说话风趣，试色不端着。',
    videos: ['黄黑皮唇釉试色合集', '三合一叠涂法｜平价卸妆分享'],
    itemNote: '对应内容：黄黑皮唇釉试色',
    url: search('啊哈哈哈哈哈黑猫警长')
  },
  {
    no: 4,
    name: '妧雪呀',
    mark: '妧',
    tone: '#6aa98b',
    tags: ['穿搭', '学生党', '一衣多穿', '平价'],
    categories: ['穿搭', '平价好物'],
    cover: 'linear-gradient(135deg,#93ccae,#5fa483)',
    bg: asset('dress.webp'),
    word: '一衣多穿',
    fans: '19.8万',
    reason: '四季平价日常穿搭，尤其擅长一衣多穿和显高显瘦，面向学生和刚工作的年轻人，预算参考性很强。',
    videos: ['夏季连衣裙合集', '黄色系与绿色系连衣裙分享'],
    itemNote: '对应单品：连衣裙 / 一衣多穿',
    url: search('妧雪呀')
  },
  {
    no: 5,
    name: '吕政懋MaoMao',
    mark: 'M',
    tone: '#5c9bbd',
    tags: ['穿搭', '基础款', '长裤选购', '平价'],
    categories: ['穿搭', '平价好物'],
    cover: 'linear-gradient(135deg,#8fc6df,#5b98bb)',
    bg: asset('pants.jpg'),
    word: '基础款',
    fans: '35.1万',
    reason: '挖平价基础款很有一套，优衣库系列和「不挑人长裤」这类选题对预算有限、又想穿得干净的人特别实用。',
    videos: ['99元最强长袖｜优衣库U新品', '平价神裤｜12条不挑人长裤'],
    itemNote: '对应单品：基础款长裤 / 针织长袖',
    url: search('吕政懋MaoMao')
  },
  {
    no: 6,
    name: '鱼九九',
    mark: '九',
    tone: '#e0a94f',
    tags: ['穿搭', '平价百搭', '单品分享'],
    categories: ['穿搭', '平价好物'],
    cover: 'linear-gradient(135deg,#b8d0dd,#7fa4ba)',
    bg: asset('coat.webp'),
    word: '平价百搭',
    fans: '26.7万',
    reason: '把「平价又百搭」这件事做成了系列，上衣裤子、厚外套都是按件拆解，适合照着清单补齐基础衣橱。',
    videos: ['12款平价百搭上衣裤子大分享', '13款平价厚外套分享'],
    itemNote: '对应单品：呢子厚外套 / 百搭上衣',
    url: 'https://space.bilibili.com/13390535/'
  }
]

const featured = creators[0]

const filters = ['全部', '穿搭', '美妆', '平价好物']
const activeFilter = ref('全部')
const filtered = computed(() => activeFilter.value === '全部'
  ? creators
  : creators.filter((c) => c.categories.includes(activeFilter.value)))

const dotColor = (f) => ({
  '全部': '#3c6f96',
  '穿搭': '#5fa483',
  '美妆': '#8779c9',
  '平价好物': '#dda043'
}[f] || '#3c6f96')
</script>

<style scoped>
.creators-page { padding-bottom: 48px; }

/* 英雄区 */
.hero { position: relative; background: linear-gradient(115deg, #f7fbfd 0%, #e4f0f8 54%, #d3e6f3 100%); color: var(--ink); overflow: hidden; }
.hero-glow { position: absolute; border-radius: 50%; filter: blur(70px); opacity: 0.5; pointer-events: none; }
.hero-glow-a { width: 360px; height: 360px; top: -140px; right: 8%; background: #7fb2d4; opacity: 0.35; }
.hero-glow-b { width: 300px; height: 300px; bottom: -160px; right: 26%; background: #9dc4bb; opacity: 0.28; }
.hero-inner { position: relative; z-index: 1; max-width: 1120px; margin: 0 auto; padding: 52px 32px 46px; display: flex; align-items: center; justify-content: space-between; gap: 40px; }
.hero-copy { max-width: 640px; }
.hero-kicker { font-family: var(--serif); font-size: 12px; letter-spacing: 0.24em; color: #3c6f96; }
.hero h1 { margin: 12px 0 14px; font-family: var(--serif); font-size: clamp(40px, 5vw, 60px); font-weight: 500; letter-spacing: 0.01em; line-height: 1.1; }
.hero-dot { color: #4b86b0; }
.hero p { margin: 0; font-size: 15px; line-height: 1.85; color: #435967; max-width: 590px; }
.hero-stats { display: flex; gap: 34px; margin-top: 30px; }
.stat { display: flex; flex-direction: column; gap: 2px; }
.stat strong { font-family: var(--serif); font-size: 32px; font-weight: 500; color: #233745; line-height: 1; }
.stat .pct { font-size: 16px; }
.stat span { font-size: 12px; color: #6b7f8d; letter-spacing: 0.04em; }

/* 英雄装饰卡 */
.hero-art { position: relative; width: 240px; height: 200px; flex: none; }
.art-card { position: absolute; width: 150px; height: 108px; border-radius: 14px; }
.art-card-back { top: 6px; left: 4px; background: linear-gradient(135deg,#7aa8c8,#3c6f96); transform: rotate(-13deg); opacity: 0.6; }
.art-card-mid { top: 22px; left: 44px; background: linear-gradient(135deg,#7fb3ac,#4d8a82); transform: rotate(7deg); opacity: 0.7; }
.art-card-front { top: 46px; left: 34px; background: linear-gradient(135deg,#ffffff,#edf5fb); box-shadow: 0 18px 40px rgba(29,60,86,0.22); border: 1px solid rgba(60,111,150,0.14); overflow: hidden; }
.art-play { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 40px; height: 40px; border-radius: 50%; background: #3c6f96; color: #fff; font-size: 14px; display: grid; place-items: center; padding-left: 3px; box-shadow: 0 6px 14px rgba(60,111,150,0.5); }
.art-line { position: absolute; height: 6px; border-radius: 3px; background: #c2d3e0; }
.art-line-a { width: 84px; left: 14px; bottom: 18px; }
.art-line-b { width: 58px; left: 14px; bottom: 30px; opacity: 0.7; }
.art-line-c { width: 40px; left: 14px; bottom: 42px; opacity: 0.45; }
.art-spark { position: absolute; color: #4c82a8; font-size: 22px; }
.art-spark-a { top: 0; right: 12px; }
.art-spark-b { bottom: 8px; left: 8px; font-size: 16px; }

/* 使用说明 */
.howto { margin: 26px 0 24px; display: flex; align-items: center; gap: 16px; background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 16px 20px; box-shadow: var(--shadow); }
.howto-tag { flex: none; font-family: var(--serif); font-size: 11px; letter-spacing: 0.14em; color: var(--accent); border: 1px solid var(--accent-soft); background: var(--accent-soft); padding: 5px 10px; border-radius: 999px; }
.howto p { margin: 0; font-size: 13.5px; line-height: 1.7; color: var(--ink-soft); }
.howto strong { color: var(--ink); }

/* 本期精选 */
.spotlight { display: grid; grid-template-columns: 300px 1fr; overflow: hidden; background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); box-shadow: var(--shadow); margin-bottom: 30px; }
.spotlight-cover { position: relative; min-height: 250px; overflow: hidden; background-size: cover; background-position: center; }
/* 半透明色罩：盖在背景照片上，保证文字可读 */
.cover-tint { position: absolute; inset: 0; z-index: 1; opacity: 0.52; }
/* 背景图对应单品说明：低调地压在封面左上，明确照片与推荐内容一致 */
.item-note { position: absolute; top: 34px; left: 16px; z-index: 2; font-size: 10.5px; letter-spacing: 0.02em; color: #fff; background: rgba(0,0,0,0.3); backdrop-filter: blur(4px); padding: 3px 9px; border-radius: 999px; max-width: 78%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.spotlight-tag { position: absolute; top: 16px; left: 16px; z-index: 2; font-size: 11px; letter-spacing: 0.08em; color: #fff; background: rgba(0,0,0,0.22); backdrop-filter: blur(4px); padding: 5px 11px; border-radius: 999px; }
/* 本期精选同时有两枚标签，向下错开避免文字重叠 */
.spotlight-cover .item-note { top: 44px; }
.spotlight-word { position: absolute; bottom: 14px; right: 20px; z-index: 2; font-family: var(--serif); font-size: 54px; font-weight: 600; color: rgba(255,255,255,0.85); letter-spacing: 0.05em; }
.spotlight-deco { position: absolute; border: 2px solid rgba(255,255,255,0.35); border-radius: 50%; }
.deco-a { width: 180px; height: 180px; top: 40px; left: -40px; }
.deco-b { width: 120px; height: 120px; top: 90px; right: -30px; }
.spotlight-body { padding: 26px 28px; display: flex; flex-direction: column; }
.spotlight-head { display: flex; align-items: center; gap: 14px; }
.spotlight-avatar { width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; color: #fff; font-family: var(--serif); font-size: 22px; flex: none; box-shadow: 0 4px 12px rgba(0,0,0,0.14); }
.spotlight-head h2 { margin: 0 0 6px; font-size: 20px; font-weight: 600; }
.spotlight-reason { font-size: 13.5px; line-height: 1.8; color: var(--ink-soft); margin: 16px 0; }
.spotlight-video { display: flex; align-items: center; gap: 10px; background: var(--paper); border-radius: 10px; padding: 11px 14px; margin-bottom: 18px; font-size: 12.5px; color: var(--ink-soft); }
.play-dot { flex: none; width: 22px; height: 22px; border-radius: 50%; background: var(--accent); color: #fff; font-size: 9px; display: grid; place-items: center; padding-left: 2px; }
.spotlight-body .btn { align-self: flex-start; }

/* 筛选 */
.filter-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 18px; }
.tabs { display: flex; gap: 8px; flex-wrap: wrap; }
.tab { display: inline-flex; align-items: center; gap: 7px; border: 1px solid var(--line-strong); background: transparent; color: var(--ink-soft); padding: 8px 16px; border-radius: 999px; font-size: 13px; cursor: pointer; transition: all 0.18s ease; }
.tab:hover { border-color: var(--ink); }
.tab.active { background: var(--ink); border-color: var(--ink); color: var(--paper); }
.tab-dot { width: 8px; height: 8px; border-radius: 50%; }
.filter-count { font-size: 12px; color: var(--muted); white-space: nowrap; }

/* 卡片网格 */
.creator-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.creator-card { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow); transition: transform 0.2s ease, box-shadow 0.2s ease; display: flex; flex-direction: column; }
.creator-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lift); }

/* 封面 */
.cover { position: relative; height: 78px; overflow: hidden; background-size: cover; background-position: center; }
.cover-index { position: absolute; top: 12px; left: 16px; z-index: 2; font-family: var(--serif); font-size: 13px; letter-spacing: 0.12em; color: rgba(255,255,255,0.95); text-shadow: 0 1px 4px rgba(0,0,0,0.3); }
.cover-word { position: absolute; bottom: 6px; right: 18px; z-index: 2; font-family: var(--serif); font-size: 34px; font-weight: 600; color: rgba(255,255,255,0.92); letter-spacing: 0.05em; text-shadow: 0 2px 6px rgba(0,0,0,0.35); }
.cover-ring { position: absolute; z-index: 2; width: 120px; height: 120px; top: -50px; right: 70px; border: 1.5px solid rgba(255,255,255,0.4); border-radius: 50%; }
.cover-ring.ring2 { width: 70px; height: 70px; top: -18px; right: 120px; opacity: 0.6; }

.card-main { padding: 0 20px 20px; display: flex; flex-direction: column; flex: 1; }
.creator-top { display: flex; align-items: center; gap: 12px; margin-top: -20px; position: relative; z-index: 1; }
.avatar { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; color: #fff; font-family: var(--serif); font-size: 19px; flex: none; border: 3px solid var(--card); box-shadow: 0 4px 12px rgba(0,0,0,0.14); }
.creator-id h3 { margin: 0; font-size: 16px; font-weight: 600; line-height: 1.3; }
.creator-meta { font-size: 11.5px; color: var(--muted); }
.chip-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.chip-row-sm { margin-top: 14px; }

.creator-reason { font-size: 13px; line-height: 1.8; color: var(--ink-soft); margin: 14px 0; }

.video-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
.video-item { display: flex; align-items: flex-start; gap: 9px; font-size: 12.5px; color: var(--ink-soft); line-height: 1.5; }
.video-play { flex: none; width: 18px; height: 18px; margin-top: 1px; border-radius: 5px; background: var(--accent-soft); color: var(--accent); font-size: 8px; display: grid; place-items: center; padding-left: 1px; }

.creator-link { margin-top: auto; text-align: center; }
.btn-outline { background: transparent; border: 1px solid var(--line-strong); color: var(--ink); }
.btn-outline:hover { border-color: var(--accent); color: var(--accent); }

/* 页脚说明与行动区 */
.page-note { margin: 18px 2px 4px; text-align: center; font-size: 11.5px; line-height: 1.7; color: var(--muted); opacity: 0.9; }

.end-card { margin-top: 22px; display: flex; align-items: center; gap: 18px; flex-wrap: wrap; background: linear-gradient(115deg, #fbf4ea 0%, #f4e7d3 100%); border: 1px solid var(--line); border-radius: var(--radius); padding: 22px 26px; }
.end-badge { flex: 0 0 auto; width: 58px; height: 58px; display: grid; place-items: center; border-radius: 18px; background: #fff; border: 1px solid var(--line); color: #b9864a; box-shadow: 0 4px 14px rgba(160,120,70,0.12); }
.end-badge svg { width: 34px; height: 34px; }
.end-copy { flex: 1 1 320px; }
.end-copy h3 { margin: 5px 0 6px; font-size: 19px; font-weight: 600; color: var(--ink); }
.end-copy p { margin: 0; font-size: 13px; color: var(--muted); }
.end-card .eyebrow { font-family: var(--serif); font-size: 11px; letter-spacing: 0.14em; color: #b9864a; text-transform: uppercase; }
.end-card .btn-gold { flex: 0 0 auto; }
.btn-gold { background: #c9975a; color: #fff; border-color: #c9975a; }
.btn-gold:hover { filter: brightness(1.08); }

@media (max-width: 820px) {
  .hero-inner { flex-direction: column; align-items: flex-start; padding: 36px 22px; }
  .hero-art { display: none; }
  .spotlight { grid-template-columns: 1fr; }
  .spotlight-cover { min-height: 160px; }
  .creator-grid { grid-template-columns: 1fr; }
}
</style>
