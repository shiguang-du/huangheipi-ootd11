const base = process.env.TEST_BASE || 'http://127.0.0.1:3000'

async function request(path, { method = 'GET', token, body } = {}) {
  const response = await fetch(`${base}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  })
  const data = await response.json()
  if (!response.ok) throw new Error(`${method} ${path} -> ${response.status}: ${data.message}`)
  return data
}

function assert(condition, message) {
  if (!condition) throw new Error(`断言失败：${message}`)
}

const student = `s${Date.now().toString().slice(-8)}`
const studentPassword = '123456'

const health = await request('/api/health')
assert(health.ok, '健康检查')

const stats = await request('/api/stats')
assert(stats.looks >= 12 && stats.items >= 18, '初始化数据')

const registered = await request('/api/auth/register', {
  method: 'POST',
  body: { username: student, password: studentPassword }
})
assert(registered.token, '注册返回 token')

const login = await request('/api/auth/login', {
  method: 'POST',
  body: { username: student, password: studentPassword }
})
assert(login.user.role === 'user', '普通用户角色')

const admin = await request('/api/auth/login', {
  method: 'POST',
  body: { username: 'admin01', password: '123456' }
})
assert(admin.user.role === 'admin', '管理员角色')

const looks = await request('/api/looks?scene=上课&budget=100&pageSize=5')
assert(looks.list.length > 0 && looks.list.length <= 5, '搭配筛选与分页')

const search = await request('/api/looks?q=燕麦')
assert(search.list.length > 0, '搭配关键词搜索')

const createdLook = await request('/api/looks', {
  method: 'POST',
  token: login.token,
  body: {
    title: '测试投稿｜焦糖棕 T 恤',
    scene: '日常', season: '夏', budget: 60,
    colors: '焦糖棕 / 黑', outfit: '焦糖棕 T 恤 + 黑半裙',
    makeup: '轻薄底妆', lip: '豆沙棕', accessories: '银色耳钉',
    reason: '暖色同调，适合黄黑皮', avoid: '避开灰粉色'
  }
})
assert(createdLook.status === 'pending', '普通用户投稿进入待审核')

const favorite = await request(`/api/looks/${looks.list[0].id}/favorite`, {
  method: 'POST', token: login.token
})
assert(typeof favorite.favorited === 'boolean', '收藏切换')

const comment = await request(`/api/looks/${looks.list[0].id}/comments`, {
  method: 'POST', token: login.token, body: { content: '这套配色挺适合上课的' }
})
assert(comment.id > 0, '发表评论')

const favorites = await request('/api/me/favorites', { token: login.token })
assert(Array.isArray(favorites.list), '收藏列表')

const submissions = await request('/api/me/submissions', { token: login.token })
assert(submissions.looks.some((item) => item.id === createdLook.id), '我的投稿')

const pending = await request('/api/admin/looks?status=pending', { token: admin.token })
assert(pending.list.some((item) => item.id === createdLook.id), '管理员待审列表')

await request(`/api/admin/looks/${createdLook.id}/status`, {
  method: 'PATCH', token: admin.token, body: { status: 'approved' }
})

const approved = await request(`/api/looks/${createdLook.id}`)
assert(approved.status === 'approved', '管理员审核通过')

await request(`/api/looks/${createdLook.id}`, { method: 'DELETE', token: login.token })

const items = await request('/api/items?category=口红&budget=50')
assert(items.list.length > 0, '好物筛选')

const createdItem = await request('/api/items', {
  method: 'POST', token: login.token,
  body: {
    name: '测试好物｜豆沙红棕唇泥', category: '口红', price_min: 25, price_max: 45,
    scene: '日常', season: '四季', reason: '显气色但不夸张', avoid: '偏干先润唇'
  }
})
assert(createdItem.status === 'pending', '好物投稿待审核')

await request(`/api/admin/items/${createdItem.id}/status`, {
  method: 'PATCH', token: admin.token, body: { status: 'approved' }
})

const itemDetail = await request(`/api/items/${createdItem.id}`)
assert(itemDetail.status === 'approved', '好物审核通过')

const wardrobe = await request('/api/wardrobe?category=上衣')
assert(wardrobe.list.length >= 5, '衣橱单品列表')

const bottoms = await request('/api/wardrobe?category=下装')
assert(bottoms.list.length >= 4, '衣橱下装列表')

const createdOutfit = await request('/api/outfits', {
  method: 'POST',
  token: login.token,
  body: {
    title: '测试搭配｜上课暖色通勤',
    scene: '上课', season: '春秋', note: '早八也能精神', is_public: true,
    top_id: wardrobe.list[0].id, bottom_id: bottoms.list[0].id
  }
})
assert(createdOutfit.id > 0, '保存自由搭配')

const outfitFeed = await request('/api/outfits')
assert(outfitFeed.list.some((item) => item.id === createdOutfit.id), '搭配广场展示')

const outfitDetail = await request(`/api/outfits/${createdOutfit.id}`)
assert(outfitDetail.top_name && outfitDetail.bottom_color, '搭配详情关联单品')

await request(`/api/outfits/${createdOutfit.id}/like`, { method: 'POST', token: login.token })

const myOutfits = await request('/api/me/outfits', { token: login.token })
assert(myOutfits.list.some((item) => item.id === createdOutfit.id), '我的搭配列表')

await request(`/api/outfits/${createdOutfit.id}`, { method: 'DELETE', token: login.token })

console.log('SMOKE TEST PASSED')
console.log(JSON.stringify({ student, looks: stats.looks, items: stats.items }, null, 2))
