<template>
  <div class="container">
    <div class="page-head">
      <h1>管理后台</h1>
      <p>审核用户投稿：先处理「自由搭配」的公开申请，也可管理搭配方案与好物，必要时下架不合适的内容。</p>
    </div>

    <div class="stat-row">
      <div class="card stat-card"><strong>{{ overview.users || 0 }}</strong><span>注册用户</span></div>
      <div class="card stat-card"><strong>{{ overview.looks || 0 }}</strong><span>搭配方案</span></div>
      <div class="card stat-card"><strong>{{ overview.items || 0 }}</strong><span>平价好物</span></div>
      <div class="card stat-card"><strong>{{ pendingTotal }}</strong><span>待审核内容</span></div>
    </div>

    <div class="tabs">
      <button class="tab" :class="{ active: tab === 'outfits' }" @click="tab = 'outfits'; load()">
        自由搭配审核<span v-if="overview.pendingOutfits" class="badge">{{ overview.pendingOutfits }}</span>
      </button>
      <button class="tab" :class="{ active: tab === 'looks' }" @click="tab = 'looks'; load()">搭配方案<span v-if="overview.pendingLooks" class="badge">{{ overview.pendingLooks }}</span></button>
      <button class="tab" :class="{ active: tab === 'items' }" @click="tab = 'items'; load()">平价好物<span v-if="overview.pendingItems" class="badge">{{ overview.pendingItems }}</span></button>
      <button class="tab" :class="{ active: tab === 'users' }" @click="tab = 'users'; load()">用户管理</button>
    </div>

    <div class="card panel">
      <div v-if="loading" class="loading">加载中…</div>

      <!-- 用户管理：管理员手动封禁/解封（非系统自动评判） -->
      <div v-else-if="tab === 'users'">
        <div v-if="userList.length">
          <div v-for="u in userList" :key="u.id" class="admin-row">
            <div style="flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px;">
              <Avatar :user="{ username: u.username, role: u.role, avatar: u.avatar }" :size="44" />
              <div>
                <strong>{{ u.username }}</strong>
                <p class="meta" style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                  <span class="chip" :class="u.role === 'admin' ? 'accent' : ''">{{ u.role === 'admin' ? '管理员' : '普通用户' }}</span>
                  <span v-if="u.banned" class="chip danger">已封禁</span>
                  <span>注册于 {{ u.created_at }}</span>
                </p>
              </div>
            </div>
            <div class="actions">
              <template v-if="u.role !== 'admin' && u.id !== userStore.user?.id">
                <button v-if="!u.banned" class="btn btn-danger btn-sm" @click="banUser(u, true)">封禁</button>
                <button v-else class="btn btn-primary btn-sm" @click="banUser(u, false)">解封</button>
              </template>
              <span v-else class="muted">—</span>
            </div>
          </div>
        </div>
        <div v-else class="empty">暂无用户</div>
      </div>

      <!-- 内容审核（outfits / looks / items） -->
      <div v-else-if="list.length">
        <div v-for="row in list" :key="row.id" class="admin-row">
          <div style="flex: 1; min-width: 0;">
            <strong>{{ titleOf(row) }}</strong>
            <p class="meta">@{{ row.author_name }} · {{ row.created_at }} · {{ subtitleOf(row) }}</p>

            <!-- 自由搭配：展示用到的单品（与用户侧一致的带图片界面），便于审核判断 -->
            <div v-if="tab === 'outfits'" class="outfit-pieces">
              <div
                v-for="(piece, i) in piecesOf(row)"
                :key="i"
                class="piece-tile"
              >
                <WardrobeIcon :art="piece.art" :color="piece.color_hex" :size="40" :label="piece.name" :image-id="piece.id" />
                <span class="piece-name">{{ piece.name }}</span>
              </div>
              <span v-if="!piecesOf(row).length" class="muted">未选择单品</span>
            </div>

            <p v-if="row.note || row.reason" class="review-note">{{ row.note || row.reason }}</p>
          </div>

          <div class="actions">
            <span class="chip" :class="statusClass(row.status)">{{ statusText(row.status) }}</span>
            <template v-if="row.status === 'pending'">
              <button class="btn btn-primary btn-sm" @click="review(row.id, 'approved')">通过</button>
              <button class="btn btn-ghost btn-sm" @click="review(row.id, 'rejected')">拒绝</button>
            </template>
            <template v-else-if="row.status === 'approved'">
              <button class="btn btn-ghost btn-sm" @click="review(row.id, 'rejected')">下架</button>
            </template>
            <template v-else>
              <button class="btn btn-primary btn-sm" @click="review(row.id, 'approved')">恢复</button>
            </template>
          </div>
        </div>
      </div>
      <div v-else class="empty">{{ emptyText }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../api'
import WardrobeIcon from '../components/WardrobeIcon.vue'
import Avatar from '../components/Avatar.vue'
import { useUserStore } from '../stores/user'
import { showToast, errMessage } from '../utils'

const userStore = useUserStore()
const overview = ref({})
const list = ref([])
const userList = ref([])
const tab = ref('outfits')          // 默认进入自由搭配审核
const loading = ref(true)
const wardrobe = ref([])

const outfitFields = [
  { field: 'top_id' }, { field: 'bottom_id' }, { field: 'outer_id' }, { field: 'shoes_id' },
  { field: 'accessory_id' }, { field: 'bag_id' }, { field: 'audio_id' }
]

const pendingTotal = computed(() =>
  (overview.value.pendingLooks || 0) + (overview.value.pendingItems || 0) + (overview.value.pendingOutfits || 0)
)
const emptyText = computed(() => ({
  outfits: '暂无自由搭配投稿', looks: '暂无搭配方案投稿', items: '暂无好物投稿'
})[tab.value] || '暂无内容')

async function loadWardrobe() {
  try {
    const data = await api.get('/wardrobe')
    wardrobe.value = data.list || []
  } catch { /* 衣橱加载失败不影响审核列表 */ }
}

function piecesOf(row) {
  if (tab.value !== 'outfits') return []
  // 返回完整的衣橱单品对象（含 art/color_hex/id/name），审核时与用户侧一致地展示图片
  return outfitFields
    .map((k) => wardrobe.value.find((w) => w.id === row[k.field]))
    .filter(Boolean)
}

function titleOf(row) {
  return tab.value === 'items' ? row.name : (row.title || '未命名搭配')
}

function subtitleOf(row) {
  if (tab.value === 'looks') return `${row.scene} / ¥${row.budget} 内`
  if (tab.value === 'items') return `${row.category} / ¥${row.price_min}-${row.price_max}`
  return `${row.scene || '日常'} · ${row.season || '四季'} · ${piecesOf(row).length} 件单品`
}

function statusText(status) {
  return status === 'approved' ? '已通过' : status === 'pending' ? '待审核' : '未通过'
}
function statusClass(status) {
  return status === 'approved' ? 'accent' : status === 'pending' ? 'warn' : 'danger'
}

async function load() {
  loading.value = true
  try {
    if (tab.value === 'users') {
      const data = await api.get('/admin/users')
      userList.value = data.list || []
      return
    }
    const [overviewData, listData] = await Promise.all([
      api.get('/admin/overview'),
      api.get(`/admin/${tab.value}`, { params: { status: 'all' } })
    ])
    overview.value = overviewData
    list.value = listData.list
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    loading.value = false
  }
}

// 管理员手动封禁 / 解封账号（防自封、防封管理员由后端兜底）
async function banUser(u, ban) {
  if (!window.confirm(`确定${ban ? '封禁' : '解封'}用户「${u.username}」吗？${ban ? '封禁后 TA 将无法再登录使用本站。' : ''}`)) return
  try {
    await api.patch(`/admin/users/${u.id}/ban`, { banned: ban })
    showToast(ban ? '已封禁该用户' : '已解封该用户')
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

async function review(id, status) {
  try {
    await api.patch(`/admin/${tab.value}/${id}/status`, { status })
    const hint = tab.value === 'outfits' && status === 'approved'
      ? '已通过，搭配已上架广场'
      : status === 'approved' ? '已恢复发布' : '已下架/拒绝'
    showToast(hint)
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

onMounted(async () => {
  await loadWardrobe()
  await load()
})
</script>

<style scoped>
.admin-row { display: flex; gap: 12px; align-items: flex-start; padding: 14px 0; border-bottom: 1px solid var(--line); }
.admin-row:last-child { border-bottom: none; }
.actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
.meta { margin: 4px 0 0; color: var(--muted); font-size: 13px; }
.review-note { margin: 6px 0 0; font-size: 13px; color: var(--muted); line-height: 1.5; }
.muted { color: var(--muted); font-size: 12px; }
.outfit-pieces { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.piece-chip { font-size: 12px; padding: 2px 8px; border: 1px solid var(--line); border-left: 4px solid var(--line-strong); border-radius: 6px; background: var(--paper); }
.piece-tile { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--paper); }
.piece-name { font-size: 11px; color: var(--muted); text-align: center; max-width: 76px; line-height: 1.25; }
.badge { display: inline-block; min-width: 18px; margin-left: 6px; padding: 0 5px; border-radius: 999px; background: var(--accent); color: #fff; font-size: 11px; line-height: 18px; text-align: center; }
.chip.warn { background: #fff3d6; color: #8a5a00; }
.chip.danger { background: #fde7e5; color: #b3261e; }
@media (max-width: 720px) { .admin-row { flex-direction: column; } .actions { justify-content: flex-start; } }
</style>
