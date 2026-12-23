// ============================================================
// 小预算变美计划 · 统一后端 API 网关（Supabase Edge Function）
// ------------------------------------------------------------
// 所有业务数据的增删改查都在这里完成，前端不再直连数据库。
// 网关在服务端用「调用者的 JWT」创建数据库客户端并注入请求头，
// 由数据库 RLS 保证行级权限（公开只读 / 本人可写 / 管理员全权），
// 网关自身再做一层身份与归属校验作为纵深防御。
// 这样不依赖 service_role，也避免新版密钥体系下 service_role
// 无法绕过 RLS 的问题。
//
// 部署：supabase functions deploy api --no-verify-jwt
//   （关闭网关层 JWT 校验，让公开读请求也能进入；鉴权在本文件内完成）
// ============================================================

import { createClient } from "jsr:@supabase/supabase-js@2"

type Ctx = { admin: any; uid: string | null; role: string | null }

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  "Access-Control-Max-Age": "86400",
}

const json = (body: any, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" },
  })

class ApiError extends Error {
  status: number
  constructor(message: string, status = 400) {
    super(message)
    this.status = status
  }
}
const fail = (message: string, status = 400): never => {
  throw new ApiError(message, status)
}

// ---------- 衣橱统一映射（唯一数据入口在此套用，前端不再覆盖） ----------
const wardrobeFix: Record<number, { name: string; color_name: string; color_hex: string }> = {
  1: { name: "燕麦针织开衫", color_name: "燕麦色", color_hex: "#b9a68c" },
  2: { name: "宝蓝色连帽卫衣", color_name: "宝蓝色", color_hex: "#2743c8" },
  3: { name: "焦糖棕针织衫", color_name: "焦糖棕", color_hex: "#8a6b4a" },
  4: { name: "白色宽松衬衫", color_name: "白色", color_hex: "#e6ddcc" },
  5: { name: "酒红条纹针织衫", color_name: "酒红色", color_hex: "#9c3b42" },
  6: { name: "姜黄针织背心", color_name: "姜黄色", color_hex: "#c49a2c" },
  7: { name: "灰色短袖T恤", color_name: "灰色", color_hex: "#6f6a62" },
  8: { name: "卡其条纹衬衫", color_name: "卡其色", color_hex: "#8a6242" },
  9: { name: "深蓝直筒长裤", color_name: "深蓝色", color_hex: "#2b3a6b" },
  10: { name: "卡其工装长裤", color_name: "卡其色", color_hex: "#8a7d63" },
  11: { name: "灰色百褶半裙", color_name: "灰色", color_hex: "#8a8a8a" },
  12: { name: "浅蓝直筒牛仔", color_name: "浅蓝色", color_hex: "#9ab4c8" },
  13: { name: "米白休闲短裤", color_name: "米白色", color_hex: "#cfc5b5" },
  14: { name: "卡其休闲长裤", color_name: "卡其色", color_hex: "#8a7d63" },
  15: { name: "浅蓝牛仔外套", color_name: "浅蓝色", color_hex: "#7d9db8" },
  16: { name: "驼色呢子大衣", color_name: "驼色", color_hex: "#a8875e" },
  17: { name: "深蓝印花衬衫", color_name: "深蓝色", color_hex: "#2f3d7a" },
  18: { name: "米白防晒衬衫", color_name: "米白色", color_hex: "#eae0ce" },
  19: { name: "薄荷绿帆布鞋", color_name: "薄荷绿", color_hex: "#a8c8bd" },
  20: { name: "黑色帆布板鞋", color_name: "黑色", color_hex: "#2e2e2e" },
  21: { name: "棕色短靴", color_name: "棕色", color_hex: "#8a6242" },
  22: { name: "浅绿系带帆布鞋", color_name: "薄荷绿", color_hex: "#a8c8bd" },
  23: { name: "银色水钻耳钉", color_name: "银色", color_hex: "#d8d8dc" },
  24: { name: "金色细项链", color_name: "金色", color_hex: "#c9a24a" },
  25: { name: "银色细项链", color_name: "银色", color_hex: "#d0d0d0" },
  26: { name: "深绿棒球帽", color_name: "深绿色", color_hex: "#2f4a35" },
  27: { name: "编织草帽", color_name: "浅棕色", color_hex: "#b5895a" },
  28: { name: "彩色发夹套装", color_name: "彩色", color_hex: "#e0a0b0" },
  29: { name: "黑色帆布托特包", color_name: "黑色", color_hex: "#242424" },
  30: { name: "牛皮纸托特包", color_name: "浅棕色", color_hex: "#b09068" },
  31: { name: "黑色双肩包", color_name: "黑色", color_hex: "#2b2b2b" },
  32: { name: "白色半入耳耳机", color_name: "白色", color_hex: "#e5e5e5" },
  33: { name: "黑色头戴耳机", color_name: "黑色", color_hex: "#2b2b2b" },
  34: { name: "金色层叠项链", color_name: "金色", color_hex: "#cbb27a" },
}
const applyWardrobeFix = (item: any) => {
  const fix = wardrobeFix[Number(item?.id)]
  return fix ? { ...item, ...fix } : item
}

// ---------- 工具 ----------
function hexColor(value: any) {
  const s = String(value ?? "").trim().slice(0, 20)
  return /^#?[0-9a-fA-F]{6}$/.test(s.replace("#", "")) ? `#${s.replace("#", "").toLowerCase()}` : ""
}
function fmtDate(s: any) {
  if (!s) return ""
  const d = new Date(s)
  if (Number.isNaN(d.getTime())) return s
  const p = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
const authorName = (row: any) => row.author?.username || "社区精选"

const requireUser = (ctx: Ctx) => {
  if (!ctx.uid) fail("请先登录", 401)
  return ctx.uid!
}
const requireAdmin = (ctx: Ctx) => {
  requireUser(ctx)
  if (ctx.role !== "admin") fail("需要管理员权限", 403)
}
const isOwnerOrAdmin = (ctx: Ctx, ownerId: string | null | undefined) =>
  !!ctx.uid && (ctx.role === "admin" || (!!ownerId && ownerId === ctx.uid))

async function favCounts(ctx: Ctx, ids: number[]) {
  if (!ids || !ids.length) return {} as Record<number, number>
  const { data, error } = await ctx.admin.rpc("fav_counts", { p_ids: ids })
  if (error) return {} as Record<number, number>
  const m: Record<number, number> = {}
  for (const row of data || []) m[row.look_id] = row.fav_count
  return m
}

// ---------- 首页统计 ----------
async function stats(ctx: Ctx) {
  const [looks, items, wardrobe, outfits] = await Promise.all([
    ctx.admin.from("looks").select("id", { count: "exact", head: true }).eq("status", "approved"),
    ctx.admin.from("items").select("id", { count: "exact", head: true }).eq("status", "approved"),
    ctx.admin.from("wardrobe_items").select("id", { count: "exact", head: true }),
    ctx.admin.from("outfits").select("id", { count: "exact", head: true }).eq("is_public", 1).eq("status", "approved"),
  ])
  return { looks: looks.count || 0, items: items.count || 0, wardrobe: wardrobe.count || 0, outfits: outfits.count || 0, scenes: [] }
}

// ---------- 搭配方案 ----------
async function looksList(ctx: Ctx, params: any = {}) {
  const page = Math.max(1, Number(params.page) || 1)
  const pageSize = Math.min(50, Math.max(1, Number(params.pageSize) || 9))
  let q = ctx.admin.from("looks").select("*, author:users(username)", { count: "exact" }).eq("status", "approved")
  if (params.q) {
    const kw = String(params.q).replace(/[%(),]/g, "")
    if (kw) q = q.or(`title.ilike.%${kw}%,scene.ilike.%${kw}%,colors.ilike.%${kw}%,outfit.ilike.%${kw}%`)
  }
  if (params.scene) q = q.eq("scene", params.scene)
  if (params.season) {
    const s = String(params.season).replace(/[%(),]/g, "")
    if (s) q = q.or(`season.eq.${s},season.eq.四季,season.ilike.%${s}%`)
  }
  if (params.budget) q = q.lte("budget", Number(params.budget))
  const col = params.sort === "hot" ? "likes" : "id"
  q = q.order(col, { ascending: false }).range((page - 1) * pageSize, (page - 1) * pageSize + pageSize - 1)
  const { data, count, error } = await q
  if (error) fail("加载方案失败：" + error.message)
  const rows = data || []
  const fc = await favCounts(ctx, rows.map((r: any) => r.id))
  const list = rows.map((r: any) => ({ ...r, author_name: authorName(r), fav_count: fc[r.id] || 0, created_at: fmtDate(r.created_at) }))
  return { list, total: count || 0, page, pageSize }
}

async function lookDetail(ctx: Ctx, id: any) {
  const { data, error } = await ctx.admin.from("looks").select("*, author:users(username)").eq("id", id).maybeSingle()
  if (error) fail("加载方案失败：" + error.message)
  if (!data) fail("方案不存在", 404)
  // 未通过审核的方案（pending / rejected）对他人不可见，仅作者与管理员可访问
  if (data.status !== "approved" && !isOwnerOrAdmin(ctx, data.author_id)) fail("方案不存在", 404)
  const fc = await favCounts(ctx, [Number(id)])
  const { data: comments, error: cErr } = await ctx.admin
    .from("comments").select("*, u:users(username, avatar, role)").eq("look_id", id).eq("status", "approved").order("id", { ascending: false })
  if (cErr) fail("加载留言失败：" + cErr.message)
  const commentList = (comments || []).map((c: any) => ({ id: c.id, user_id: c.user_id, username: c.u?.username || "", avatar: c.u?.avatar || "", role: c.u?.role || "", content: c.content, created_at: fmtDate(c.created_at) }))
  return { ...data, author_name: authorName(data), fav_count: fc[Number(id)] || 0, comments: commentList, created_at: fmtDate(data.created_at) }
}

async function createLook(ctx: Ctx, body: any = {}) {
  const u = requireUser(ctx)
  const row = {
    title: String(body.title || "").trim().slice(0, 1000),
    scene: String(body.scene || "").trim().slice(0, 300),
    season: String(body.season || "").trim().slice(0, 300),
    budget: Math.max(0, Number(body.budget) || 0),
    colors: String(body.colors || "").trim().slice(0, 300),
    outfit: String(body.outfit || "").trim().slice(0, 2000),
    makeup: String(body.makeup || "").trim().slice(0, 300),
    lip: String(body.lip || "").trim().slice(0, 300),
    accessories: String(body.accessories || "").trim().slice(0, 300),
    reason: String(body.reason || "").trim().slice(0, 1000),
    avoid: String(body.avoid || "").trim().slice(0, 1000),
    cover: String(body.cover || "gradient-1").trim().slice(0, 40),
    author_id: u,
    status: "pending",
  }
  for (const k of ["title", "scene", "season", "colors", "outfit", "reason", "avoid"]) if (!(row as any)[k]) fail(`请填写${k}`)
  const { data, error } = await ctx.admin.from("looks").insert(row).select().single()
  if (error) fail("发布失败：" + error.message)
  return { id: data.id, status: "pending", message: "已提交审核，通过后将出现在搭配方案" }
}

async function updateLook(ctx: Ctx, id: any, body: any = {}) {
  const u = requireUser(ctx)
  const { data: cur } = await ctx.admin.from("looks").select("author_id").eq("id", id).maybeSingle()
  if (!cur) fail("方案不存在", 404)
  if (!isOwnerOrAdmin(ctx, cur.author_id)) fail("只能修改自己的方案", 403)
  const allowed = ["title", "scene", "season", "budget", "colors", "outfit", "makeup", "lip", "accessories", "reason", "avoid", "cover"]
  const patch: any = {}
  for (const k of allowed) {
    if (body[k] !== undefined) patch[k] = k === "budget" ? Math.max(0, Number(body[k]) || 0) : String(body[k] ?? "").trim()
  }
  if (ctx.role === "admin" && body.status) patch.status = String(body.status).trim()
  if (!Object.keys(patch).length) return { id: Number(id), message: "修改成功" }
  const { error } = await ctx.admin.from("looks").update(patch).eq("id", id)
  if (error) fail("修改失败：" + error.message)
  return { id: Number(id), message: "修改成功" }
}

async function deleteLook(ctx: Ctx, id: any) {
  requireUser(ctx)
  const { data: cur } = await ctx.admin.from("looks").select("author_id").eq("id", id).maybeSingle()
  if (!cur) fail("方案不存在", 404)
  if (!isOwnerOrAdmin(ctx, cur.author_id)) fail("只能删除自己的方案", 403)
  const { error } = await ctx.admin.from("looks").delete().eq("id", id)
  if (error) fail("删除失败：" + error.message)
  return { message: "已删除" }
}

async function toggleFavorite(ctx: Ctx, lookId: any) {
  const u = requireUser(ctx)
  const { data: existing } = await ctx.admin.from("favorites").select("id").eq("user_id", u).eq("look_id", lookId).maybeSingle()
  if (existing) {
    const { error } = await ctx.admin.from("favorites").delete().eq("user_id", u).eq("look_id", lookId)
    if (error) fail("取消收藏失败：" + error.message)
    return { favorited: false }
  }
  const { error } = await ctx.admin.from("favorites").insert({ user_id: u, look_id: Number(lookId) })
  if (error) fail("收藏失败：" + error.message)
  return { favorited: true }
}

async function addComment(ctx: Ctx, lookId: any, body: any = {}) {
  const u = requireUser(ctx)
  const content = String(body.content || "").trim()
  if (content.length < 2) fail("评论至少写 2 个字")
  const { data, error } = await ctx.admin
    .from("comments").insert({ look_id: Number(lookId), user_id: u, content: content.slice(0, 200), status: "approved" }).select().single()
  if (error) fail("评论失败：" + error.message)
  return { id: data.id, message: "评论成功" }
}

// ---------- 平价好物 ----------
async function itemsList(ctx: Ctx, params: any = {}) {
  const page = Math.max(1, Number(params.page) || 1)
  const pageSize = Math.min(50, Math.max(1, Number(params.pageSize) || 9))
  let q = ctx.admin.from("items").select("*, author:users(username)", { count: "exact" }).eq("status", "approved")
  if (params.q) {
    const kw = String(params.q).replace(/[%(),]/g, "")
    if (kw) q = q.or(`name.ilike.%${kw}%,reason.ilike.%${kw}%,category.ilike.%${kw}%`)
  }
  if (params.category) q = q.eq("category", params.category)
  if (params.scene) q = q.or(`scene.eq.${params.scene},scene.eq.通用`)
  if (params.budget) q = q.lte("price_min", Number(params.budget))
  q = q.order("id", { ascending: false }).range((page - 1) * pageSize, (page - 1) * pageSize + pageSize - 1)
  const { data, count, error } = await q
  if (error) fail("加载好物失败：" + error.message)
  const list = (data || []).map((r: any) => ({ ...r, author_name: authorName(r), created_at: fmtDate(r.created_at) }))
  return { list, total: count || 0, page, pageSize }
}

async function itemDetail(ctx: Ctx, id: any) {
  const { data, error } = await ctx.admin.from("items").select("*, author:users(username)").eq("id", id).maybeSingle()
  if (error) fail("加载好物失败：" + error.message)
  if (!data) fail("好物不存在", 404)
  const { data: likedArr } = await ctx.admin.rpc("liked_ids", { p_type: "item" })
  const likedSet = new Set((likedArr || []).map((x: any) => Number(x)))
  return { ...data, author_name: authorName(data), liked_by_me: likedSet.has(Number(data.id)), created_at: fmtDate(data.created_at) }
}

async function createItem(ctx: Ctx, body: any = {}) {
  const u = requireUser(ctx)
  const row = {
    name: String(body.name || "").trim().slice(0, 500),
    category: String(body.category || "").trim().slice(0, 300),
    price_min: Math.max(0, Number(body.price_min) || 0),
    price_max: Math.max(Number(body.price_min) || 0, Number(body.price_max) || 0),
    scene: String(body.scene || "").trim().slice(0, 300),
    season: String(body.season || "").trim().slice(0, 300),
    reason: String(body.reason || "").trim().slice(0, 1000),
    avoid: String(body.avoid || "").trim().slice(0, 1000),
    color_hex: hexColor(body.color_hex),
    color_name: String(body.color_name || "").trim().slice(0, 20),
    submitted_by: u,
    // 新提交的好物需管理员审核通过后才会出现在平价好物列表、才能被点赞
    status: "pending",
  }
  if (!row.name || !row.category) fail("请填写名称与分类")
  const { data, error } = await ctx.admin.from("items").insert(row).select().single()
  if (error) fail("发布失败：" + error.message)
  return { id: data.id, status: "pending", message: "好物已提交审核，通过后将出现在平价好物" }
}

async function updateItem(ctx: Ctx, id: any, body: any = {}) {
  requireUser(ctx)
  const { data: cur } = await ctx.admin.from("items").select("submitted_by").eq("id", id).maybeSingle()
  if (!cur) fail("好物不存在", 404)
  if (!isOwnerOrAdmin(ctx, cur.submitted_by)) fail("只能修改自己发布的好物", 403)
  const allowed = ["name", "category", "price_min", "price_max", "scene", "season", "reason", "avoid", "color_name"]
  const patch: any = {}
  for (const k of allowed) {
    if (body[k] !== undefined) patch[k] = k === "price_min" || k === "price_max" ? Math.max(0, Number(body[k]) || 0) : String(body[k] ?? "").trim()
  }
  if (body.color_hex !== undefined) patch.color_hex = hexColor(body.color_hex)
  if (ctx.role === "admin" && body.status) patch.status = String(body.status).trim()
  if (!Object.keys(patch).length) return { id: Number(id), message: "修改成功" }
  const { error } = await ctx.admin.from("items").update(patch).eq("id", id)
  if (error) fail("修改失败：" + error.message)
  return { id: Number(id), message: "修改成功" }
}

async function deleteItem(ctx: Ctx, id: any) {
  requireUser(ctx)
  const { data: cur } = await ctx.admin.from("items").select("submitted_by").eq("id", id).maybeSingle()
  if (!cur) fail("好物不存在", 404)
  if (!isOwnerOrAdmin(ctx, cur.submitted_by)) fail("只能删除自己发布的好物", 403)
  const { error } = await ctx.admin.from("items").delete().eq("id", id)
  if (error) fail("删除失败：" + error.message)
  return { message: "已删除" }
}

// ---------- 个人中心 ----------
async function myFavorites(ctx: Ctx) {
  const u = requireUser(ctx)
  const { data: favs } = await ctx.admin.from("favorites").select("look_id").eq("user_id", u).order("id", { ascending: false })
  const ids = (favs || []).map((f: any) => f.look_id)
  if (!ids.length) return { list: [] }
  const { data } = await ctx.admin.from("looks").select("*, author:users(username)").in("id", ids).order("id", { ascending: false })
  const fc = await favCounts(ctx, ids)
  const list = (data || []).map((r: any) => ({ ...r, author_name: authorName(r), fav_count: fc[r.id] || 0, created_at: fmtDate(r.created_at) }))
  return { list }
}

async function mySubmissions(ctx: Ctx) {
  const u = requireUser(ctx)
  const [{ data: looks }, { data: items }] = await Promise.all([
    ctx.admin.from("looks").select("*, author:users(username)").eq("author_id", u).order("id", { ascending: false }),
    ctx.admin.from("items").select("*, author:users(username)").eq("submitted_by", u).order("id", { ascending: false }),
  ])
  return {
    looks: (looks || []).map((r: any) => ({ ...r, author_name: authorName(r) })),
    items: (items || []).map((r: any) => ({ ...r, author_name: authorName(r) })),
  }
}

async function myOverview(ctx: Ctx) {
  const u = requireUser(ctx)
  const [fav, looks, items, comments] = await Promise.all([
    ctx.admin.from("favorites").select("id", { count: "exact", head: true }).eq("user_id", u),
    ctx.admin.from("looks").select("id", { count: "exact", head: true }).eq("author_id", u),
    ctx.admin.from("items").select("id", { count: "exact", head: true }).eq("submitted_by", u),
    ctx.admin.from("comments").select("id", { count: "exact", head: true }).eq("user_id", u),
  ])
  return { favorites: fav.count || 0, looks: looks.count || 0, items: items.count || 0, comments: comments.count || 0 }
}

async function myProfile(ctx: Ctx) {
  const u = requireUser(ctx)
  const { data } = await ctx.admin.from("users").select("id, username, role, avatar").eq("id", u).maybeSingle()
  if (!data) fail("资料不存在", 404)
  return data
}

async function updateMyProfile(ctx: Ctx, body: any = {}) {
  const u = requireUser(ctx)
  const { data: cur } = await ctx.admin.from("users").select("username, avatar").eq("id", u).maybeSingle()
  if (!cur) fail("资料不存在", 404)
  const patch: any = {}
  // 用户名（可单独改；带正则 + 重名校验）
  if (body.username !== undefined) {
    const uname = String(body.username || "").trim()
    if (!/^[\w\u4e00-\u9fa5]{2,16}$/.test(uname)) fail("用户名需为 2-16 位中文、字母、数字或下划线")
    const { data: dup } = await ctx.admin.from("users").select("id").eq("username", uname).neq("id", u).maybeSingle()
    if (dup) fail("这个用户名已经有人用了")
    patch.username = uname
  }
  // 头像：仅普通用户可传照片（前端 canvas 压缩后的 data URL）；管理员头像固定为 logo，忽略 avatar
  if (ctx.role !== "admin" && body.avatar !== undefined) {
    const avatar = String(body.avatar || "").trim()
    if (avatar) {
      if (!/^data:image\/(png|jpe?g|webp);base64,/.test(avatar)) fail("头像需为图片文件")
      if (avatar.length > 250000) fail("头像过大，请换一张小一点的图片")
      patch.avatar = avatar
    } else {
      patch.avatar = null
    }
  }
  if (!Object.keys(patch).length) return cur
  const { data, error } = await ctx.admin.from("users").update(patch).eq("id", u).select().maybeSingle()
  if (error) fail("修改失败，请稍后再试")
  return data
}

// ---------- 自由搭配 ----------
const outfitKinds = ["top_id", "bottom_id", "outer_id", "shoes_id", "accessory_id", "bag_id", "audio_id"]

async function wardrobe(ctx: Ctx, params: any = {}) {
  let q = ctx.admin.from("wardrobe_items").select("*")
  if (params.category) q = q.eq("category", params.category)
  if (params.scene) q = q.or(`scene.eq.${params.scene},scene.eq.通用`)
  if (params.season) q = q.or(`season.eq.${params.season},season.eq.四季,season.ilike.%${params.season}%`)
  q = q.order("kind", { ascending: true }).order("id", { ascending: true })
  const { data, error } = await q
  if (error) fail("加载衣橱失败：" + error.message)
  return { list: (data || []).map(applyWardrobeFix) }
}

async function outfitsList(ctx: Ctx, params: any = {}) {
  const page = Math.max(1, Number(params.page) || 1)
  const pageSize = Math.min(50, Math.max(1, Number(params.pageSize) || 12))
  let q = ctx.admin.from("outfits").select("*, author:users(username, avatar, role)", { count: "exact" }).eq("is_public", 1).eq("status", "approved")
  if (params.scene) q = q.eq("scene", params.scene)
  q = q.order("id", { ascending: false }).range((page - 1) * pageSize, (page - 1) * pageSize + pageSize - 1)
  const { data, count, error } = await q
  if (error) fail("加载搭配失败：" + error.message)
  const { data: likedArr } = await ctx.admin.rpc("liked_ids", { p_type: "outfit" })
  const likedSet = new Set((likedArr || []).map((x: any) => Number(x)))
  const list = (data || []).map((r: any) => ({ ...r, author_name: r.author?.username || "社区精选", author_avatar: r.author?.avatar || "", author_role: r.author?.role || "", liked_by_me: likedSet.has(Number(r.id)), created_at: fmtDate(r.created_at) }))
  return { list, total: count || 0, page, pageSize }
}

async function myOutfits(ctx: Ctx) {
  const u = requireUser(ctx)
  const { data, error } = await ctx.admin.from("outfits").select("*, author:users(username, avatar, role)").eq("user_id", u).order("id", { ascending: false })
  if (error) fail("加载搭配失败：" + error.message)
  const { data: likedArr } = await ctx.admin.rpc("liked_ids", { p_type: "outfit" })
  const likedSet = new Set((likedArr || []).map((x: any) => Number(x)))
  return { list: (data || []).map((r: any) => ({ ...r, author_name: r.author?.username || "社区精选", author_avatar: r.author?.avatar || "", author_role: r.author?.role || "", liked_by_me: likedSet.has(Number(r.id)), created_at: fmtDate(r.created_at) })) }
}

async function createOutfit(ctx: Ctx, body: any = {}) {
  const u = requireUser(ctx)
  const row: any = {
    user_id: u,
    title: String(body.title || "").trim().slice(0, 60) || "我的一日搭配",
    scene: String(body.scene || "").trim().slice(0, 20) || "日常",
    season: String(body.season || "").trim().slice(0, 20) || "四季",
    note: String(body.note || "").trim().slice(0, 300),
    is_public: body.is_public === false ? 0 : 1,
    // 公开搭配需管理员审核通过后才进入广场；私有搭配直接生效
    status: body.is_public === false ? "approved" : "pending",
  }
  for (const field of outfitKinds) {
    const raw = body[field]
    row[field] = raw === undefined || raw === null || raw === "" ? null : Number(raw)
  }
  if (!row.top_id && !row.bottom_id) fail("至少选一件上衣或下装")
  const { data, error } = await ctx.admin.from("outfits").insert(row).select().single()
  if (error) fail("保存失败：" + error.message)
  return {
    id: data.id,
    status: row.status,
    message: row.is_public ? "搭配已提交审核，通过后将出现在搭配广场" : "搭配已保存到我的衣橱",
  }
}

async function deleteOutfit(ctx: Ctx, id: any) {
  requireUser(ctx)
  const { data: cur } = await ctx.admin.from("outfits").select("user_id").eq("id", id).maybeSingle()
  if (!cur) fail("搭配不存在", 404)
  if (!isOwnerOrAdmin(ctx, cur.user_id)) fail("只能删除自己的搭配", 403)
  const { error } = await ctx.admin.from("outfits").delete().eq("id", id)
  if (error) fail("删除失败：" + error.message)
  return { message: "已删除" }
}

async function resubmitOutfit(ctx: Ctx, id: any) {
  const u = requireUser(ctx)
  const { data: cur } = await ctx.admin.from("outfits").select("user_id").eq("id", id).maybeSingle()
  if (!cur) fail("搭配不存在", 404)
  if (!isOwnerOrAdmin(ctx, cur.user_id)) fail("只能重新提交自己的搭配", 403)
  const { error } = await ctx.admin.from("outfits")
    .update({ is_public: 1, status: "pending" })
    .eq("id", id)
  if (error) fail("提交失败：" + error.message)
  return { message: "已重新提交审核" }
}

async function likeOutfit(ctx: Ctx, id: any) {
  requireUser(ctx)
  const { data, error } = await ctx.admin.rpc("like_outfit", { p_target_id: Number(id) })
  if (error) fail("点赞失败：" + error.message)
  return { liked: !!data, message: data ? "点赞成功" : "已取消点赞" }
}

async function likeItem(ctx: Ctx, id: any) {
  requireUser(ctx)
  const { data, error } = await ctx.admin.rpc("like_item", { p_target_id: Number(id) })
  if (error) fail("点赞失败：" + error.message)
  return { liked: !!data, message: data ? "点赞成功" : "已取消点赞" }
}

// ---------- 自由搭配评论（无需审核，直接可见；管理员可另行删除） ----------
async function outfitComments(ctx: Ctx, id: any) {
  const { data: comments, error } = await ctx.admin
    .from("comments").select("*, u:users(username, avatar, role)").eq("outfit_id", id).eq("status", "approved").order("id", { ascending: false })
  if (error) fail("加载评论失败：" + error.message)
  return { list: (comments || []).map((c: any) => ({ id: c.id, user_id: c.user_id, username: c.u?.username || "", avatar: c.u?.avatar || "", role: c.u?.role || "", content: c.content, created_at: fmtDate(c.created_at) })) }
}

async function addOutfitComment(ctx: Ctx, id: any, body: any = {}) {
  const u = requireUser(ctx)
  const content = String(body.content || "").trim()
  if (content.length < 2) fail("评论至少写 2 个字")
  const { error } = await ctx.admin
    .from("comments").insert({ outfit_id: Number(id), user_id: u, content: content.slice(0, 200), status: "approved" })
  if (error) fail("评论失败：" + error.message)
  return { message: "评论成功" }
}

// 删评论：本人可删自己的，管理员可删任意（第三方 403）。搭配方案与自由搭配通用。
async function deleteCommentAny(ctx: Ctx, id: any) {
  requireUser(ctx)
  const { data: cur } = await ctx.admin.from("comments").select("user_id").eq("id", id).maybeSingle()
  if (!cur) fail("评论不存在", 404)
  if (!isOwnerOrAdmin(ctx, cur.user_id)) fail("只能删除自己的评论", 403)
  const { error } = await ctx.admin.from("comments").delete().eq("id", id)
  if (error) fail("删除失败：" + error.message)
  return { message: "已删除" }
}

// ---------- 管理员 ----------
async function adminOverview(ctx: Ctx) {
  requireAdmin(ctx)
  const [users, looks, items, comments, pendingL, pendingI, pendingO] = await Promise.all([
    ctx.admin.from("users").select("id", { count: "exact", head: true }),
    ctx.admin.from("looks").select("id", { count: "exact", head: true }),
    ctx.admin.from("items").select("id", { count: "exact", head: true }),
    ctx.admin.from("comments").select("id", { count: "exact", head: true }),
    ctx.admin.from("looks").select("id", { count: "exact", head: true }).eq("status", "pending"),
    ctx.admin.from("items").select("id", { count: "exact", head: true }).eq("status", "pending"),
    ctx.admin.from("outfits").select("id", { count: "exact", head: true }).eq("status", "pending"),
  ])
  return {
    users: users.count || 0, looks: looks.count || 0, items: items.count || 0,
    comments: comments.count || 0, pendingLooks: pendingL.count || 0, pendingItems: pendingI.count || 0,
    pendingOutfits: pendingO.count || 0,
  }
}

async function adminLooks(ctx: Ctx, params: any = {}) {
  requireAdmin(ctx)
  const status = params.status || "approved"
  let q = ctx.admin.from("looks").select("*, author:users(username)")
  if (status !== "all") q = q.eq("status", status)
  q = q.order("id", { ascending: false })
  const { data, error } = await q
  if (error) fail("加载失败：" + error.message)
  return { list: (data || []).map((r: any) => ({ ...r, author_name: authorName(r) })) }
}

async function adminItems(ctx: Ctx, params: any = {}) {
  requireAdmin(ctx)
  const status = params.status || "approved"
  let q = ctx.admin.from("items").select("*, author:users(username)")
  if (status !== "all") q = q.eq("status", status)
  q = q.order("id", { ascending: false })
  const { data, error } = await q
  if (error) fail("加载失败：" + error.message)
  return { list: (data || []).map((r: any) => ({ ...r, author_name: authorName(r) })) }
}

async function adminOutfits(ctx: Ctx, params: any = {}) {
  requireAdmin(ctx)
  const status = params.status || "pending"
  let q = ctx.admin.from("outfits").select("*, author:users(username)")
  if (status !== "all") q = q.eq("status", status)
  q = q.order("id", { ascending: false })
  const { data, error } = await q
  if (error) fail("加载失败：" + error.message)
  return {
    list: (data || []).map((r: any) => ({
      ...r,
      author_name: r.author?.username || "社区精选",
      created_at: fmtDate(r.created_at),
    })),
  }
}

async function adminSetStatus(ctx: Ctx, type: string, id: any, body: any = {}) {
  requireAdmin(ctx)
  const status = String(body.status || "").trim()
  if (!["approved", "rejected", "pending"].includes(status)) fail("状态不合法")
  const table = type === "items" ? "items" : type === "outfits" ? "outfits" : "looks"
  const { error } = await ctx.admin.from(table).update({ status }).eq("id", id)
  if (error) fail("更新失败：" + error.message)
  return { message: "状态已更新" }
}

// ---------- 用户管理（管理员手动封禁/解封，非系统自动评判） ----------
async function adminUsers(ctx: Ctx) {
  requireAdmin(ctx)
  const { data, error } = await ctx.admin
    .from("users").select("id, username, role, banned, created_at")
    .order("created_at", { ascending: false })
  if (error) fail("加载用户失败：" + error.message)
  return { list: (data || []).map((r: any) => ({ ...r, created_at: fmtDate(r.created_at) })) }
}

async function adminBanUser(ctx: Ctx, id: any, body: any = {}) {
  requireAdmin(ctx)
  const banned = !!body.banned
  if (id === ctx.uid) fail("不能封禁自己", 400)
  const { data: target } = await ctx.admin.from("users").select("role").eq("id", id).maybeSingle()
  if (!target) fail("用户不存在", 404)
  if (target.role === "admin") fail("不能封禁管理员账号", 400)
  const { error } = await ctx.admin.from("users").update({ banned }).eq("id", id)
  if (error) fail("操作失败：" + error.message)
  return { message: banned ? "已封禁该用户" : "已解封该用户" }
}

// ---------- 路由分发 ----------
async function dispatch(ctx: Ctx, method: string, path: string, params: any, body: any) {
  const clean = (path || "").replace(/^\//, "").replace(/\/$/, "")
  const seg = clean.split("/")
  const m = method.toUpperCase()

  if (m === "GET") {
    if (clean === "stats") return stats(ctx)
    if (clean === "looks") return looksList(ctx, params)
    if (clean === "items") return itemsList(ctx, params)
    if (clean === "wardrobe") return wardrobe(ctx, params)
    if (clean === "outfits") return outfitsList(ctx, params)
    if (clean === "me/favorites") return myFavorites(ctx)
    if (clean === "me/submissions") return mySubmissions(ctx)
    if (clean === "me/overview") return myOverview(ctx)
    if (clean === "me/profile") return myProfile(ctx)
    if (clean === "me/outfits") return myOutfits(ctx)
    if (clean === "admin/overview") return adminOverview(ctx)
    if (clean === "admin/users") return adminUsers(ctx)
    if (clean === "admin/looks") return adminLooks(ctx, params)
    if (clean === "admin/items") return adminItems(ctx, params)
    if (clean === "admin/outfits") return adminOutfits(ctx, params)
    if (seg[0] === "looks" && seg.length === 2) return lookDetail(ctx, seg[1])
    if (seg[0] === "looks" && seg.length === 3 && seg[2] === "comments") {
      const { data, error } = await ctx.admin.from("comments").select("*, u:users(username, avatar, role)").eq("look_id", seg[1]).eq("status", "approved").order("id", { ascending: false })
      if (error) fail("加载留言失败：" + error.message)
      return { list: (data || []).map((c: any) => ({ id: c.id, user_id: c.user_id, username: c.u?.username || "", avatar: c.u?.avatar || "", role: c.u?.role || "", content: c.content, created_at: fmtDate(c.created_at) })) }
    }
    if (seg[0] === "items" && seg.length === 2) return itemDetail(ctx, seg[1])
    if (seg[0] === "outfits" && seg.length === 2) {
      const { data, error } = await ctx.admin.from("outfits").select("*, author:users(username)").eq("id", seg[1]).maybeSingle()
      if (error) fail("加载搭配失败：" + error.message)
      if (!data) fail("搭配不存在", 404)
      return { ...data, author_name: data.author?.username || "社区精选", created_at: fmtDate(data.created_at) }
    }
    if (seg[0] === "outfits" && seg.length === 3 && seg[2] === "comments") return outfitComments(ctx, seg[1])
  }

  if (m === "POST") {
    if (clean === "looks") return createLook(ctx, body)
    if (clean === "items") return createItem(ctx, body)
    if (clean === "outfits") return createOutfit(ctx, body)
    if (seg[0] === "looks" && seg.length === 3 && seg[2] === "favorite") return toggleFavorite(ctx, seg[1])
    if (seg[0] === "looks" && seg.length === 3 && seg[2] === "comments") return addComment(ctx, seg[1], body)
    if (seg[0] === "outfits" && seg.length === 3 && seg[2] === "like") return likeOutfit(ctx, seg[1])
    if (seg[0] === "outfits" && seg.length === 3 && seg[2] === "comments") return addOutfitComment(ctx, seg[1], body)
    if (seg[0] === "items" && seg.length === 3 && seg[2] === "like") return likeItem(ctx, seg[1])
  }

  if (m === "PUT") {
    if (clean === "me/profile") return updateMyProfile(ctx, body)
    if (seg[0] === "looks" && seg.length === 2) return updateLook(ctx, seg[1], body)
    if (seg[0] === "items" && seg.length === 2) return updateItem(ctx, seg[1], body)
    if (seg[0] === "outfits" && seg.length === 3 && seg[2] === "resubmit") return resubmitOutfit(ctx, seg[1])
  }

  if (m === "PATCH") {
    if (seg[0] === "admin" && seg.length === 4 && seg[3] === "status") return adminSetStatus(ctx, seg[1], seg[2], body)
    if (seg[0] === "admin" && seg.length === 4 && seg[1] === "users" && seg[3] === "ban") return adminBanUser(ctx, seg[2], body)
  }

  if (m === "DELETE") {
    if (seg[0] === "comments" && seg.length === 2) return deleteCommentAny(ctx, seg[1])
    if (seg[0] === "looks" && seg.length === 2) return deleteLook(ctx, seg[1])
    if (seg[0] === "items" && seg.length === 2) return deleteItem(ctx, seg[1])
    if (seg[0] === "outfits" && seg.length === 2) return deleteOutfit(ctx, seg[1])
    if (seg[0] === "admin" && seg.length === 3 && seg[1] === "comments") {
      requireAdmin(ctx)
      const { error } = await ctx.admin.from("comments").delete().eq("id", seg[2])
      if (error) fail("删除失败：" + error.message)
      return { message: "已删除" }
    }
  }

  fail("接口不存在", 404)
}

// ---------- 入口 ----------
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders })

  try {
    const url = new URL(req.url)
    let method = req.method
    // Supabase 托管环境下 req.url 形如 /functions/v1/api/stats，需剥离网关前缀
    let pathname = url.pathname
    const marker = "/functions/v1/api"
    const mi = pathname.indexOf(marker)
    if (mi >= 0) pathname = pathname.slice(mi + marker.length)
    else {
      const ai = pathname.indexOf("/api")
      if (ai >= 0) pathname = pathname.slice(ai + 4)
    }
    pathname = pathname.replace(/^\/+/, "")
    // 兼容 /<METHOD>/<path> 前缀（供不支持自定义方法的场景）
    const first = pathname.split("/")[0]?.toUpperCase()
    if (["GET", "POST", "PUT", "PATCH", "DELETE"].includes(first) && pathname.split("/").length > 1) {
      method = first
      pathname = pathname.split("/").slice(1).join("/")
    }

    const params: Record<string, string> = {}
    url.searchParams.forEach((v, k) => { params[k] = v })
    let body: any = {}
    if (!["GET", "DELETE"].includes(method)) {
      try { body = await req.json() } catch { body = {} }
    }

    const authHeader = req.headers.get("Authorization") || ""
    const token = authHeader.replace(/^Bearer\s+/i, "").trim()

    // 用调用者 JWT 在服务端创建数据库客户端：RLS 据此放行公开数据 /
    // 本人内容 / 管理员内容。JWT 无效时退化为匿名（仅公开只读）。
    const url0 = Deno.env.get("SUPABASE_URL")!
    const key = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || ""
    const options: any = { auth: { autoRefreshToken: false, persistSession: false } }
    if (token) options.global = { headers: { Authorization: `Bearer ${token}` } }
    const admin = createClient(url0, key, options)

    // 解析用户身份（verify_jwt 关闭时由本网关用 getUser 校验 JWT）
    let uid: string | null = null
    let role: string | null = null
    if (token) {
      const { data: userData } = await admin.auth.getUser(token)
      uid = userData?.user?.id || null
      if (uid) {
        const { data: profile } = await admin.from("users").select("role, banned").eq("id", uid).maybeSingle()
        role = profile?.role || null
        // 封号拦截：账号被管理员封禁后，任何带该身份的请求都直接拒绝（封号为人工操作，非系统自动评判）
        if (profile?.banned) fail("账号已被封禁，如有疑问请联系管理员", 403)
      }
    }

    const result = await dispatch({ admin, uid, role }, method, pathname, params, body)
    return json(result)
  } catch (e: any) {
    const status = e instanceof ApiError ? e.status : 500
    const message = status === 500 ? "服务器内部错误" : e.message
    if (status === 500) console.error("[api]", e)
    return json({ message, status }, status)
  }
})
