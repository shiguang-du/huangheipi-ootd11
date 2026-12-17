import { supabase } from '../lib/supabase'
import { applyWardrobeFix } from '../data/wardrobe-palette'

// ============================================================
// 数据层：内部用 supabase-js 直连 Supabase（Postgres + Auth）
// 对外仍暴露 axios 风格的 api.get/post/put/patch/delete，
// 返回形状与原 Express 后端保持一致，页面组件无需改动。
// ============================================================

async function uid() {
  const { data } = await supabase.auth.getUser()
  return data?.user?.id || null
}

function throwErr(message, status = 400) {
  const e = new Error(message)
  e.status = status
  return e
}

function fail(message, status = 400) {
  throw throwErr(message, status)
}

function hexColor(value) {
  const s = String(value ?? '').trim().slice(0, 20)
  return /^#?[0-9a-fA-F]{6}$/.test(s.replace('#', '')) ? `#${s.replace('#', '').toLowerCase()}` : ''
}

function fmtDate(s) {
  if (!s) return ''
  const d = new Date(s)
  if (Number.isNaN(d.getTime())) return s
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

function authorName(row) {
  return row.author?.username || '社区精选'
}

async function favCounts(ids) {
  if (!ids || !ids.length) return {}
  const { data, error } = await supabase.rpc('fav_counts', { p_ids: ids })
  if (error) return {}
  const m = {}
  for (const row of data || []) m[row.look_id] = row.fav_count
  return m
}

// ---------- 首页统计 ----------
async function stats() {
  const [looks, items, wardrobe, outfits] = await Promise.all([
    supabase.from('looks').select('id', { count: 'exact', head: true }).eq('status', 'approved'),
    supabase.from('items').select('id', { count: 'exact', head: true }).eq('status', 'approved'),
    supabase.from('wardrobe_items').select('id', { count: 'exact', head: true }),
    supabase.from('outfits').select('id', { count: 'exact', head: true }).eq('is_public', 1)
  ])
  return { looks: looks.count || 0, items: items.count || 0, wardrobe: wardrobe.count || 0, outfits: outfits.count || 0, scenes: [] }
}

// ---------- 搭配方案 ----------
async function looksList(params = {}) {
  const page = Math.max(1, Number(params.page) || 1)
  const pageSize = Math.min(50, Math.max(1, Number(params.pageSize) || 9))
  let q = supabase.from('looks').select('*, author:users(username)', { count: 'exact' }).eq('status', 'approved')
  if (params.q) {
    const kw = String(params.q).replace(/[%(),]/g, '')
    if (kw) q = q.or(`title.ilike.%${kw}%,scene.ilike.%${kw}%,colors.ilike.%${kw}%,outfit.ilike.%${kw}%`)
  }
  if (params.scene) q = q.eq('scene', params.scene)
  if (params.season) {
    const s = String(params.season).replace(/[%(),]/g, '')
    if (s) q = q.or(`season.eq.${s},season.eq.四季,season.ilike.%${s}%`)
  }
  if (params.budget) q = q.lte('budget', Number(params.budget))
  const col = params.sort === 'hot' ? 'likes' : 'id'
  q = q.order(col, { ascending: false }).range((page - 1) * pageSize, (page - 1) * pageSize + pageSize - 1)
  const { data, count, error } = await q
  if (error) fail('加载方案失败：' + error.message)
  const rows = data || []
  const fc = await favCounts(rows.map((r) => r.id))
  const list = rows.map((r) => ({ ...r, author_name: authorName(r), fav_count: fc[r.id] || 0, created_at: fmtDate(r.created_at) }))
  return { list, total: count || 0, page, pageSize }
}

async function lookDetail(id) {
  const { data, error } = await supabase.from('looks').select('*, author:users(username)').eq('id', id).maybeSingle()
  if (error) fail('加载方案失败：' + error.message)
  if (!data) fail('方案不存在', 404)
  const fc = await favCounts([id])
  const { data: comments, error: cErr } = await supabase
    .from('comments').select('*, u:users(username)').eq('look_id', id).eq('status', 'approved').order('id', { ascending: false })
  if (cErr) fail('加载留言失败：' + cErr.message)
  const commentList = (comments || []).map((c) => ({ id: c.id, username: c.u?.username || '', content: c.content, created_at: fmtDate(c.created_at) }))
  return { ...data, author_name: authorName(data), fav_count: fc[id] || 0, comments: commentList, created_at: fmtDate(data.created_at) }
}

async function createLook(body = {}) {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const row = {
    title: String(body.title || '').trim().slice(0, 1000),
    scene: String(body.scene || '').trim().slice(0, 300),
    season: String(body.season || '').trim().slice(0, 300),
    budget: Math.max(0, Number(body.budget) || 0),
    colors: String(body.colors || '').trim().slice(0, 300),
    outfit: String(body.outfit || '').trim().slice(0, 2000),
    makeup: String(body.makeup || '').trim().slice(0, 300),
    lip: String(body.lip || '').trim().slice(0, 300),
    accessories: String(body.accessories || '').trim().slice(0, 300),
    reason: String(body.reason || '').trim().slice(0, 1000),
    avoid: String(body.avoid || '').trim().slice(0, 1000),
    cover: String(body.cover || 'gradient-1').trim().slice(0, 40),
    author_id: u,
    status: 'approved'
  }
  for (const k of ['title', 'scene', 'season', 'colors', 'outfit', 'reason', 'avoid']) if (!row[k]) fail(`请填写${k}`)
  const { data, error } = await supabase.from('looks').insert(row).select().single()
  if (error) fail('发布失败：' + error.message)
  return { id: data.id, status: 'approved', message: '发布成功' }
}

async function currentRole() {
  const u = await uid()
  if (!u) return null
  const { data } = await supabase.from('users').select('role').eq('id', u).maybeSingle()
  return data?.role || null
}

async function updateLook(id, body = {}) {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const allowed = ['title', 'scene', 'season', 'budget', 'colors', 'outfit', 'makeup', 'lip', 'accessories', 'reason', 'avoid', 'cover']
  const patch = {}
  for (const k of allowed) {
    if (body[k] !== undefined) patch[k] = k === 'budget' ? Math.max(0, Number(body[k]) || 0) : String(body[k] ?? '').trim()
  }
  const role = await currentRole()
  if (role === 'admin' && body.status) patch.status = String(body.status).trim()
  if (!Object.keys(patch).length) return { id: Number(id), message: '修改成功' }
  const { error } = await supabase.from('looks').update(patch).eq('id', id)
  if (error) fail('修改失败：' + error.message)
  return { id: Number(id), message: '修改成功' }
}

async function deleteLook(id) {
  const { error } = await supabase.from('looks').delete().eq('id', id)
  if (error) fail('删除失败：' + error.message)
  return { message: '已删除' }
}

async function toggleFavorite(lookId) {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const { data: existing } = await supabase.from('favorites').select('id').eq('user_id', u).eq('look_id', lookId).maybeSingle()
  if (existing) {
    const { error } = await supabase.from('favorites').delete().eq('user_id', u).eq('look_id', lookId)
    if (error) fail('取消收藏失败：' + error.message)
    return { favorited: false }
  }
  const { error } = await supabase.from('favorites').insert({ user_id: u, look_id: Number(lookId) })
  if (error) fail('收藏失败：' + error.message)
  return { favorited: true }
}

async function addComment(lookId, body = {}) {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const content = String(body.content || '').trim()
  if (content.length < 2) fail('评论至少写 2 个字')
  const { data, error } = await supabase
    .from('comments').insert({ look_id: Number(lookId), user_id: u, content: content.slice(0, 200), status: 'approved' }).select().single()
  if (error) fail('评论失败：' + error.message)
  return { id: data.id, message: '评论成功' }
}

// ---------- 平价好物 ----------
async function itemsList(params = {}) {
  const page = Math.max(1, Number(params.page) || 1)
  const pageSize = Math.min(50, Math.max(1, Number(params.pageSize) || 9))
  let q = supabase.from('items').select('*, author:users(username)', { count: 'exact' }).eq('status', 'approved')
  if (params.q) {
    const kw = String(params.q).replace(/[%(),]/g, '')
    if (kw) q = q.or(`name.ilike.%${kw}%,reason.ilike.%${kw}%,category.ilike.%${kw}%`)
  }
  if (params.category) q = q.eq('category', params.category)
  if (params.scene) q = q.or(`scene.eq.${params.scene},scene.eq.通用`)
  if (params.budget) q = q.lte('price_min', Number(params.budget))
  q = q.order('id', { ascending: false }).range((page - 1) * pageSize, (page - 1) * pageSize + pageSize - 1)
  const { data, count, error } = await q
  if (error) fail('加载好物失败：' + error.message)
  const list = (data || []).map((r) => ({ ...r, author_name: authorName(r), created_at: fmtDate(r.created_at) }))
  return { list, total: count || 0, page, pageSize }
}

async function itemDetail(id) {
  const { data, error } = await supabase.from('items').select('*, author:users(username)').eq('id', id).maybeSingle()
  if (error) fail('加载好物失败：' + error.message)
  if (!data) fail('好物不存在', 404)
  return { ...data, author_name: authorName(data), created_at: fmtDate(data.created_at) }
}

async function createItem(body = {}) {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const row = {
    name: String(body.name || '').trim().slice(0, 500),
    category: String(body.category || '').trim().slice(0, 300),
    price_min: Math.max(0, Number(body.price_min) || 0),
    price_max: Math.max(Number(body.price_min) || 0, Number(body.price_max) || 0),
    scene: String(body.scene || '').trim().slice(0, 300),
    season: String(body.season || '').trim().slice(0, 300),
    reason: String(body.reason || '').trim().slice(0, 1000),
    avoid: String(body.avoid || '').trim().slice(0, 1000),
    color_hex: hexColor(body.color_hex),
    color_name: String(body.color_name || '').trim().slice(0, 20),
    submitted_by: u,
    status: 'approved'
  }
  if (!row.name || !row.category) fail('请填写名称与分类')
  const { data, error } = await supabase.from('items').insert(row).select().single()
  if (error) fail('发布失败：' + error.message)
  return { id: data.id, status: 'approved', message: '发布成功' }
}

async function updateItem(id, body = {}) {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const allowed = ['name', 'category', 'price_min', 'price_max', 'scene', 'season', 'reason', 'avoid', 'color_name']
  const patch = {}
  for (const k of allowed) {
    if (body[k] !== undefined) patch[k] = k === 'price_min' || k === 'price_max' ? Math.max(0, Number(body[k]) || 0) : String(body[k] ?? '').trim()
  }
  if (body.color_hex !== undefined) patch.color_hex = hexColor(body.color_hex)
  const role = await currentRole()
  if (role === 'admin' && body.status) patch.status = String(body.status).trim()
  if (!Object.keys(patch).length) return { id: Number(id), message: '修改成功' }
  const { error } = await supabase.from('items').update(patch).eq('id', id)
  if (error) fail('修改失败：' + error.message)
  return { id: Number(id), message: '修改成功' }
}

async function deleteItem(id) {
  const { error } = await supabase.from('items').delete().eq('id', id)
  if (error) fail('删除失败：' + error.message)
  return { message: '已删除' }
}

// ---------- 个人中心 ----------
async function myFavorites() {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const { data: favs } = await supabase.from('favorites').select('look_id').eq('user_id', u).order('id', { ascending: false })
  const ids = (favs || []).map((f) => f.look_id)
  if (!ids.length) return { list: [] }
  const { data } = await supabase.from('looks').select('*, author:users(username)').in('id', ids).order('id', { ascending: false })
  const fc = await favCounts(ids)
  const list = (data || []).map((r) => ({ ...r, author_name: authorName(r), fav_count: fc[r.id] || 0, created_at: fmtDate(r.created_at) }))
  return { list }
}

async function mySubmissions() {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const [{ data: looks }, { data: items }] = await Promise.all([
    supabase.from('looks').select('*, author:users(username)').eq('author_id', u).order('id', { ascending: false }),
    supabase.from('items').select('*, author:users(username)').eq('submitted_by', u).order('id', { ascending: false })
  ])
  return {
    looks: (looks || []).map((r) => ({ ...r, author_name: authorName(r) })),
    items: (items || []).map((r) => ({ ...r, author_name: authorName(r) }))
  }
}

async function myOverview() {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const [fav, looks, items, comments] = await Promise.all([
    supabase.from('favorites').select('id', { count: 'exact', head: true }).eq('user_id', u),
    supabase.from('looks').select('id', { count: 'exact', head: true }).eq('author_id', u),
    supabase.from('items').select('id', { count: 'exact', head: true }).eq('submitted_by', u),
    supabase.from('comments').select('id', { count: 'exact', head: true }).eq('user_id', u)
  ])
  return { favorites: fav.count || 0, looks: looks.count || 0, items: items.count || 0, comments: comments.count || 0 }
}

// ---------- 自由搭配 ----------
const outfitKinds = ['top_id', 'bottom_id', 'outer_id', 'shoes_id', 'accessory_id', 'bag_id', 'audio_id']

async function wardrobe(params = {}) {
  let q = supabase.from('wardrobe_items').select('*')
  if (params.category) q = q.eq('category', params.category)
  if (params.scene) q = q.or(`scene.eq.${params.scene},scene.eq.通用`)
  if (params.season) q = q.or(`season.eq.${params.season},season.eq.四季,season.ilike.%${params.season}%`)
  q = q.order('kind', { ascending: true }).order('id', { ascending: true })
  const { data, error } = await q
  if (error) fail('加载衣橱失败：' + error.message)
  return { list: (data || []).map(applyWardrobeFix) }
}

async function outfitsList(params = {}) {
  const page = Math.max(1, Number(params.page) || 1)
  const pageSize = Math.min(50, Math.max(1, Number(params.pageSize) || 12))
  let q = supabase.from('outfits').select('*, author:users(username)', { count: 'exact' }).eq('is_public', 1)
  if (params.scene) q = q.eq('scene', params.scene)
  q = q.order('id', { ascending: false }).range((page - 1) * pageSize, (page - 1) * pageSize + pageSize - 1)
  const { data, count, error } = await q
  if (error) fail('加载搭配失败：' + error.message)
  const list = (data || []).map((r) => ({ ...r, author_name: r.author?.username || '社区精选', created_at: fmtDate(r.created_at) }))
  return { list, total: count || 0, page, pageSize }
}

async function myOutfits() {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const { data, error } = await supabase.from('outfits').select('*, author:users(username)').eq('user_id', u).order('id', { ascending: false })
  if (error) fail('加载搭配失败：' + error.message)
  return { list: (data || []).map((r) => ({ ...r, author_name: r.author?.username || '社区精选', created_at: fmtDate(r.created_at) })) }
}

async function createOutfit(body = {}) {
  const u = await uid()
  if (!u) fail('请先登录', 401)
  const row = {
    user_id: u,
    title: String(body.title || '').trim().slice(0, 60) || '我的一日搭配',
    scene: String(body.scene || '').trim().slice(0, 20) || '日常',
    season: String(body.season || '').trim().slice(0, 20) || '四季',
    note: String(body.note || '').trim().slice(0, 300),
    is_public: body.is_public === false ? 0 : 1,
    top_id: null, bottom_id: null, outer_id: null, shoes_id: null, accessory_id: null, bag_id: null, audio_id: null
  }
  for (const field of outfitKinds) {
    const raw = body[field]
    row[field] = raw === undefined || raw === null || raw === '' ? null : Number(raw)
  }
  if (!row.top_id && !row.bottom_id) fail('至少选一件上衣或下装')
  const { data, error } = await supabase.from('outfits').insert(row).select().single()
  if (error) fail('保存失败：' + error.message)
  return { id: data.id, message: row.is_public ? '搭配已保存到广场' : '搭配已保存到我的衣橱' }
}

async function deleteOutfit(id) {
  const { error } = await supabase.from('outfits').delete().eq('id', id)
  if (error) fail('删除失败：' + error.message)
  return { message: '已删除' }
}

async function likeOutfit(id) {
  const { error } = await supabase.rpc('like_outfit', { target_id: Number(id) })
  if (error) fail('点赞失败：' + error.message)
  return { message: '点赞成功' }
}

// ---------- 管理员 ----------
async function adminOverview() {
  const [users, looks, items, comments, pendingL, pendingI] = await Promise.all([
    supabase.from('users').select('id', { count: 'exact', head: true }),
    supabase.from('looks').select('id', { count: 'exact', head: true }),
    supabase.from('items').select('id', { count: 'exact', head: true }),
    supabase.from('comments').select('id', { count: 'exact', head: true }),
    supabase.from('looks').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('items').select('id', { count: 'exact', head: true }).eq('status', 'pending')
  ])
  return {
    users: users.count || 0, looks: looks.count || 0, items: items.count || 0,
    comments: comments.count || 0, pendingLooks: pendingL.count || 0, pendingItems: pendingI.count || 0
  }
}

async function adminLooks(params = {}) {
  const status = params.status || 'approved'
  let q = supabase.from('looks').select('*, author:users(username)')
  if (status !== 'all') q = q.eq('status', status)
  q = q.order('id', { ascending: false })
  const { data, error } = await q
  if (error) fail('加载失败：' + error.message)
  return { list: (data || []).map((r) => ({ ...r, author_name: authorName(r) })) }
}

async function adminItems(params = {}) {
  const status = params.status || 'approved'
  let q = supabase.from('items').select('*, author:users(username)')
  if (status !== 'all') q = q.eq('status', status)
  q = q.order('id', { ascending: false })
  const { data, error } = await q
  if (error) fail('加载失败：' + error.message)
  return { list: (data || []).map((r) => ({ ...r, author_name: authorName(r) })) }
}

async function adminSetStatus(type, id, body = {}) {
  const status = String(body.status || '').trim()
  if (!['approved', 'rejected', 'pending'].includes(status)) fail('状态不合法')
  const table = type === 'items' ? 'items' : 'looks'
  const { error } = await supabase.from(table).update({ status }).eq('id', id)
  if (error) fail('更新失败：' + error.message)
  return { message: '状态已更新' }
}

// ---------- 路由分发 ----------
async function dispatch(method, path, params, body) {
  const clean = (path || '').replace(/^\//, '').replace(/\/$/, '')
  const seg = clean.split('/')
  const m = method.toUpperCase()

  if (m === 'GET') {
    if (clean === 'stats') return stats()
    if (clean === 'looks') return looksList(params)
    if (clean === 'items') return itemsList(params)
    if (clean === 'wardrobe') return wardrobe(params)
    if (clean === 'outfits') return outfitsList(params)
    if (clean === 'me/favorites') return myFavorites()
    if (clean === 'me/submissions') return mySubmissions()
    if (clean === 'me/overview') return myOverview()
    if (clean === 'me/outfits') return myOutfits()
    if (clean === 'admin/overview') return adminOverview()
    if (clean === 'admin/looks') return adminLooks(params)
    if (clean === 'admin/items') return adminItems(params)
    if (seg[0] === 'looks' && seg.length === 2) return lookDetail(seg[1])
    if (seg[0] === 'looks' && seg.length === 3 && seg[2] === 'comments') {
      const { data, error } = await supabase.from('comments').select('*, u:users(username)').eq('look_id', seg[1]).eq('status', 'approved').order('id', { ascending: false })
      if (error) fail('加载留言失败：' + error.message)
      return { list: (data || []).map((c) => ({ id: c.id, username: c.u?.username || '', content: c.content, created_at: fmtDate(c.created_at) })) }
    }
    if (seg[0] === 'items' && seg.length === 2) return itemDetail(seg[1])
    if (seg[0] === 'outfits' && seg.length === 2) {
      const { data, error } = await supabase.from('outfits').select('*, author:users(username)').eq('id', seg[1]).maybeSingle()
      if (error) fail('加载搭配失败：' + error.message)
      if (!data) fail('搭配不存在', 404)
      return { ...data, author_name: data.author?.username || '社区精选', created_at: fmtDate(data.created_at) }
    }
  }

  if (m === 'POST') {
    if (clean === 'looks') return createLook(body)
    if (clean === 'items') return createItem(body)
    if (clean === 'outfits') return createOutfit(body)
    if (seg[0] === 'looks' && seg.length === 3 && seg[2] === 'favorite') return toggleFavorite(seg[1])
    if (seg[0] === 'looks' && seg.length === 3 && seg[2] === 'comments') return addComment(seg[1], body)
    if (seg[0] === 'outfits' && seg.length === 3 && seg[2] === 'like') return likeOutfit(seg[1])
  }

  if (m === 'PUT') {
    if (seg[0] === 'looks' && seg.length === 2) return updateLook(seg[1], body)
    if (seg[0] === 'items' && seg.length === 2) return updateItem(seg[1], body)
  }

  if (m === 'PATCH') {
    if (seg[0] === 'admin' && seg.length === 4 && seg[2] === 'status') return adminSetStatus(seg[1], seg[3], body)
  }

  if (m === 'DELETE') {
    if (seg[0] === 'looks' && seg.length === 2) return deleteLook(seg[1])
    if (seg[0] === 'items' && seg.length === 2) return deleteItem(seg[1])
    if (seg[0] === 'outfits' && seg.length === 2) return deleteOutfit(seg[1])
    if (seg[0] === 'admin' && seg.length === 3 && seg[1] === 'comments') {
      const { error } = await supabase.from('comments').delete().eq('id', seg[2])
      if (error) fail('删除失败：' + error.message)
      return { message: '已删除' }
    }
  }

  fail('接口不存在', 404)
}

const api = {
  get: (path, opts = {}) => dispatch('GET', path, opts.params, opts.body),
  post: (path, body, opts = {}) => dispatch('POST', path, opts.params, body),
  put: (path, body, opts = {}) => dispatch('PUT', path, opts.params, body),
  patch: (path, body, opts = {}) => dispatch('PATCH', path, opts.params, body),
  delete: (path, opts = {}) => dispatch('DELETE', path, opts.params, opts.body)
}

export default api
