<template>
  <div class="container">
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow"><span class="rule"></span>PLAN 01 · 小预算变美计划</p>
        <h1>预算有限，<br /><em>也能穿得漂亮</em></h1>
        <p class="lead">
          不追高价、不制造焦虑。上课、日常、出游、约会，按场景就能找到照着穿的方案；
          衣服、底妆、口红、配饰和耳机都替你配齐，把每一分钱都花在刀刃上。
        </p>
        <div class="hero-actions">
          <RouterLink class="btn btn-primary" to="/mix">开始今日搭配</RouterLink>
          <RouterLink class="btn btn-ghost" to="/looks">看现成方案</RouterLink>
          <RouterLink class="btn btn-ghost" to="/items">逛平价好物</RouterLink>
        </div>
        <div class="hero-meta">
          <span><strong>{{ stats.looks || '—' }}</strong> 套公开搭配</span>
          <span><strong>{{ stats.items || '—' }}</strong> 件平价好物</span>
          <span><strong>4</strong> 个生活场景</span>
        </div>
      </div>

      <div class="hero-collage" aria-hidden="true">
        <figure class="shot shot-main">
          <img :src="asset('images/wardrobe/16.jpg')" alt="驼色呢子大衣" />
        </figure>
        <figure class="shot shot-a">
          <img :src="asset('images/wardrobe/1.jpg')" alt="燕麦色圆领针织衫" />
        </figure>
        <figure class="shot shot-b">
          <img :src="asset('images/wardrobe/8.jpg')" alt="砖红宽松衬衫" />
        </figure>
        <div class="swatch-card">
          <span class="swatch-label">今日配色 · LOOK</span>
          <div class="swatch-dots">
            <i style="background: #a9bd8f"></i>
            <i style="background: #6f8a5e"></i>
            <i style="background: #c99a70"></i>
            <i style="background: #4f6843"></i>
          </div>
        </div>
      </div>
    </section>

    <div class="section-title">
      <h2>今天是什么场景？</h2>
      <span>点一下直接筛选</span>
    </div>
    <div class="scene-grid">
      <RouterLink v-for="scene in scenes" :key="scene.key" class="card scene-tile" :to="`/looks?scene=${scene.key}`">
        <div class="scene-top">
          <span class="scene-no">{{ scene.no }}</span>
          <span class="scene-en">{{ scene.en }}</span>
        </div>
        <strong>{{ scene.key }}</strong>
        <small>{{ scene.desc }}</small>
        <span class="scene-arrow">→</span>
      </RouterLink>
    </div>

    <RouterLink to="/mix" class="mix-banner">
      <div class="mix-copy">
        <span class="mix-kicker">MIX &amp; MATCH</span>
        <h2>想自己动手配一套？</h2>
        <p>
          打开「自由搭配」，从 30+ 件单品里挑上衣、下装、外套、鞋、配饰、包和耳机，
          实时看预算、配色友好度和避雷提醒，还能存进搭配广场。
        </p>
      </div>
      <span class="mix-go">开始搭配 <i>→</i></span>
    </RouterLink>

    <div class="section-title">
      <h2>最近更新</h2>
      <RouterLink to="/looks">看全部 →</RouterLink>
    </div>
    <div v-if="loading" class="loading">正在准备搭配…</div>
    <div v-else class="grid">
      <LookCard v-for="look in looks" :key="look.id" :look="look" />
    </div>

    <div class="section-title">
      <h2>选色小抄</h2>
      <span>简单好记</span>
    </div>
    <div class="notes-grid">
      <div class="card panel note-card">
        <span class="note-kicker" style="--dot: var(--sage)">01 · 优先选</span>
        <p>燕麦、焦糖、墨绿、酒红、深蓝、驼色这类低饱和暖色，和黄黑皮的底色更合拍，显干净也显气色。</p>
      </div>
      <div class="card panel note-card">
        <span class="note-kicker" style="--dot: var(--accent)">02 · 谨慎选</span>
        <p>荧光绿、柠檬黄、冷灰蓝、灰粉色容易和黄调打架。不是不能穿，是更挑版型和妆容，学生党可以先绕开。</p>
      </div>
      <div class="card panel note-card">
        <span class="note-kicker" style="--dot: var(--gold)">03 · 小技巧</span>
        <p>用耳钉、项链、包这些小物调整整身重心。预算有限时，先把基础款版型选对，比堆数量更划算。</p>
      </div>
    </div>

    <p class="note" style="margin-top: 26px;">
      温柔提醒：这里不承诺“变白”，也不推刺激性功效产品。底妆和口红每个人肤质不同，上妆效果存在差异，建议先试小样、做局部测试。
    </p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import LookCard from '../components/LookCard.vue'
import { asset } from '../utils'

const scenes = [
  { key: '上课', en: 'CLASS', no: '01', desc: '早八也能精神' },
  { key: '日常', en: 'DAILY', no: '02', desc: '舒服又耐看' },
  { key: '出游', en: 'OUTING', no: '03', desc: '拍照干净上镜' },
  { key: '约会', en: 'DATE', no: '04', desc: '低调有重点' }
]

const stats = ref({})
const looks = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const [statData, lookData] = await Promise.all([
      api.get('/stats'),
      api.get('/looks', { params: { pageSize: 6 } })
    ])
    stats.value = statData
    looks.value = lookData.list
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.04fr 0.96fr;
  align-items: center;
  gap: 44px;
  padding: 18px 0 46px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 2px;
  padding: 5px 14px 5px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--accent-dark);
  background: var(--accent-soft);
  border-radius: 999px;
}

.eyebrow .rule {
  width: 18px;
  height: 2px;
  background: var(--accent);
  border-radius: 2px;
}

.hero h1 {
  margin: 24px 0 18px;
  font-size: clamp(36px, 5vw, 58px);
  font-weight: 800;
  line-height: 1.14;
  letter-spacing: -0.03em;
}

.hero h1 em {
  font-style: normal;
  color: var(--accent);
  white-space: nowrap;
  background: linear-gradient(180deg, transparent 62%, rgba(111, 138, 94, 0.24) 62%);
  padding: 0 4px;
}

.lead {
  margin: 0 0 28px;
  max-width: 470px;
  font-size: 15px;
  line-height: 1.9;
  color: var(--ink-soft);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hero-actions .btn { padding: 11px 20px; }

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 26px;
  margin-top: 30px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 12.5px;
  letter-spacing: 0.03em;
}

.hero-meta strong {
  font-family: var(--serif);
  font-weight: 400;
  font-size: 22px;
  color: var(--ink);
  margin-right: 4px;
  vertical-align: -1px;
}

/* ---------- 右侧单品拼贴 ---------- */
.hero-collage {
  position: relative;
  height: 432px;
}

.shot {
  position: absolute;
  margin: 0;
  overflow: hidden;
  border-radius: 14px;
  background: var(--paper-2);
  border: 6px solid #fdfef9;
  box-shadow: 0 22px 44px -22px rgba(42, 51, 40, 0.55);
}

.shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.shot-main { width: 62%; height: 74%; right: 2%; top: 3%; transform: rotate(1.5deg); }
.shot-a { width: 39%; height: 42%; left: 0; top: 13%; transform: rotate(-3deg); }
.shot-b { width: 41%; height: 39%; left: 11%; bottom: 1%; transform: rotate(2deg); }

.swatch-card {
  position: absolute;
  right: 0;
  bottom: 3%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px 14px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 11px;
  box-shadow: 0 16px 32px -18px rgba(36, 28, 22, 0.5);
}

.swatch-label {
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--muted);
}

.swatch-dots { display: flex; gap: 6px; }

.swatch-dots i {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid #fff;
  box-shadow: 0 0 0 1px rgba(36, 28, 22, 0.1);
}

/* ---------- 自由搭配横幅 ---------- */
.mix-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  margin-top: 22px;
  padding: 30px 34px;
  border-radius: 16px;
  background:
    radial-gradient(420px 200px at 92% 0%, rgba(125, 154, 106, 0.42), transparent 70%),
    var(--ink);
  color: #f6f9ee;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.mix-banner:hover {
  transform: translateY(-2px);
  box-shadow: 0 24px 44px -26px rgba(42, 51, 40, 0.7);
}

.mix-kicker {
  font-size: 10.5px;
  letter-spacing: 0.24em;
  color: #c2d1b2;
}

.mix-copy h2 {
  margin: 8px 0 8px;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.mix-copy p {
  margin: 0;
  max-width: 620px;
  font-size: 13.5px;
  line-height: 1.8;
  color: #c8d4bc;
}

.mix-go {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  padding: 11px 20px;
  border: 1px solid rgba(246, 249, 238, 0.34);
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  transition: background 0.2s, color 0.2s;
}

.mix-go i { font-style: normal; transition: transform 0.2s; }
.mix-banner:hover .mix-go { background: #f6f9ee; color: var(--ink); }
.mix-banner:hover .mix-go i { transform: translateX(3px); }

/* ---------- 选色小抄 ---------- */
.notes-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.note-card { margin-bottom: 0; padding: 20px; }

.note-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--muted);
}

.note-kicker::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dot);
}

.note-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--ink-soft);
}

@media (max-width: 980px) {
  .hero { grid-template-columns: 1fr; gap: 34px; padding-bottom: 36px; }
  .hero-collage { height: 360px; max-width: 520px; }
  .notes-grid { grid-template-columns: 1fr; }
}

@media (max-width: 720px) {
  .hero-collage { height: 300px; }
  .mix-banner { flex-direction: column; align-items: flex-start; padding: 24px 22px; gap: 18px; }
  .hero-actions .btn { flex: 1 1 auto; }
}
</style>
