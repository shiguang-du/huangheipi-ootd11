<template>
  <div class="container">
    <div class="page-head">
      <h1>自由搭配一日穿搭</h1>
      <p>从衣橱里挑上衣、下装、外套、鞋、配饰、包和耳机，实时看上身效果，自动算预算和黄黑皮友好度。</p>
    </div>

    <div class="card filters" style="justify-content: space-between;">
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <button v-for="s in scenes" :key="s" class="tab" :class="{ active: scene === s }" @click="scene = s">{{ s }}</button>
      </div>
      <select v-model="season" class="select" style="width: auto; min-width: 110px;">
        <option v-for="s in seasons" :key="s" :value="s">{{ s }}</option>
      </select>
    </div>

    <div class="mix-layout">
      <!-- 左：挑单品 -->
      <section class="card panel">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
          <h2 style="margin: 0;">我的衣橱</h2>
          <select v-model="sceneFilter" class="select" style="width: auto; min-width: 130px;">
            <option value="">全部场景</option>
            <option v-for="s in scenes" :key="s" :value="s">{{ s }}</option>
          </select>
        </div>

        <div class="kind-tabs">
          <button v-for="k in kinds" :key="k.key" class="tab" :class="{ active: activeKind === k.key }" @click="activeKind = k.key">
            {{ k.label }}<span v-if="selected[k.key]" class="dot"></span>
          </button>
        </div>

        <div v-if="loading" class="loading">正在打开衣橱…</div>
        <div v-else class="wardrobe-grid">
          <button
            v-for="item in filteredWardrobe"
            :key="item.id"
            class="wardrobe-item"
            :class="{ picked: selected[activeKind]?.id === item.id }"
            @click="pick(item)"
          >
            <WardrobeIcon :art="item.art" :color="item.color_hex" :size="64" :label="item.name" :image-id="item.id" />
            <strong>{{ item.name }}</strong>
            <span class="chip">{{ item.color_name }}</span>
            <span class="price">¥{{ item.price }}</span>
          </button>
        </div>
        <p v-if="!filteredWardrobe.length" class="empty" style="padding: 20px;">这个条件下暂时没有单品，换个场景看看。</p>
      </section>

      <!-- 右：预览 -->
      <section class="card panel">
          <h2>今日搭配预览</h2>
          <div class="tryon-row">
            <OutfitFigure :selected="selected" />
            <div class="preview-board">
              <div v-for="k in kinds" :key="k.key" class="preview-slot" :class="'slot-' + k.key">
                <template v-if="selected[k.key]">
                  <WardrobeIcon :art="selected[k.key].art" :color="selected[k.key].color_hex" :size="76" :label="selected[k.key].name" :image-id="selected[k.key].id" />
                  <span class="slot-label">{{ selected[k.key].name }}</span>
                </template>
                <template v-else>
                  <div class="slot-empty">{{ k.label }}待选</div>
                </template>
              </div>
            </div>
          </div>

          <div class="analysis">
            <div class="analysis-row">
              <span>整套预算</span>
              <strong>¥{{ totalPrice }}</strong>
            </div>
            <div class="analysis-row">
              <span>黄黑皮友好度</span>
              <strong :class="friendly >= 4 ? 'good' : 'warn'">{{ friendly }} / 5</strong>
            </div>
            <div class="friendly-bar"><span :style="{ width: (friendly / 5 * 100) + '%' }"></span></div>
          </div>
      </section>
    </div>

    <div class="mix-bottom">
        <div class="card panel">
          <h2>这套为什么合适</h2>
          <ul class="reason-list">
            <li v-for="(text, index) in reasons" :key="index">{{ text }}</li>
          </ul>
          <p v-if="!reasons.length" class="empty" style="padding: 12px;">先挑几件单品，理由会自动出现在这里。</p>
          <div v-if="avoids.length" class="note" style="margin-top: 12px;">
            <strong>避雷提醒：</strong>
            <span v-for="(text, index) in avoids" :key="index">{{ text }} </span>
          </div>
        </div>

        <div class="card panel">
          <h2>保存这套搭配</h2>
          <div class="field"><label>搭配名字</label><input v-model="form.title" class="input" placeholder="例如：周一早八干净通勤" /></div>
          <div class="field"><label>备注（可选）</label><textarea v-model="form.note" class="textarea" placeholder="记下今天的心情或场合～"></textarea></div>
          <label class="checkline"><input v-model="form.is_public" type="checkbox" /> 同步到搭配广场（需管理员审核通过后公开）</label>
          <button class="btn btn-primary" style="width: 100%; margin-top: 12px;" :disabled="saving" @click="saveOutfit">
            {{ saving ? '保存中…' : '保存到我的搭配' }}
          </button>
          <p v-if="!userStore.isLogin" class="hint">未登录也能随便试穿；登录后可保存和分享。</p>
        </div>
    </div>

    <div class="section-title">
      <h2>搭配广场</h2>
      <span>已通过审核的公开搭配</span>
    </div>
    <div class="tabs">
      <button class="tab" :class="{ active: feedTab === 'public' }" @click="feedTab = 'public'; loadFeed()">大家搭配</button>
      <button class="tab" :class="{ active: feedTab === 'mine' }" @click="feedTab = 'mine'; loadFeed()">我的搭配</button>
    </div>

    <div v-if="feedLoading" class="loading">加载中…</div>
    <div v-else-if="feed.length" class="feed-grid">
      <article v-for="outfit in feed" :key="outfit.id" class="post-card">
        <!-- 帖子头：作者头像 + 昵称 + 时间，右侧整套预算 -->
        <header class="post-head">
          <Avatar :user="{ username: outfit.author_name, avatar: outfit.author_avatar, role: outfit.author_role }" :size="38" />
          <div class="post-author">
            <strong>{{ outfit.author_name }}</strong>
            <small>{{ outfit.created_at }}</small>
          </div>
          <span class="post-price">¥{{ outfitTotal(outfit) }}</span>
        </header>

        <!-- 搭配主体 -->
        <div class="post-main">
          <div class="post-title-row">
            <h3 class="post-title">{{ outfit.title }}</h3>
            <span class="chip accent">{{ outfit.scene }}</span>
            <span class="chip">{{ outfit.season }}</span>
          </div>
          <div class="feed-icons">
            <template v-for="k in kinds" :key="k.key">
              <WardrobeIcon
                v-if="outfit[k.field]"
                :art="outfit[k.artField]"
                :color="outfit[k.colorField]"
                :size="50"
                :label="outfit[k.nameField]"
                :image-id="outfit[k.field]"
              />
            </template>
          </div>
          <p v-if="outfit.note" class="feed-note">{{ outfit.note }}</p>
          <div v-if="feedTab === 'mine'" class="feed-status">
            <span class="chip" :class="statusChipClass(outfit.status)">{{ statusChipText(outfit.status) }}</span>
            <span v-if="outfit.status === 'rejected'" class="feed-status-tip">未通过审核，仅自己可见</span>
            <span v-else-if="outfit.status === 'pending'" class="feed-status-tip">管理员审核中，暂未公开</span>
          </div>
        </div>

        <!-- 互动栏 -->
        <div class="post-bar">
          <button
            class="post-bar-btn like-btn"
            :class="{ liked: outfit.liked_by_me }"
            :disabled="!!liking[outfit.id]"
            @click="likeOutfit(outfit)"
          >{{ outfit.liked_by_me ? '♥ 已赞' : '♡ 点赞' }} {{ outfit.likes }}</button>
          <button class="post-bar-btn" @click="applyOutfit(outfit)">套用这套</button>
          <button v-if="feedTab === 'mine' && outfit.status !== 'approved'" class="post-bar-btn" @click="resubmitOutfit(outfit.id)">重新提交</button>
          <button v-if="feedTab === 'mine'" class="post-bar-btn danger" @click="removeOutfit(outfit.id)">删除</button>
          <span class="post-bar-count">💬 {{ commentsMap[outfit.id]?.length || 0 }}</span>
        </div>

        <!-- 评论区：浅底独立区块，头像 + 昵称 + 内容 + 时间，免审核直接可见 -->
        <div class="comments">
          <div v-if="commentLoading[outfit.id]" class="comments-loading">加载中…</div>
          <template v-else>
            <div v-if="commentsMap[outfit.id]?.length" class="comments-list">
              <div v-for="c in commentsMap[outfit.id]" :key="c.id" class="comment-row">
                <Avatar :user="{ username: c.username, avatar: c.avatar, role: c.role }" :size="32" />
                <div class="comment-main">
                  <div class="comment-meta">
                    <span class="comment-name">{{ c.username }}</span>
                    <span class="comment-time">{{ c.created_at }}</span>
                    <button v-if="canDeleteComment(c)" class="comment-act" type="button" @click="deleteComment(outfit, c)">删除</button>
                    <button v-if="userStore.isAdmin && c.user_id" class="comment-act ban" type="button" @click="banCommenter(c)">封禁TA</button>
                  </div>
                  <p class="comment-body">{{ c.content }}</p>
                </div>
              </div>
            </div>
            <p v-else class="comments-empty">还没有评论，来说第一句～</p>
          </template>

          <!-- 底部评论输入条：当前用户头像 + 输入框 + 发送 -->
          <div v-if="userStore.isLogin" class="comment-compose">
            <Avatar :user="userStore.user" :size="28" />
            <input
              v-model="drafts[outfit.id]"
              class="comment-input"
              type="text"
              placeholder="说点什么～"
              @keyup.enter="postOutfitComment(outfit)"
            />
            <button class="comment-send" type="button" :disabled="!(drafts[outfit.id] || '').trim()" @click="postOutfitComment(outfit)">发送</button>
          </div>
          <RouterLink v-else class="comment-login" to="/login">登录后发表评论</RouterLink>
        </div>
      </article>
    </div>
    <div v-else class="card empty">还没有搭配，来当第一个吧。</div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import WardrobeIcon from '../components/WardrobeIcon.vue'
import OutfitFigure from '../components/OutfitFigure.vue'
import Avatar from '../components/Avatar.vue'
import { useUserStore } from '../stores/user'
import { showToast, errMessage, scenes, seasons } from '../utils'

const userStore = useUserStore()
const route = useRoute()
const router = useRouter()
const wardrobe = ref([])
const loading = ref(true)
const saving = ref(false)
const activeKind = ref('top')
const scene = ref('日常')
const season = ref('四季')
const sceneFilter = ref('')
const feedTab = ref('public')
const feed = ref([])
const feedLoading = ref(true)

const kinds = [
  { key: 'top', label: '上衣', field: 'top_id', artField: 'top_art', colorField: 'top_color', nameField: 'top_name' },
  { key: 'bottom', label: '下装', field: 'bottom_id', artField: 'bottom_art', colorField: 'bottom_color', nameField: 'bottom_name' },
  { key: 'outer', label: '外套', field: 'outer_id', artField: 'outer_art', colorField: 'outer_color', nameField: 'outer_name' },
  { key: 'shoes', label: '鞋履', field: 'shoes_id', artField: 'shoes_art', colorField: 'shoes_color', nameField: 'shoes_name' },
  { key: 'accessory', label: '配饰', field: 'accessory_id', artField: 'accessory_art', colorField: 'accessory_color', nameField: 'accessory_name' },
  { key: 'bag', label: '包袋', field: 'bag_id', artField: 'bag_art', colorField: 'bag_color', nameField: 'bag_name' },
  { key: 'audio', label: '耳机', field: 'audio_id', artField: 'audio_art', colorField: 'audio_color', nameField: 'audio_name' }
]

const selected = reactive(Object.fromEntries(kinds.map((k) => [k.key, null])))
const form = reactive({ title: '', note: '', is_public: true })

const filteredWardrobe = computed(() => wardrobe.value.filter((item) => {
  if (item.kind !== activeKind.value) return false
  if (sceneFilter.value && item.scene !== sceneFilter.value && item.scene !== '通用') return false
  return true
}))

const chosenItems = computed(() => kinds.map((k) => selected[k.key]).filter(Boolean))

const totalPrice = computed(() => chosenItems.value.reduce((sum, item) => sum + item.price, 0))

const goodWords = ['燕麦', '焦糖', '宝蓝', '深蓝', '浅蓝', '驼', '棕', '酒红', '米白', '姜黄', '卡其', '薄荷', '深绿', '银', '金', '黑', '灰']
const badWords = ['荧光', '灰粉', '冷紫', '柠檬', '浅灰蓝']

function colorScore(name) {
  if (badWords.some((word) => name.includes(word))) return 1
  if (goodWords.some((word) => name.includes(word))) return 5
  return 3
}

const friendly = computed(() => {
  if (!chosenItems.value.length) return 0
  const sum = chosenItems.value.reduce((acc, item) => acc + colorScore(item.color_name), 0)
  return Math.round((sum / chosenItems.value.length) * 10) / 10
})

const reasons = computed(() => chosenItems.value.slice(0, 5).map((item) => `${item.name}：${item.reason}`))
const avoids = computed(() => chosenItems.value.map((item) => item.avoid).filter(Boolean).slice(0, 4))

function pick(item) {
  selected[activeKind.value] = selected[activeKind.value]?.id === item.id ? null : item
}

async function loadWardrobe() {
  try {
    const data = await api.get('/wardrobe')
    wardrobe.value = data.list
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    loading.value = false
  }
}

function outfitTotal(outfit) {
  return kinds.reduce((sum, k) => sum + (outfit[k.field] ? Number(outfit[k.priceField] || 0) : 0), 0)
}

function statusChipText(status) {
  return status === 'approved' ? '已通过' : status === 'pending' ? '审核中' : '未通过'
}
function statusChipClass(status) {
  return status === 'approved' ? 'accent' : status === 'pending' ? 'warn' : 'danger'
}

function enrichOutfit(outfit) {
  return kinds.reduce((acc, k) => {
    const piece = wardrobe.value.find((item) => item.id === outfit[k.field])
    acc[k.artField] = outfit[k.artField] || piece?.art || 'top-tee'
    acc[k.colorField] = outfit[k.colorField] || piece?.color_hex || '#ddd'
    acc[k.nameField] = outfit[k.nameField] || piece?.name || ''
    acc[k.priceField] = piece?.price || 0
    return acc
  }, { ...outfit })
}

async function loadFeed() {
  feedLoading.value = true
  try {
    const path = feedTab.value === 'mine' ? '/me/outfits' : '/outfits'
    const data = await api.get(path, { params: feedTab.value === 'mine' ? undefined : { pageSize: 12 } })
    feed.value = (data.list || []).map(enrichOutfit)
    // 评论区常驻展示，列表加载后即并行拉取每张搭配的评论
    feed.value.forEach((o) => fetchOutfitComments(o))
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    feedLoading.value = false
  }
}

async function saveOutfit() {
  if (!userStore.isLogin) {
    showToast('先登录才能保存搭配哦')
    return
  }
  if (!chosenItems.value.length) return showToast('至少挑一件单品再保存')
  saving.value = true
  try {
    const payload = { title: form.title || `${scene.value} · 我的搭配`, scene: scene.value, season: season.value, note: form.note, is_public: form.is_public }
    for (const k of kinds) payload[k.field] = selected[k.key]?.id || null
    await api.post('/outfits', payload)
    showToast(form.is_public ? '已提交审核，通过后将出现在搭配广场' : '已保存到我的搭配')
    form.title = ''
    form.note = ''
    feedTab.value = 'mine'
    await loadFeed()
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    saving.value = false
  }
}

function applyOutfit(outfit) {
  for (const k of kinds) selected[k.key] = wardrobe.value.find((item) => item.id === outfit[k.field]) || null
  scene.value = outfit.scene
  season.value = outfit.season
  form.title = `${outfit.title} · 我的版本`
  window.scrollTo({ top: 0, behavior: 'smooth' })
  showToast('已套用，可以继续改成你喜欢的')
}

// 点赞去重：后端按 (user_id, target_type, target_id) 保证每人每套最多一赞，
// 再次点击为取消点赞；直接消费后端 { liked, message } 更新本地状态，不整体刷新列表。
const liking = ref({})
async function likeOutfit(outfit) {
  if (!userStore.isLogin) {
    showToast('先登录才能点赞哦')
    return router.push({ name: 'login', query: { redirect: route.fullPath } })
  }
  if (liking.value[outfit.id]) return
  liking.value[outfit.id] = true
  try {
    const res = await api.post(`/outfits/${outfit.id}/like`)
    outfit.liked_by_me = !!res.liked
    outfit.likes = Math.max(0, (Number(outfit.likes) || 0) + (res.liked ? 1 : -1))
    showToast(res.message || (res.liked ? '点赞成功' : '已取消点赞'))
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    liking.value[outfit.id] = false
  }
}

async function resubmitOutfit(id) {
  try {
    await api.put(`/outfits/${id}/resubmit`)
    showToast('已重新提交审核')
    await loadFeed()
  } catch (error) {
    showToast(errMessage(error))
  }
}

async function removeOutfit(id) {
  if (!window.confirm('确定删除这套搭配吗？')) return
  try {
    await api.delete(`/outfits/${id}`)
    showToast('已删除')
    await loadFeed()
  } catch (error) {
    showToast(errMessage(error))
  }
}

// ---------- 自由搭配评论（无需审核；头像+昵称+内容，小红书/抖音式常驻展示） ----------
const commentsMap = ref({})       // outfitId -> 评论数组
const commentLoading = ref({})    // outfitId -> 是否加载中
const drafts = ref({})            // outfitId -> 评论草稿

async function fetchOutfitComments(outfit) {
  const id = outfit.id
  commentLoading.value[id] = true
  try {
    const data = await api.get(`/outfits/${id}/comments`)
    commentsMap.value[id] = data.list || []
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    commentLoading.value[id] = false
  }
}

async function postOutfitComment(outfit) {
  const id = outfit.id
  const text = (drafts.value[id] || '').trim()
  if (text.length < 2) return showToast('至少写 2 个字再发送')
  try {
    await api.post(`/outfits/${id}/comments`, { content: text })
    drafts.value[id] = ''
    showToast('评论成功')
    await fetchOutfitComments(outfit)
  } catch (error) {
    showToast(errMessage(error))
  }
}

// 本人可删自己的评论，管理员可删任意评论
const canDeleteComment = (c) => userStore.isAdmin || (!!c.user_id && c.user_id === userStore.user?.id)

async function deleteComment(outfit, comment) {
  if (!canDeleteComment(comment)) return
  if (!window.confirm('确定删除这条评论吗？删除后不能恢复。')) return
  try {
    await api.delete(`/comments/${comment.id}`)
    showToast('已删除')
    await fetchOutfitComments(outfit)
  } catch (error) {
    showToast(errMessage(error))
  }
}

// 管理员手动封禁评论用户（非系统自动评判；防自封/防封管理员由后端兜底）
async function banCommenter(comment) {
  if (!userStore.isAdmin || !comment.user_id) return
  if (!window.confirm(`确定封禁用户「${comment.username}」吗？封禁后 TA 将无法再使用本站。`)) return
  try {
    await api.patch(`/admin/users/${comment.user_id}/ban`, { banned: true })
    showToast('已封禁该用户')
  } catch (error) {
    showToast(errMessage(error))
  }
}

onMounted(async () => {
  await loadWardrobe()
  await loadFeed()
})
</script>

<style scoped>
.mix-layout { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 18px; align-items: start; }
.mix-bottom { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 18px; align-items: start; margin-bottom: 4px; }
.kind-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0; }
.dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--accent); margin-left: 5px; vertical-align: middle; }
.wardrobe-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.wardrobe-item {
  border: 1px solid var(--line); background: var(--card); border-radius: 11px;
  padding: 10px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px;
  transition: 0.18s; text-align: center;
}
.wardrobe-item:hover { transform: translateY(-2px); border-color: var(--line-strong); box-shadow: var(--shadow); }
.wardrobe-item.picked { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 1px var(--accent); }
.wardrobe-item strong { font-size: 12px; line-height: 1.3; }
.wardrobe-item .chip { font-size: 11px; padding: 1px 7px; }
.wardrobe-item .price { color: var(--accent-dark); font-weight: 800; font-size: 13px; }
.tryon-row { display: grid; grid-template-columns: 210px 1fr; gap: 12px; align-items: stretch; }
.preview-board {
  position: relative; height: 330px; border-radius: 12px; overflow: hidden;
  background: radial-gradient(circle at 50% 30%, #fffdf8, #f1e8da);
  border: 1px dashed var(--line-strong);
}
.preview-slot { position: absolute; display: flex; flex-direction: column; align-items: center; gap: 2px; }
.slot-top { top: 8px; left: 8px; width: 34%; }
.slot-outer { top: 8px; right: 8px; width: 34%; }
.slot-bottom { top: 120px; left: 8px; width: 34%; }
.slot-accessory { top: 120px; right: 8px; width: 32%; }
.slot-shoes { bottom: 12px; left: 12px; width: 30%; }
.slot-bag { bottom: 12px; left: 43%; width: 26%; }
.slot-audio { bottom: 12px; right: 12px; width: 26%; }
.slot-label { font-size: 10px; color: var(--muted); max-width: 100px; text-align: center; line-height: 1.2; }
.slot-empty { width: 100%; height: 76px; display: grid; place-items: center; border: 1px dashed var(--line-strong); border-radius: 10px; color: var(--muted); font-size: 12px; background: rgba(255,253,249,0.55); }
.analysis { margin-top: 14px; }
.analysis-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; }
.analysis-row strong { color: var(--accent-dark); font-size: 17px; }
.analysis-row strong.good { color: var(--green); }
.analysis-row strong.warn { color: var(--red); }
.friendly-bar { height: 6px; background: var(--paper-2); border-radius: 999px; overflow: hidden; }
.friendly-bar span { display: block; height: 100%; background: linear-gradient(90deg, var(--gold), var(--sage)); border-radius: 999px; transition: width 0.3s; }
.reason-list { margin: 0; padding-left: 18px; font-size: 13px; line-height: 1.7; }
.checkline { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--muted); margin-top: 12px; }
/* 搭配广场：两列社交帖子卡片（小红书 / 抖音式） */
.feed-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; align-items: start; }
.post-card { background: var(--card); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow); overflow: hidden; display: flex; flex-direction: column; }
/* 帖子头 */
.post-head { display: flex; align-items: center; gap: 10px; padding: 15px 18px; border-bottom: 1px solid var(--line); }
.post-author { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.35; }
.post-author strong { font-size: 13.5px; font-weight: 700; color: var(--ink); }
.post-author small { font-size: 11px; color: var(--muted); }
.post-price { font-size: 18px; font-weight: 800; color: var(--accent-dark); white-space: nowrap; }
/* 主体 */
.post-main { padding: 16px 18px 6px; }
.post-title-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; }
.post-title { margin: 0 6px 0 0; font-size: 16px; font-weight: 700; }
.feed-icons { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px; background: var(--paper); border: 1px solid var(--line); border-radius: 10px; min-height: 76px; align-items: center; justify-content: center; }
.feed-note { font-size: 13px; color: var(--ink-soft); margin: 12px 0 4px; line-height: 1.55; }
.feed-status { display: flex; align-items: center; gap: 8px; margin: 8px 0 4px; flex-wrap: wrap; }
.feed-status-tip { font-size: 12px; color: var(--muted); }
.chip.warn { background: #fff3d6; color: #8a5a00; }
.chip.danger { background: #fde7e5; color: #b3261e; }
/* 互动栏 */
.post-bar { display: flex; align-items: center; gap: 8px; padding: 10px 18px; flex-wrap: wrap; }
.post-bar-btn { background: none; border: none; padding: 4px 2px; font-size: 12.5px; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
.post-bar-btn:hover { color: var(--accent-dark); }
.post-bar-btn.danger { color: var(--red); }
.post-bar-btn.like-btn.liked { color: #d6365c; }
.post-bar-btn:disabled { opacity: 0.55; cursor: default; }
.post-bar-count { margin-left: auto; font-size: 12px; color: var(--muted); }
/* 评论区：浅底独立区块 */
.comments { padding: 13px 18px 16px; background: var(--paper); border-top: 1px solid var(--line); }
.comments-loading, .comments-empty { font-size: 12.5px; color: var(--muted); padding: 4px 0; }
.comments-list { display: flex; flex-direction: column; gap: 12px; max-height: 260px; overflow-y: auto; padding-right: 2px; }
.comment-row { display: flex; align-items: flex-start; gap: 9px; }
.comment-main { flex: 1; min-width: 0; }
.comment-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.comment-name { font-size: 12.5px; font-weight: 700; color: var(--ink-soft); }
.comment-time { font-size: 11px; color: var(--muted); }
.comment-body { margin: 3px 0 0; font-size: 13px; line-height: 1.55; color: var(--ink); word-break: break-word; }
.comment-act { margin-left: auto; background: none; border: none; padding: 0; font-size: 11px; color: var(--muted); cursor: pointer; }
.comment-act:hover { color: var(--red); }
.comment-act.ban { margin-left: 0; }
.comment-act.ban:hover { color: #464d61; }
.comment-compose { display: flex; align-items: center; gap: 8px; margin-top: 12px; padding: 5px 6px; border: 1px solid var(--line-strong); border-radius: 999px; background: var(--card); }
.comment-input { flex: 1; min-width: 0; border: none; background: transparent; outline: none; font-size: 12.5px; color: var(--ink); padding: 2px 4px; }
.comment-input::placeholder { color: var(--muted); }
.comment-send { border: none; border-radius: 999px; padding: 6px 15px; background: var(--accent); color: #fff; font-size: 12px; font-weight: 700; cursor: pointer; flex: none; }
.comment-send:hover:not(:disabled) { background: var(--accent-dark); }
.comment-send:disabled { opacity: 0.45; cursor: not-allowed; }
.comment-login { display: inline-block; margin-top: 10px; font-size: 12px; color: var(--accent-dark); font-weight: 600; }
@media (max-width: 1000px) { .mix-layout { grid-template-columns: 1fr; } .mix-bottom { grid-template-columns: 1fr; } .feed-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .tryon-row { grid-template-columns: 200px 1fr; } }
@media (max-width: 640px) { .wardrobe-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } .feed-grid { grid-template-columns: 1fr; } .tryon-row { grid-template-columns: 1fr; } }
</style>
