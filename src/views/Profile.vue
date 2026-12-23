<template>
  <div class="container">
    <div class="page-head">
      <h1>个人中心</h1>
      <p>{{ userStore.user?.username }}，这是你的投稿和收藏数据。</p>
    </div>

    <div class="stat-row">
      <div class="card stat-card"><strong>{{ overview.favorites || 0 }}</strong><span>收藏方案</span></div>
      <div class="card stat-card"><strong>{{ overview.looks || 0 }}</strong><span>投稿方案</span></div>
      <div class="card stat-card"><strong>{{ overview.items || 0 }}</strong><span>投稿好物</span></div>
    </div>

    <div class="profile-card card panel">
      <div class="profile-head">
        <div class="profile-avatar" :class="{ 'avatar-admin': userStore.isAdmin }" :title="userStore.isAdmin ? '管理员' : ''">
          <!-- 管理员：只显示管理员 logo 图标（盾徽），不显示用户名首字母 -->
          <svg v-if="userStore.isAdmin" class="admin-logo" viewBox="0 0 24 24" fill="none" role="img" aria-label="管理员">
            <path d="M12 2 4 5v6c0 5 3.4 8.6 8 11 4.6-2.4 8-6 8-11V5l-8-3Z" fill="currentColor" opacity="0.18"/>
            <path d="M12 2 4 5v6c0 5 3.4 8.6 8 11 4.6-2.4 8-6 8-11V5l-8-3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="m8.6 12 2.3 2.3 4.5-4.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <template v-else>{{ (userStore.user?.username || '我').slice(0, 1).toUpperCase() }}</template>
        </div>
        <div class="profile-id">
          <h2>{{ userStore.user?.username }}</h2>
          <span>{{ userStore.isAdmin ? '管理员' : '穿搭爱好者' }} · 记录我的平价穿搭灵感</span>
        </div>
      </div>
      <div class="profile-bio">
        <label>个人介绍</label>
        <textarea
          v-model="bio"
          class="textarea"
          maxlength="120"
          placeholder="写一句自我介绍吧，比如：黄黑皮 / 学生党 / 爱收集平价好物～"
          @blur="saveBio"
        ></textarea>
        <div class="bio-foot">
          <span>{{ bio.length }}/120</span>
          <button class="btn btn-primary btn-sm" @click="saveBio">{{ bioSaved ? '已保存' : '保存介绍' }}</button>
        </div>
      </div>
      <div class="profile-nick">
        <label>改个昵称</label>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <input v-model="newUsername" class="input" style="max-width: 260px;" />
          <button class="btn btn-primary btn-sm" @click="updateName">保存</button>
        </div>
      </div>
    </div>

    <div class="card panel">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <h2 style="margin: 0;">我的搭配方案</h2>
        <button class="btn btn-primary btn-sm" @click="showLookForm = !showLookForm">{{ showLookForm ? '收起' : '＋ 发布搭配' }}</button>
      </div>

      <form v-if="showLookForm" @submit.prevent="submitLook" style="margin-top: 16px;">
        <div class="field"><label>标题</label><input v-model="lookForm.title" class="input" required /></div>
        <div class="field"><label>配色</label><input v-model="lookForm.colors" class="input" placeholder="例如：焦糖棕 / 黑 / 米白" required /></div>
        <div class="field"><label>穿搭清单</label><textarea v-model="lookForm.outfit" class="textarea" required></textarea></div>
        <div class="field"><label>预算（元）</label><input v-model.number="lookForm.budget" type="number" class="input" min="0" /></div>
        <div class="field"><label>适合理由</label><textarea v-model="lookForm.reason" class="textarea" required></textarea></div>
        <div class="field"><label>避雷点</label><textarea v-model="lookForm.avoid" class="textarea" required></textarea></div>
        <div class="form-grid">
          <div class="field"><label>场景</label><select v-model="lookForm.scene" class="select"><option v-for="s in scenes" :key="s" :value="s">{{ s }}</option></select></div>
          <div class="field"><label>季节</label><select v-model="lookForm.season" class="select"><option v-for="s in seasons" :key="s" :value="s">{{ s }}</option></select></div>
        </div>
        <button class="btn btn-primary" type="submit">发布搭配</button>
      </form>

      <div v-if="lookEdit.id" class="card panel" style="margin-top: 16px; box-shadow: none;">
        <h2>正在编辑：{{ lookEdit.title }}</h2>
        <div class="field"><label>标题</label><input v-model="lookEdit.title" class="input" /></div>
        <div class="field"><label>配色</label><input v-model="lookEdit.colors" class="input" /></div>
        <div class="field"><label>穿搭</label><textarea v-model="lookEdit.outfit" class="textarea" /></div>
        <div class="field"><label>预算</label><input v-model.number="lookEdit.budget" type="number" class="input" /></div>
        <div class="form-actions">
          <button class="btn btn-primary btn-sm" @click="saveLookEdit">保存</button>
          <button class="btn btn-ghost btn-sm" @click="lookEdit = {}">取消</button>
        </div>
      </div>

      <div v-if="submissions.looks.length" style="margin-top: 16px;">
        <div v-for="look in submissions.looks" :key="look.id" class="admin-row">
          <div>
            <strong>{{ look.title }}</strong>
            <span class="chip" :class="look.status === 'approved' ? 'accent' : ''">{{ statusText(look.status) }}</span>
          </div>
          <div class="actions">
            <button class="btn btn-ghost btn-sm" @click="startLookEdit(look)">编辑</button>
            <button class="btn btn-danger btn-sm" @click="remove('looks', look.id)">删除</button>
          </div>
        </div>
      </div>
      <p v-else class="empty" style="padding: 20px;">还没有投稿搭配，欢迎分享你的黄黑皮友好方案。</p>
    </div>

    <div class="card panel">
      <h2>我的平价好物</h2>
      <div v-if="submissions.items.length">
        <div v-for="item in submissions.items" :key="item.id" class="admin-row">
          <div>
            <strong>{{ item.name }}</strong>
            <span class="chip" :class="item.status === 'approved' ? 'accent' : ''">{{ statusText(item.status) }}</span>
          </div>
          <div class="actions">
            <button class="btn btn-ghost btn-sm" @click="startItemEdit(item)">编辑</button>
            <button class="btn btn-danger btn-sm" @click="remove('items', item.id)">删除</button>
          </div>
        </div>
      </div>
      <p v-else class="empty" style="padding: 20px;">还没有投稿好物，去「平价好物」页分享一件吧。</p>

      <div v-if="itemEdit.id" class="card panel" style="margin-top: 16px; box-shadow: none;">
        <h2>正在编辑：{{ itemEdit.name }}</h2>
        <div class="form-grid">
          <div class="field"><label>名称</label><input v-model="itemEdit.name" class="input" /></div>
          <div class="field"><label>最低价</label><input v-model.number="itemEdit.price_min" type="number" class="input" /></div>
          <div class="field"><label>最高价</label><input v-model.number="itemEdit.price_max" type="number" class="input" /></div>
          <div class="field"><label>分类</label><input v-model="itemEdit.category" class="input" /></div>
        </div>
        <div class="field"><label>适合理由</label><textarea v-model="itemEdit.reason" class="textarea" /></div>
        <div class="field"><label>避雷点</label><textarea v-model="itemEdit.avoid" class="textarea" /></div>
        <div class="form-actions">
          <button class="btn btn-primary btn-sm" @click="saveItemEdit">保存</button>
          <button class="btn btn-ghost btn-sm" @click="itemEdit = {}">取消</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import api from '../api'
import { useUserStore } from '../stores/user'
import { showToast, errMessage, scenes, seasons } from '../utils'

const userStore = useUserStore()
const overview = ref({})
const submissions = ref({ looks: [], items: [] })
const newUsername = ref('')
const bio = ref('')
const bioSaved = ref(false)
const showLookForm = ref(false)

const bioKey = () => `hh_bio_${userStore.user?.id || userStore.user?.username || 'guest'}`
function loadBio() {
  try { bio.value = localStorage.getItem(bioKey()) || '' } catch { bio.value = '' }
}
function saveBio() {
  try {
    localStorage.setItem(bioKey(), bio.value.trim())
    bioSaved.value = true
    setTimeout(() => { bioSaved.value = false }, 1600)
  } catch { /* 存储不可用时静默 */ }
}
const lookEdit = ref({})
const itemEdit = ref({})

const lookForm = reactive({
  title: '', scene: '日常', season: '四季', budget: 100,
  colors: '', outfit: '', makeup: '', lip: '', accessories: '', reason: '', avoid: ''
})

const statusText = (status) => ({ approved: '已发布', pending: '待审核', rejected: '已下架' }[status] || status)

async function load() {
  try {
    const [overviewData, submissionData] = await Promise.all([
      api.get('/me/overview'),
      api.get('/me/submissions')
    ])
    overview.value = overviewData
    submissions.value = submissionData
    newUsername.value = userStore.user?.username || ''
    loadBio()
  } catch (error) {
    showToast(errMessage(error))
  }
}

async function updateName() {
  try {
    await userStore.updateUsername(newUsername.value)
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

async function submitLook() {
  try {
    await api.post('/looks', lookForm)
    showToast('搭配发布成功！')
    showLookForm.value = false
    Object.assign(lookForm, { title: '', colors: '', outfit: '', reason: '', avoid: '' })
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

function startLookEdit(look) { lookEdit.value = { ...look } }
function startItemEdit(item) { itemEdit.value = { ...item } }

async function saveLookEdit() {
  try {
    const { id, title, colors, outfit, budget, status } = lookEdit.value
    await api.put(`/looks/${id}`, { title, colors, outfit, budget, status })
    lookEdit.value = {}
    showToast('方案已更新')
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

async function saveItemEdit() {
  try {
    const { id, name, price_min, price_max, category, reason, avoid, status } = itemEdit.value
    await api.put(`/items/${id}`, { name, price_min, price_max, category, reason, avoid, status })
    itemEdit.value = {}
    showToast('好物已更新')
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

async function remove(type, id) {
  if (!window.confirm('确定删除吗？删除后不能恢复。')) return
  try {
    await api.delete(`/${type}/${id}`)
    showToast('已删除')
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

onMounted(load)
</script>

<style scoped>
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 12px; }
.chip { margin-left: 8px; }
.profile-card { margin-bottom: 4px; }
.profile-head { display: flex; align-items: center; gap: 16px; padding-bottom: 18px; border-bottom: 1px solid var(--line); margin-bottom: 18px; }
.profile-avatar { width: 58px; height: 58px; border-radius: 50%; flex: none; display: grid; place-items: center; background: linear-gradient(145deg, #e8c491, #b3774b); color: #fffaf2; font-family: var(--serif); font-size: 26px; box-shadow: 0 6px 16px -8px rgba(122, 70, 44, 0.6); }
.profile-avatar.avatar-admin { background: linear-gradient(145deg, #464d61, #22262f); color: #ffd479; }
.profile-avatar .admin-logo { width: 30px; height: 30px; }
.profile-id h2 { margin: 0 0 3px; font-size: 19px; font-weight: 700; }
.profile-id span { font-size: 12.5px; color: var(--muted); }
.profile-bio { margin-bottom: 18px; }
.profile-bio label, .profile-nick label { display: block; font-size: 12px; font-weight: 600; letter-spacing: 0.05em; color: var(--ink-soft); margin-bottom: 6px; }
.profile-bio .textarea { min-height: 74px; }
.bio-foot { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 8px; }
.bio-foot span { font-size: 11px; color: var(--muted); }
.profile-nick { padding-top: 16px; border-top: 1px solid var(--line); }
@media (max-width: 720px) { .form-grid { grid-template-columns: 1fr; } }
</style>
