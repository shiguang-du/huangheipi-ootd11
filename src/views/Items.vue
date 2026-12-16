<template>
  <div class="container">
    <div class="page-head">
      <h1>平价好物</h1>
      <p>穿搭、底妆、口红、配饰、耳机都按学生预算挑，优先百元内，不推高价奢侈品。</p>
    </div>

    <div class="card filters">
      <input v-model="filters.q" class="input" placeholder="搜好物，比如「豆沙」「耳机」" @keyup.enter="reload" />
      <select v-model="filters.category" class="select"><option value="">全部分类</option><option v-for="c in categories" :key="c" :value="c">{{ c }}</option></select>
      <select v-model="filters.scene" class="select"><option value="">全部场景</option><option v-for="s in scenes" :key="s" :value="s">{{ s }}</option></select>
      <select v-model.number="filters.budget" class="select">
        <option :value="0">不限价格</option>
        <option :value="50">¥50 内</option>
        <option :value="100">¥100 内</option>
      </select>
      <button class="btn btn-primary" @click="reload">筛选</button>
      <button class="btn btn-ghost" @click="reset">重置</button>
      <button v-if="userStore.isLogin" class="btn btn-ghost" @click="showForm = !showForm">{{ showForm ? '收起' : '＋ 提交好物' }}</button>
      <RouterLink v-else class="btn btn-ghost" to="/login">登录后投稿</RouterLink>
    </div>

    <form v-if="showForm" class="card panel" @submit.prevent="submitItem" style="margin-bottom: 18px;">
      <h2>分享一件平价好物</h2>
      <div class="form-grid">
        <div class="field"><label>名称</label><input v-model="form.name" class="input" required /></div>
        <div class="field"><label>分类</label><select v-model="form.category" class="select"><option v-for="c in categories" :key="c" :value="c">{{ c }}</option></select></div>
        <div class="field"><label>最低价</label><input v-model.number="form.price_min" type="number" class="input" min="0" /></div>
        <div class="field"><label>最高价</label><input v-model.number="form.price_max" type="number" class="input" min="0" /></div>
        <div class="field"><label>场景</label><select v-model="form.scene" class="select"><option v-for="s in scenes" :key="s" :value="s">{{ s }}</option></select></div>
        <div class="field"><label>季节</label><select v-model="form.season" class="select"><option v-for="s in seasons" :key="s" :value="s">{{ s }}</option></select></div>
        <div class="field"><label>色号名（口红/底妆建议填）</label><input v-model="form.color_name" class="input" placeholder="如：豆沙红棕" maxlength="20" /></div>
        <div class="field color-field"><label>颜色</label>
          <div class="color-row">
            <input v-model="form.color_hex" type="color" class="color-picker" />
            <input v-model="form.color_hex" class="input" placeholder="#9c5646" maxlength="7" />
          </div>
        </div>
      </div>
      <div class="preset-colors">
        <span class="preset-label">常用黄黑皮友好色号：</span>
        <button v-for="c in presetColors" :key="c.hex" type="button" class="preset-dot"
          :style="{ background: c.hex }" :title="c.name" @click="pickColor(c)"></button>
      </div>
      <div class="field"><label>适合黄黑皮的理由</label><textarea v-model="form.reason" class="textarea" required></textarea></div>
      <div class="field"><label>避雷点</label><textarea v-model="form.avoid" class="textarea" required></textarea></div>
      <button class="btn btn-primary" type="submit">发布好物</button>
    </form>

    <div v-if="loading" class="loading">正在翻好物清单…</div>
    <div v-else-if="list.length" class="grid">
      <ItemCard v-for="item in list" :key="item.id" :item="item" />
    </div>
    <div v-else class="card empty"><span class="big">🛍️</span>没有找到，换个分类或价格再试试。</div>

    <div class="pagination" v-if="total > pageSize">
      <button class="btn btn-ghost btn-sm" :disabled="page <= 1" @click="go(page - 1)">上一页</button>
      <span>第 {{ page }} / {{ Math.ceil(total / pageSize) }} 页</span>
      <button class="btn btn-ghost btn-sm" :disabled="page >= Math.ceil(total / pageSize)" @click="go(page + 1)">下一页</button>
    </div>

    <p class="note" style="margin-top: 22px;">
      价格是参考区间，会因平台和活动浮动。底妆、口红每个人肤质不同，上妆效果存在差异，先试小样更稳。
    </p>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import api from '../api'
import ItemCard from '../components/ItemCard.vue'
import { useUserStore } from '../stores/user'
import { showToast, errMessage, categories, scenes, seasons } from '../utils'

const userStore = useUserStore()
const list = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = 9
const loading = ref(true)
const showForm = ref(false)

const filters = reactive({ q: '', category: '', scene: '', budget: 0 })
const form = reactive({
  name: '', category: '穿搭', price_min: 0, price_max: 100,
  scene: '日常', season: '四季', reason: '', avoid: '',
  color_name: '', color_hex: '#9c5646'
})

const presetColors = [
  { name: '豆沙红棕', hex: '#9c5646' },
  { name: '砖红', hex: '#a8412f' },
  { name: '枫叶红棕', hex: '#8f3b2b' },
  { name: '烂番茄', hex: '#c3452e' },
  { name: '玫瑰豆沙', hex: '#a8615e' },
  { name: '奶茶棕', hex: '#b98a6b' }
]
function pickColor(c) { form.color_hex = c.hex; form.color_name = c.name }

async function load() {
  loading.value = true
  try {
    const data = await api.get('/items', {
      params: { ...filters, budget: filters.budget || undefined, page: page.value, pageSize }
    })
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

function reload() { page.value = 1; load() }
function reset() { Object.assign(filters, { q: '', category: '', scene: '', budget: 0 }); reload() }
function go(target) { page.value = target; load() }

async function submitItem() {
  try {
    await api.post('/items', form)
    showToast('发布成功！已经出现在好物清单里啦')
    showForm.value = false
    Object.assign(form, { name: '', reason: '', avoid: '', color_name: '', color_hex: '#9c5646' })
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

onMounted(load)
</script>

<style scoped>
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 12px; }
.color-row { display: flex; align-items: center; gap: 8px; }
.color-picker { width: 42px; height: 40px; padding: 0; border: 1px solid var(--line); border-radius: 10px; background: none; cursor: pointer; }
.preset-colors { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin: 4px 0 14px; }
.preset-label { color: var(--muted); font-size: 13px; }
.preset-dot { width: 26px; height: 26px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 0 0 1px var(--line); cursor: pointer; transition: transform 0.15s; }
.preset-dot:hover { transform: scale(1.15); }
@media (max-width: 720px) { .form-grid { grid-template-columns: 1fr; } }
</style>
