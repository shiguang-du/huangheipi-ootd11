<template>
  <div class="creators-page">
    <!-- 英雄区 -->
    <header class="hero">
      <div class="hero-inner">
        <div class="hero-copy">
          <span class="hero-kicker">INSPIRATION · BILIBILI</span>
          <h1>B 站灵感清单</h1>
          <p>会挑颜色、懂真实身材、选得平价——这几位 UP 主和我们做推荐的标准一样。想看「穿在身上到底是什么样」，去他们主页找答案。</p>
          <div class="hero-stats">
            <div class="stat"><strong>6</strong><span>位精选 UP 主</span></div>
            <div class="stat"><strong>4</strong><span>类内容方向</span></div>
            <div class="stat"><strong>100<span class="pct">%</span></strong><span>真实上身分享</span></div>
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <span class="q q1">“</span>
          <span class="q q2">”</span>
          <div class="hero-badge">真实<br />上身</div>
        </div>
      </div>
    </header>

    <div class="container">
      <!-- 使用说明 -->
      <div class="howto">
        <span class="howto-tag">HOW TO USE</span>
        <p><strong>本站</strong>把颜色、预算和适合理由讲清楚；<strong>他们</strong>把「穿上身到底怎么样」拍给你看。两边对照，踩雷概率小很多。</p>
      </div>

      <!-- 筛选 -->
      <div class="filter-row">
        <div class="tabs">
          <button v-for="f in filters" :key="f" class="tab" :class="{ active: activeFilter === f }" @click="activeFilter = f">{{ f }}</button>
        </div>
        <span class="filter-count">{{ filtered.length }} 位博主</span>
      </div>

      <!-- 博主卡片 -->
      <div class="creator-grid">
        <article v-for="(c, i) in filtered" :key="c.name" class="creator-card">
          <div class="cover" :style="{ background: c.cover }">
            <span class="cover-index">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="cover-word">{{ c.word }}</span>
            <span class="cover-deco"></span>
          </div>
          <div class="card-main">
            <div class="creator-top">
              <div class="avatar" :style="{ background: c.tone }">{{ c.mark }}</div>
              <div class="creator-id">
                <h3>{{ c.name }}</h3>
                <div class="creator-tags">
                  <span v-for="t in c.tags" :key="t" class="chip">{{ t }}</span>
                </div>
              </div>
            </div>

            <p class="creator-reason">{{ c.reason }}</p>

            <div class="creator-highlight">
              <span class="eyebrow">先看这几期</span>
              <p>{{ c.highlight }}</p>
            </div>

            <a class="btn btn-primary creator-link" :href="c.url" target="_blank" rel="noopener noreferrer">
              去 B 站看 TA <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>

      <!-- 说明 -->
      <div class="card note-card">
        <strong>说明：</strong>以上博主来自公开资料整理，账号状态和视频以 B 站实际页面为准；「去 B 站看 TA」会打开 B 站站内搜索结果，方便你确认是不是本人主页。穿搭和试色效果因人而异，建议先小范围试用。
      </div>

      <!-- 行动区 -->
      <div class="end-card">
        <div class="end-copy">
          <span class="eyebrow">NEXT STEP</span>
          <h3>看完灵感，回来配一套自己的</h3>
          <p>把学到的颜色思路用到自由搭配里，预算和黄黑皮友好度会自动帮你算。</p>
        </div>
        <RouterLink class="btn btn-gold" to="/mix">去自由搭配 <span aria-hidden="true">→</span></RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const search = (keyword) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(keyword)}`

const creators = [
  {
    name: 'Gooddnesss',
    mark: 'G',
    tone: '#4b3b2f',
    tags: ['穿搭', '黑黄皮男生', '170cm', '平价质感'],
    categories: ['穿搭', '平价好物'],
    cover: 'linear-gradient(135deg,#7d5c3f,#b9905f)',
    word: '配色',
    reason: '从 170cm 黑黄皮男生的视角讲配色，把「黑白灰能不能穿、彩色怎么挑」拆得很明白，选品也控制在学生党能接受的价位。',
    highlight: '《原来170黑黄皮才是穿搭圣体！》《119元加绒卫衣｜黑黄皮秋冬穿搭指南》',
    url: search('Gooddnesss')
  },
  {
    name: '甜辣酱Sweetchili',
    mark: '甜',
    tone: '#8d5a4a',
    tags: ['穿搭', '微胖梨形', '黑黄皮', '显瘦思路'],
    categories: ['穿搭'],
    cover: 'linear-gradient(135deg,#9c5b52,#d08e79)',
    word: '显瘦',
    reason: '主打微胖梨形和黑黄皮的真实试穿，不靠修图制造焦虑，重点讲「为什么这件显瘦」，很适合身材普通的同学参考。',
    highlight: '《微胖申请入夏！5件梨形显瘦上衣！》《马面裙+吊带=通勤王炸？》',
    url: search('甜辣酱Sweetchili')
  },
  {
    name: '啊哈哈哈哈哈黑猫警长',
    mark: '喵',
    tone: '#6f4b6a',
    tags: ['美妆', '黄黑皮试色', '平价好物'],
    categories: ['美妆', '平价好物'],
    cover: 'linear-gradient(135deg,#6e4268,#a8709a)',
    word: '试色',
    reason: '黄黑皮唇釉试色做得早也做得细，低饱和色系、叠涂法的参考价值很高；说话风趣，试色不端着。',
    highlight: '黄黑皮唇釉试色系列、三合一叠涂法、平价卸妆与防晒分享',
    url: search('啊哈哈哈哈哈黑猫警长')
  },
  {
    name: '妧雪呀',
    mark: '妧',
    tone: '#5f6f5a',
    tags: ['穿搭', '学生党', '一衣多穿', '平价'],
    categories: ['穿搭', '平价好物'],
    cover: 'linear-gradient(135deg,#5c7054,#93a879)',
    word: '一衣多穿',
    reason: '四季平价日常穿搭，尤其擅长一衣多穿和显高显瘦，面向学生和刚工作的年轻人，预算参考性很强。',
    highlight: '夏季连衣裙合集、黄色系与绿色系连衣裙分享',
    url: search('妧雪呀')
  },
  {
    name: '吕政懋MaoMao',
    mark: 'M',
    tone: '#3f5566',
    tags: ['穿搭', '基础款', '长裤选购', '平价'],
    categories: ['穿搭', '平价好物'],
    cover: 'linear-gradient(135deg,#3d5666,#6d8a9a)',
    word: '基础款',
    reason: '挖平价基础款很有一套，优衣库系列和「不挑人长裤」这类选题对预算有限、又想穿得干净的人特别实用。',
    highlight: '《99元最强长袖｜优衣库U新品》《平价神裤｜12条不挑人长裤分享》',
    url: search('吕政懋MaoMao')
  },
  {
    name: '鱼九九',
    mark: '九',
    tone: '#a97f45',
    tags: ['穿搭', '平价百搭', '单品分享'],
    categories: ['穿搭', '平价好物'],
    cover: 'linear-gradient(135deg,#a3762f,#d6ae62)',
    word: '平价百搭',
    reason: '把「平价又百搭」这件事做成了系列，上衣裤子、厚外套都是按件拆解，适合照着清单补齐基础衣橱。',
    highlight: '《12款平价又百搭的上衣裤子大分享》《13款平价厚外套分享》',
    url: 'https://space.bilibili.com/13390535/'
  }
]

const filters = ['全部', '穿搭', '美妆', '平价好物']
const activeFilter = ref('全部')
const filtered = computed(() => activeFilter.value === '全部'
  ? creators
  : creators.filter((c) => c.categories.includes(activeFilter.value)))
</script>

<style scoped>
.creators-page { padding-bottom: 48px; }

/* 英雄区 */
.hero { background: var(--ink); color: var(--paper); overflow: hidden; }
.hero-inner { max-width: 1120px; margin: 0 auto; padding: 46px 32px 40px; display: flex; align-items: center; justify-content: space-between; gap: 40px; }
.hero-copy { max-width: 660px; }
.hero-kicker { font-family: var(--serif); font-size: 12px; letter-spacing: 0.24em; color: var(--gold); }
.hero h1 { margin: 12px 0 14px; font-family: var(--serif); font-size: clamp(38px, 5vw, 58px); font-weight: 500; letter-spacing: 0.01em; line-height: 1.1; }
.hero p { margin: 0; font-size: 15px; line-height: 1.85; color: var(--paper-2, #ded4c4); max-width: 600px; }
.hero-stats { display: flex; gap: 34px; margin-top: 30px; }
.stat { display: flex; flex-direction: column; gap: 2px; }
.stat strong { font-family: var(--serif); font-size: 30px; font-weight: 500; color: var(--paper); line-height: 1; }
.stat .pct { font-size: 16px; }
.stat span { font-size: 12px; color: #b8ab99; letter-spacing: 0.04em; }
.hero-art { position: relative; width: 220px; height: 180px; flex: none; }
.q { position: absolute; font-family: var(--serif); font-size: 150px; line-height: 1; color: rgba(169, 127, 69, 0.3); }
.q1 { top: -30px; left: 0; }
.q2 { bottom: -60px; right: 0; }
.hero-badge { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-8deg); width: 96px; height: 96px; border-radius: 50%; background: var(--accent); color: #fff; display: grid; place-items: center; text-align: center; font-family: var(--serif); font-size: 19px; line-height: 1.25; box-shadow: 0 10px 30px rgba(0,0,0,0.3); }

/* 使用说明 */
.howto { margin: 26px 0 24px; display: flex; align-items: center; gap: 16px; background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 16px 20px; box-shadow: var(--shadow); }
.howto-tag { flex: none; font-family: var(--serif); font-size: 11px; letter-spacing: 0.14em; color: var(--accent); border: 1px solid var(--accent-soft); background: var(--accent-soft); padding: 5px 10px; border-radius: 999px; }
.howto p { margin: 0; font-size: 13.5px; line-height: 1.7; color: var(--ink-soft); }
.howto strong { color: var(--ink); }

/* 筛选 */
.filter-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 18px; }
.tabs { display: flex; gap: 8px; flex-wrap: wrap; }
.tab { border: 1px solid var(--line-strong); background: transparent; color: var(--ink-soft); padding: 8px 18px; border-radius: 999px; font-size: 13px; cursor: pointer; transition: all 0.18s ease; }
.tab:hover { border-color: var(--ink); }
.tab.active { background: var(--ink); border-color: var(--ink); color: var(--paper); }
.filter-count { font-size: 12px; color: var(--muted); white-space: nowrap; }

/* 卡片网格 */
.creator-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.creator-card { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow); transition: transform 0.2s ease, box-shadow 0.2s ease; display: flex; flex-direction: column; }
.creator-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lift); }

/* 封面 */
.cover { position: relative; height: 90px; overflow: hidden; }
.cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.12) 100%); }
.cover-index { position: absolute; top: 12px; left: 16px; font-family: var(--serif); font-size: 13px; letter-spacing: 0.12em; color: rgba(255,255,255,0.85); }
.cover-word { position: absolute; bottom: 8px; right: 16px; font-family: var(--serif); font-size: 40px; font-weight: 500; color: rgba(255,255,255,0.28); letter-spacing: 0.06em; }
.cover-deco { position: absolute; top: -40px; right: 60px; width: 150px; height: 150px; border: 1.5px solid rgba(255,255,255,0.25); border-radius: 50%; }

.card-main { padding: 0 20px 20px; display: flex; flex-direction: column; flex: 1; }
.creator-top { display: flex; align-items: flex-start; gap: 12px; margin-top: -22px; position: relative; z-index: 1; }
.avatar { width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; color: #fffdf9; font-family: var(--serif); font-size: 20px; flex: none; border: 3px solid var(--card); box-shadow: 0 4px 12px rgba(0,0,0,0.12); }
.creator-id { padding-top: 24px; min-width: 0; }
.creator-top h3 { margin: 0 0 8px; font-size: 16px; font-weight: 600; line-height: 1.3; }
.creator-tags { display: flex; flex-wrap: wrap; gap: 5px; }

.creator-reason { font-size: 13px; line-height: 1.8; color: var(--ink-soft); margin: 16px 0; }

.creator-highlight { position: relative; background: var(--paper); border-left: 3px solid var(--accent); border-radius: 0 10px 10px 0; padding: 12px 14px; margin-bottom: 16px; }
.eyebrow { font-family: var(--serif); font-size: 11px; letter-spacing: 0.14em; color: var(--accent); text-transform: uppercase; }
.creator-highlight p { margin: 6px 0 0; font-size: 12.5px; color: var(--ink-soft); line-height: 1.7; word-break: break-word; }

.creator-link { margin-top: auto; text-align: center; }

/* 说明与行动区 */
.note-card { margin-top: 20px; font-size: 12px; color: var(--muted); line-height: 1.7; }
.note-card strong { color: var(--ink); }

.end-card { margin-top: 20px; display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; background: var(--ink); color: var(--paper); border-radius: var(--radius); padding: 26px 28px; }
.end-copy h3 { margin: 6px 0; font-size: 20px; font-weight: 500; }
.end-copy p { margin: 0; font-size: 13px; color: var(--paper-2, #ded4c4); }
.end-card .eyebrow { color: var(--gold); }
.btn-gold { background: var(--gold); color: #fff; border-color: var(--gold); }
.btn-gold:hover { filter: brightness(1.08); }

@media (max-width: 820px) {
  .hero-inner { flex-direction: column; align-items: flex-start; padding: 36px 22px; }
  .hero-art { display: none; }
  .creator-grid { grid-template-columns: 1fr; }
}
</style>
