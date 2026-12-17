<template>
  <div class="container">
    <div class="page-head">
      <h1>B 站灵感清单</h1>
      <p>这几位 UP 主的内容和我们做推荐的标准很像：真实肤色、真实身材、平价可买。想看上身效果或试色时，去他们的主页找灵感。</p>
    </div>

    <div class="card intro-card">
      <span class="eyebrow">HOW TO USE</span>
      <p>本站负责把颜色、预算和适合理由讲清楚；他们负责把「穿在身上到底是什么样」拍给你看。两边对照着看，踩雷概率会小很多。</p>
    </div>

    <div class="tabs">
      <button v-for="f in filters" :key="f" class="tab" :class="{ active: activeFilter === f }" @click="activeFilter = f">{{ f }}</button>
    </div>

    <div class="creator-grid">
      <article v-for="c in filtered" :key="c.name" class="card creator-card">
        <div class="creator-top">
          <div class="avatar" :style="{ background: c.tone }">{{ c.mark }}</div>
          <div>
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
      </article>
    </div>

    <div class="card note-card">
      <strong>说明：</strong>以上博主来自公开资料整理，账号状态和视频以 B 站实际页面为准；「去 B 站看 TA」会打开 B 站站内搜索结果，方便你确认是不是本人主页。穿搭和试色效果因人而异，建议先小范围试用。
    </div>

    <div class="card end-card">
      <div>
        <span class="eyebrow">NEXT STEP</span>
        <h3>看完灵感，回来配一套自己的</h3>
        <p>把学到的颜色思路用到自由搭配里，预算和黄黑皮友好度会自动帮你算。</p>
      </div>
      <RouterLink class="btn btn-primary" to="/mix">去自由搭配</RouterLink>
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
.intro-card { margin-bottom: 18px; }
.intro-card p { margin: 6px 0 0; font-size: 14px; color: var(--ink-soft); }
.eyebrow { font-family: var(--serif); font-size: 12px; letter-spacing: 0.14em; color: var(--accent); text-transform: uppercase; }
.creator-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 18px; }
.creator-card { display: flex; flex-direction: column; padding: 22px; }
.creator-top { display: flex; align-items: flex-start; gap: 12px; }
.avatar { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; color: #fffdf9; font-family: var(--serif); font-size: 18px; flex: none; }
.creator-top h3 { margin: 2px 0 8px; font-size: 16px; font-weight: 500; line-height: 1.3; }
.creator-tags { display: flex; flex-wrap: wrap; gap: 5px; }
.creator-reason { font-size: 13px; line-height: 1.75; color: var(--ink-soft); margin: 16px 0; }
.creator-highlight { background: var(--paper); border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; margin-bottom: 16px; }
.creator-highlight p { margin: 6px 0 0; font-size: 12.5px; color: var(--ink-soft); line-height: 1.7; word-break: break-word; }
.creator-link { margin-top: auto; text-align: center; }
.note-card { margin-top: 18px; font-size: 12px; color: var(--muted); line-height: 1.7; }
.note-card strong { color: var(--ink); }
.end-card { margin-top: 18px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; background: var(--ink); color: var(--paper); }
.end-card h3 { margin: 4px 0; font-size: 18px; font-weight: 500; color: var(--paper); }
.end-card p { margin: 0; font-size: 13px; color: var(--paper-2); }
.end-card .eyebrow { color: var(--gold); }
@media (max-width: 780px) { .creator-grid { grid-template-columns: 1fr; } }
</style>
