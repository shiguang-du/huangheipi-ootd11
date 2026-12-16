import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import bcrypt from 'bcryptjs'
import db from './db.js'
import { signToken, authRequired, adminRequired, publicUser } from './auth.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = Number(process.env.PORT || 3000)

app.use(cors())
app.use(express.json({ limit: '1mb' }))

const lookSelect = `
  SELECT l.*, u.username AS author_name,
         (SELECT COUNT(*) FROM favorites f WHERE f.look_id = l.id) AS fav_count
  FROM looks l JOIN users u ON u.id = l.author_id
`

const itemSelect = `
  SELECT i.*, u.username AS author_name
  FROM items i JOIN users u ON u.id = i.submitted_by
`

const outfitSelect = `
  SELECT o.*, u.username AS author_name,
         t.name AS top_name, t.color_hex AS top_color,
         bt.name AS bottom_name, bt.color_hex AS bottom_color,
         ow.name AS outer_name, ow.color_hex AS outer_color,
         sh.name AS shoes_name, sh.color_hex AS shoes_color,
         ac.name AS accessory_name, ac.color_hex AS accessory_color,
         bg.name AS bag_name, bg.color_hex AS bag_color,
         au.name AS audio_name, au.color_hex AS audio_color
  FROM outfits o JOIN users u ON u.id = o.user_id
  LEFT JOIN wardrobe_items t ON t.id = o.top_id
  LEFT JOIN wardrobe_items bt ON bt.id = o.bottom_id
  LEFT JOIN wardrobe_items ow ON ow.id = o.outer_id
  LEFT JOIN wardrobe_items sh ON sh.id = o.shoes_id
  LEFT JOIN wardrobe_items ac ON ac.id = o.accessory_id
  LEFT JOIN wardrobe_items bg ON bg.id = o.bag_id
  LEFT JOIN wardrobe_items au ON au.id = o.audio_id
`

const outfitKinds = [
  ['top_id', 'top'], ['bottom_id', 'bottom'], ['outer_id', 'outer'],
  ['shoes_id', 'shoes'], ['accessory_id', 'accessory'],
  ['bag_id', 'bag'], ['audio_id', 'audio']
]

const text = (value, max = 1000) => String(value ?? '').trim().slice(0, max)
const hexColor = (value) => {
  const s = text(value, 20)
  return /^#?[0-9a-fA-F]{6}$/.test(s.replace('#', '')) ? `#${s.replace('#', '').toLowerCase()}` : ''
}
const number = (value, fallback = 0) => {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}
const fail = (res, message, code = 400) => res.status(code).json({ message })

function pagination(query) {
  const page = Math.max(1, number(query.page, 1))
  const pageSize = Math.min(50, Math.max(1, number(query.pageSize, 9)))
  return { page, pageSize, offset: (page - 1) * pageSize }
}

function canEdit(req, row) {
  return req.user.role === 'admin' || row.author_id === req.user.id
}

function lookInput(body, partial = false) {
  const fields = ['title', 'scene', 'season', 'colors', 'outfit', 'makeup', 'lip', 'accessories', 'reason', 'avoid']
  const data = {}
  for (const key of fields) {
    if (!partial || body[key] !== undefined) data[key] = text(body[key], key === 'outfit' ? 2000 : 300)
  }
  if (!partial || body.budget !== undefined) data.budget = Math.max(0, number(body.budget, 0))
  if (!partial || body.cover !== undefined) data.cover = text(body.cover || 'gradient-1', 40)
  return data
}

function itemInput(body, partial = false) {
  const fields = ['name', 'category', 'scene', 'season', 'reason', 'avoid']
  const data = {}
  for (const key of fields) {
    if (!partial || body[key] !== undefined) data[key] = text(body[key], 500)
  }
  if (!partial || body.price_min !== undefined) data.price_min = Math.max(0, number(body.price_min, 0))
  if (!partial || body.price_max !== undefined) data.price_max = Math.max(data.price_min || 0, number(body.price_max, 0))
  if (!partial || body.color_name !== undefined) data.color_name = text(body.color_name, 20)
  if (!partial || body.color_hex !== undefined) data.color_hex = hexColor(body.color_hex)
  return data
}

function update(table, id, data, allowed) {
  const keys = Object.keys(data).filter((key) => allowed.includes(key))
  if (!keys.length) return null
  const sets = keys.map((key) => `${key} = ?`).join(', ')
  db.prepare(`UPDATE ${table} SET ${sets} WHERE id = ?`).run(...keys.map((key) => data[key]), id)
  return db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(id)
}

// ---------- 公共接口 ----------

app.get('/api/health', (req, res) => {
  res.json({ ok: true, ver: 'auth-header-v3', time: new Date().toISOString() })
})

app.get('/api/stats', (req, res) => {
  const looks = db.prepare("SELECT COUNT(*) AS c FROM looks WHERE status = 'approved'").get().c
  const items = db.prepare("SELECT COUNT(*) AS c FROM items WHERE status = 'approved'").get().c
  const wardrobe = db.prepare('SELECT COUNT(*) AS c FROM wardrobe_items').get().c
  const outfits = db.prepare("SELECT COUNT(*) AS c FROM outfits WHERE is_public = 1").get().c
  const scenes = db.prepare("SELECT scene, COUNT(*) AS c FROM looks WHERE status = 'approved' GROUP BY scene").all()
  res.json({ looks, items, wardrobe, outfits, scenes })
})

// ---------- 认证 ----------

app.post('/api/auth/register', (req, res) => {
  const username = text(req.body.username, 32)
  const password = String(req.body.password || '')
  if (!/^[\w\u4e00-\u9fa5]{2,16}$/.test(username)) return fail(res, '用户名需为 2-16 位中文、字母、数字或下划线')
  if (password.length < 6 || password.length > 72) return fail(res, '密码需为 6-72 位')

  const exists = db.prepare('SELECT id FROM users WHERE username = ?').get(username)
  if (exists) return fail(res, '这个用户名已经有人用了，换一个试试')

  const info = db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)')
    .run(username, bcrypt.hashSync(password, 10))
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid)
  res.status(201).json({ token: signToken(user), user: publicUser(user) })
})

app.post('/api/auth/login', (req, res) => {
  const username = text(req.body.username, 32)
  const password = String(req.body.password || '')
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username)
  if (!user || !bcrypt.compareSync(password, user.password_hash)) return fail(res, '用户名或密码不对', 401)
  res.json({ token: signToken(user), user: publicUser(user) })
})

app.get('/api/auth/me', authRequired, (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id)
  if (!user) return fail(res, '账号不存在', 401)
  res.json({ user: publicUser(user) })
})

app.put('/api/auth/me', authRequired, (req, res) => {
  const username = text(req.body.username, 32)
  if (!/^[\w\u4e00-\u9fa5]{2,16}$/.test(username)) return fail(res, '用户名需为 2-16 位中文、字母、数字或下划线')
  const exists = db.prepare('SELECT id FROM users WHERE username = ? AND id != ?').get(username, req.user.id)
  if (exists) return fail(res, '这个用户名已经有人用了')
  db.prepare('UPDATE users SET username = ? WHERE id = ?').run(username, req.user.id)
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id)
  res.json({ user: publicUser(user), token: signToken(user) })
})

// ---------- 搭配方案 ----------

app.get('/api/looks', (req, res) => {
  const { page, pageSize, offset } = pagination(req.query)
  const q = text(req.query.q, 60)
  const scene = text(req.query.scene, 20)
  const season = text(req.query.season, 20)
  const budget = req.query.budget ? number(req.query.budget, 0) : null
  const sort = req.query.sort === 'hot' ? 'hot' : 'new'

  const where = ["l.status = 'approved'"]
  const params = []

  if (q) {
    where.push('(l.title LIKE ? OR l.scene LIKE ? OR l.colors LIKE ? OR l.outfit LIKE ?)')
    const kw = `%${q}%`
    params.push(kw, kw, kw, kw)
  }
  if (scene) { where.push('l.scene = ?'); params.push(scene) }
  if (season) { where.push("(l.season = ? OR l.season = '四季' OR l.season LIKE ?)"); params.push(season, `%${season}%`) }
  if (budget !== null) { where.push('l.budget <= ?'); params.push(budget) }

  const clause = where.join(' AND ')
  const total = db.prepare(`SELECT COUNT(*) AS c FROM looks l WHERE ${clause}`).get(...params).c
  const order = sort === 'hot' ? 'l.likes DESC, l.id DESC' : 'l.id DESC'
  const list = db.prepare(`${lookSelect} WHERE ${clause} ORDER BY ${order} LIMIT ? OFFSET ?`)
    .all(...params, pageSize, offset)

  res.json({ list, total, page, pageSize })
})

app.get('/api/looks/:id', (req, res) => {
  const id = number(req.params.id)
  const row = db.prepare(`${lookSelect} WHERE l.id = ?`).get(id)
  if (!row) return fail(res, '方案不存在', 404)
  const privileged = req.user && (req.user.id === row.author_id || req.user.role === 'admin')
  if (row.status !== 'approved' && !privileged) return fail(res, '方案不存在', 404)

  const comments = db.prepare(`
    SELECT c.id, c.content, c.created_at, u.username
    FROM comments c JOIN users u ON u.id = c.user_id
    WHERE c.look_id = ? AND c.status = 'approved' ORDER BY c.id DESC
  `).all(id)
  res.json({ ...row, comments })
})

app.post('/api/looks', authRequired, (req, res) => {
  const data = lookInput(req.body)
  const required = ['title', 'scene', 'season', 'colors', 'outfit', 'reason', 'avoid']
  for (const key of required) if (!data[key]) return fail(res, `请填写${key}`)
  // 按用户要求：投稿后直接发布，不走人工审核
  const status = 'approved'
  const info = db.prepare(`
    INSERT INTO looks (title, scene, season, budget, colors, outfit, makeup, lip, accessories, reason, avoid, cover, author_id, status)
    VALUES (@title, @scene, @season, @budget, @colors, @outfit, @makeup, @lip, @accessories, @reason, @avoid, @cover, @author_id, @status)
  `).run({ ...data, author_id: req.user.id, status })
  res.status(201).json({ id: Number(info.lastInsertRowid), status, message: '发布成功' })
})

app.put('/api/looks/:id', authRequired, (req, res) => {
  const id = number(req.params.id)
  const row = db.prepare('SELECT * FROM looks WHERE id = ?').get(id)
  if (!row) return fail(res, '方案不存在', 404)
  if (!canEdit(req, row)) return fail(res, '只能修改自己发布的方案', 403)

  const data = lookInput(req.body, true)
  if (req.user.role === 'admin' && req.body.status) data.status = text(req.body.status, 20)
  const updated = update('looks', id, data, [...Object.keys(lookInput({}, true)), 'status'])
  res.json({ id, ...updated, message: '修改成功' })
})

app.delete('/api/looks/:id', authRequired, (req, res) => {
  const id = number(req.params.id)
  const row = db.prepare('SELECT * FROM looks WHERE id = ?').get(id)
  if (!row) return fail(res, '方案不存在', 404)
  if (!canEdit(req, row)) return fail(res, '只能删除自己发布的方案', 403)
  db.prepare('DELETE FROM looks WHERE id = ?').run(id)
  res.json({ message: '已删除' })
})

app.post('/api/looks/:id/favorite', authRequired, (req, res) => {
  const id = number(req.params.id)
  const row = db.prepare("SELECT id FROM looks WHERE id = ? AND status = 'approved'").get(id)
  if (!row) return fail(res, '方案不存在', 404)

  const action = db.transaction(() => {
    const deleted = db.prepare('DELETE FROM favorites WHERE user_id = ? AND look_id = ?').run(req.user.id, id)
    if (deleted.changes === 0) {
      db.prepare('INSERT INTO favorites (user_id, look_id) VALUES (?, ?)').run(req.user.id, id)
      return true
    }
    return false
  })
  res.json({ favorited: action() })
})

app.get('/api/looks/:id/comments', (req, res) => {
  const list = db.prepare(`
    SELECT c.id, c.content, c.created_at, u.username
    FROM comments c JOIN users u ON u.id = c.user_id
    WHERE c.look_id = ? AND c.status = 'approved' ORDER BY c.id DESC
  `).all(number(req.params.id))
  res.json({ list })
})

app.post('/api/looks/:id/comments', authRequired, (req, res) => {
  const lookId = number(req.params.id)
  const look = db.prepare("SELECT id FROM looks WHERE id = ? AND status = 'approved'").get(lookId)
  if (!look) return fail(res, '方案不存在', 404)
  const content = text(req.body.content, 200)
  if (content.length < 2) return fail(res, '评论至少写 2 个字')
  const info = db.prepare('INSERT INTO comments (look_id, user_id, content) VALUES (?, ?, ?)')
    .run(lookId, req.user.id, content)
  res.status(201).json({ id: Number(info.lastInsertRowid), message: '评论成功' })
})

app.delete('/api/comments/:id', authRequired, (req, res) => {
  const id = number(req.params.id)
  const row = db.prepare('SELECT * FROM comments WHERE id = ?').get(id)
  if (!row) return fail(res, '评论不存在', 404)
  if (req.user.role !== 'admin' && row.user_id !== req.user.id) return fail(res, '只能删除自己的评论', 403)
  db.prepare('DELETE FROM comments WHERE id = ?').run(id)
  res.json({ message: '已删除' })
})

// ---------- 平价好物 ----------

app.get('/api/items', (req, res) => {
  const { page, pageSize, offset } = pagination(req.query)
  const q = text(req.query.q, 60)
  const category = text(req.query.category, 20)
  const scene = text(req.query.scene, 20)
  const budget = req.query.budget ? number(req.query.budget, 0) : null

  const where = ["i.status = 'approved'"]
  const params = []
  if (q) {
    where.push('(i.name LIKE ? OR i.reason LIKE ? OR i.category LIKE ?)')
    const kw = `%${q}%`
    params.push(kw, kw, kw)
  }
  if (category) { where.push('i.category = ?'); params.push(category) }
  if (scene) { where.push('(i.scene = ? OR i.scene = "通用")'); params.push(scene) }
  if (budget !== null) { where.push('i.price_min <= ?'); params.push(budget) }

  const clause = where.join(' AND ')
  const total = db.prepare(`SELECT COUNT(*) AS c FROM items i WHERE ${clause}`).get(...params).c
  const list = db.prepare(`${itemSelect} WHERE ${clause} ORDER BY i.id DESC LIMIT ? OFFSET ?`)
    .all(...params, pageSize, offset)
  res.json({ list, total, page, pageSize })
})

app.get('/api/items/:id', (req, res) => {
  const row = db.prepare(`${itemSelect} WHERE i.id = ?`).get(number(req.params.id))
  if (!row) return fail(res, '好物不存在', 404)
  res.json(row)
})

app.post('/api/items', authRequired, (req, res) => {
  const data = itemInput(req.body)
  if (!data.name || !data.category) return fail(res, '请填写名称与分类')
  // 按用户要求：投稿后直接发布，不走人工审核
  const status = 'approved'
  const info = db.prepare(`
    INSERT INTO items (name, category, price_min, price_max, scene, season, reason, avoid, color_hex, color_name, submitted_by, status)
    VALUES (@name, @category, @price_min, @price_max, @scene, @season, @reason, @avoid, @color_hex, @color_name, @submitted_by, @status)
  `).run({ ...data, submitted_by: req.user.id, status })
  res.status(201).json({ id: Number(info.lastInsertRowid), status, message: '发布成功' })
})

app.put('/api/items/:id', authRequired, (req, res) => {
  const id = number(req.params.id)
  const row = db.prepare('SELECT * FROM items WHERE id = ?').get(id)
  if (!row) return fail(res, '好物不存在', 404)
  const owner = req.user.role === 'admin' || row.submitted_by === req.user.id
  if (!owner) return fail(res, '只能修改自己提交的好物', 403)
  const data = itemInput(req.body, true)
  if (req.user.role === 'admin' && req.body.status) data.status = text(req.body.status, 20)
  const updated = update('items', id, data, [...Object.keys(itemInput({}, true)), 'status'])
  res.json({ id, ...updated, message: '修改成功' })
})

app.delete('/api/items/:id', authRequired, (req, res) => {
  const id = number(req.params.id)
  const row = db.prepare('SELECT * FROM items WHERE id = ?').get(id)
  if (!row) return fail(res, '好物不存在', 404)
  const owner = req.user.role === 'admin' || row.submitted_by === req.user.id
  if (!owner) return fail(res, '只能删除自己提交的好物', 403)
  db.prepare('DELETE FROM items WHERE id = ?').run(id)
  res.json({ message: '已删除' })
})

// ---------- 个人中心 ----------

app.get('/api/me/favorites', authRequired, (req, res) => {
  const list = db.prepare(`
    SELECT l.id, l.title, l.scene, l.budget, l.cover, l.status,
           (SELECT COUNT(*) FROM favorites f2 WHERE f2.look_id = l.id) AS fav_count
    FROM favorites f JOIN looks l ON l.id = f.look_id
    WHERE f.user_id = ? ORDER BY f.id DESC
  `).all(req.user.id)
  res.json({ list })
})

app.get('/api/me/submissions', authRequired, (req, res) => {
  const looks = db.prepare(`${lookSelect} WHERE l.author_id = ? ORDER BY l.id DESC`).all(req.user.id)
  const items = db.prepare(`${itemSelect} WHERE i.submitted_by = ? ORDER BY i.id DESC`).all(req.user.id)
  res.json({ looks, items })
})

app.get('/api/me/overview', authRequired, (req, res) => {
  const favorites = db.prepare('SELECT COUNT(*) AS c FROM favorites WHERE user_id = ?').get(req.user.id).c
  const looks = db.prepare('SELECT COUNT(*) AS c FROM looks WHERE author_id = ?').get(req.user.id).c
  const items = db.prepare('SELECT COUNT(*) AS c FROM items WHERE submitted_by = ?').get(req.user.id).c
  const comments = db.prepare('SELECT COUNT(*) AS c FROM comments WHERE user_id = ?').get(req.user.id).c
  res.json({ favorites, looks, items, comments })
})

// ---------- 自由搭配 ----------

app.get('/api/wardrobe', (req, res) => {
  const category = text(req.query.category, 20)
  const scene = text(req.query.scene, 20)
  const season = text(req.query.season, 20)
  const where = []
  const params = []
  if (category) { where.push('category = ?'); params.push(category) }
  if (scene) { where.push('(scene = ? OR scene = "通用")'); params.push(scene) }
  if (season) { where.push('(season = ? OR season = "四季" OR season LIKE ?)'); params.push(season, `%${season}%`) }
  const clause = where.length ? `WHERE ${where.join(' AND ')}` : ''
  const list = db.prepare(`SELECT * FROM wardrobe_items ${clause} ORDER BY kind, id`).all(...params)
  res.json({ list })
})

app.post('/api/outfits', authRequired, (req, res) => {
  const title = text(req.body.title, 60) || '我的一日搭配'
  const scene = text(req.body.scene, 20) || '日常'
  const season = text(req.body.season, 20) || '四季'
  const note = text(req.body.note, 300)
  const isPublic = req.body.is_public === false ? 0 : 1
  const pieces = {}

  for (const [field, kind] of outfitKinds) {
    const raw = req.body[field]
    if (raw === undefined || raw === null || raw === '') { pieces[field] = null; continue }
    const id = number(raw)
    const row = db.prepare('SELECT id FROM wardrobe_items WHERE id = ? AND kind = ?').get(id, kind)
    if (!row) return fail(res, `${kind} 单品不存在`)
    pieces[field] = id
  }
  if (!pieces.top_id && !pieces.bottom_id) return fail(res, '至少选一件上衣或下装')

  const info = db.prepare(`
    INSERT INTO outfits (user_id, title, scene, season, top_id, bottom_id, outer_id, shoes_id, accessory_id, bag_id, audio_id, note, is_public)
    VALUES (@user_id, @title, @scene, @season, @top_id, @bottom_id, @outer_id, @shoes_id, @accessory_id, @bag_id, @audio_id, @note, @is_public)
  `).run({ user_id: req.user.id, title, scene, season, ...pieces, note, is_public: isPublic })

  res.status(201).json({
    id: Number(info.lastInsertRowid),
    message: isPublic ? '搭配已保存到广场' : '搭配已保存到我的衣橱'
  })
})

app.get('/api/outfits', (req, res) => {
  const { page, pageSize, offset } = pagination(req.query)
  const scene = text(req.query.scene, 20)
  const where = ['o.is_public = 1']
  const params = []
  if (scene) { where.push('o.scene = ?'); params.push(scene) }
  const clause = where.join(' AND ')
  const total = db.prepare(`SELECT COUNT(*) AS c FROM outfits o WHERE ${clause}`).get(...params).c
  const list = db.prepare(`${outfitSelect} WHERE ${clause} ORDER BY o.id DESC LIMIT ? OFFSET ?`)
    .all(...params, pageSize, offset)
  res.json({ list, total, page, pageSize })
})

app.get('/api/me/outfits', authRequired, (req, res) => {
  const list = db.prepare(`${outfitSelect} WHERE o.user_id = ? ORDER BY o.id DESC`).all(req.user.id)
  res.json({ list })
})

app.get('/api/outfits/:id', (req, res) => {
  const row = db.prepare(`${outfitSelect} WHERE o.id = ?`).get(number(req.params.id))
  if (!row) return fail(res, '搭配不存在', 404)
  const privileged = req.user && (req.user.id === row.user_id || req.user.role === 'admin')
  if (!row.is_public && !privileged) return fail(res, '搭配不存在', 404)
  res.json(row)
})

app.delete('/api/outfits/:id', authRequired, (req, res) => {
  const row = db.prepare('SELECT * FROM outfits WHERE id = ?').get(number(req.params.id))
  if (!row) return fail(res, '搭配不存在', 404)
  if (req.user.role !== 'admin' && row.user_id !== req.user.id) return fail(res, '只能删除自己的搭配', 403)
  db.prepare('DELETE FROM outfits WHERE id = ?').run(row.id)
  res.json({ message: '已删除' })
})

app.post('/api/outfits/:id/like', authRequired, (req, res) => {
  const info = db.prepare('UPDATE outfits SET likes = likes + 1 WHERE id = ? AND is_public = 1')
    .run(number(req.params.id))
  if (!info.changes) return fail(res, '搭配不存在', 404)
  res.json({ message: '点赞成功' })
})

// ---------- 管理员 ----------

app.get('/api/admin/overview', authRequired, adminRequired, (req, res) => {
  const count = (sql) => db.prepare(sql).get().c
  res.json({
    users: count('SELECT COUNT(*) AS c FROM users'),
    looks: count('SELECT COUNT(*) AS c FROM looks'),
    items: count('SELECT COUNT(*) AS c FROM items'),
    pendingLooks: count("SELECT COUNT(*) AS c FROM looks WHERE status = 'pending'"),
    pendingItems: count("SELECT COUNT(*) AS c FROM items WHERE status = 'pending'"),
    comments: count('SELECT COUNT(*) AS c FROM comments')
  })
})

app.get('/api/admin/looks', authRequired, adminRequired, (req, res) => {
  const status = text(req.query.status, 20) || 'approved'
  const list = status === 'all'
    ? db.prepare(`${lookSelect} ORDER BY l.id DESC`).all()
    : db.prepare(`${lookSelect} WHERE l.status = ? ORDER BY l.id DESC`).all(status)
  res.json({ list })
})

app.get('/api/admin/items', authRequired, adminRequired, (req, res) => {
  const status = text(req.query.status, 20) || 'approved'
  const list = status === 'all'
    ? db.prepare(`${itemSelect} ORDER BY i.id DESC`).all()
    : db.prepare(`${itemSelect} WHERE i.status = ? ORDER BY i.id DESC`).all(status)
  res.json({ list })
})

app.patch('/api/admin/looks/:id/status', authRequired, adminRequired, (req, res) => {
  const status = text(req.body.status, 20)
  if (!['approved', 'rejected', 'pending'].includes(status)) return fail(res, '状态不合法')
  const info = db.prepare('UPDATE looks SET status = ? WHERE id = ?').run(status, number(req.params.id))
  if (!info.changes) return fail(res, '方案不存在', 404)
  res.json({ message: '状态已更新' })
})

app.patch('/api/admin/items/:id/status', authRequired, adminRequired, (req, res) => {
  const status = text(req.body.status, 20)
  if (!['approved', 'rejected', 'pending'].includes(status)) return fail(res, '状态不合法')
  const info = db.prepare('UPDATE items SET status = ? WHERE id = ?').run(status, number(req.params.id))
  if (!info.changes) return fail(res, '好物不存在', 404)
  res.json({ message: '状态已更新' })
})

app.delete('/api/admin/comments/:id', authRequired, adminRequired, (req, res) => {
  db.prepare('DELETE FROM comments WHERE id = ?').run(number(req.params.id))
  res.json({ message: '已删除' })
})

// ---------- 静态资源与兜底 ----------

const distDir = path.join(__dirname, '..', 'dist')
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { index: false }))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next()
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

app.use((req, res) => fail(res, '接口不存在', 404))
app.use((err, req, res, next) => {
  console.error(err)
  fail(res, '服务器开小差了，请稍后再试', 500)
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`服务器已启动: http://0.0.0.0:${PORT}`)
})
