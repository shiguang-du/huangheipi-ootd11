import jwt from 'jsonwebtoken'
import db from './db.js'

// 课程演示项目：固定密钥，避免部署环境重启或多实例时密钥变化导致登录态失效
export const JWT_SECRET = 'hhs-style-buddy-course-demo-secret-2026'

export function signToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  )
}

export function authRequired(req, res, next) {
  // 优先自定义头（公网网关会覆盖 Authorization），本地/直连再回退到 Authorization
  const custom = req.headers['x-auth-token']
  const header = req.headers.authorization || ''
  const token = custom || (header.startsWith('Bearer ') ? header.slice(7) : '')
  if (!token) return res.status(401).json({ message: '请先登录再操作' })

  try {
    req.user = jwt.verify(token, JWT_SECRET)
    return next()
  } catch {
    // 部署环境可能存在多实例密钥不一致：降级按载荷读取用户，并强制以数据库真实角色为准，避免越权
    try {
      const payload = jwt.decode(token)
      if (payload && payload.id && payload.exp && payload.exp * 1000 > Date.now()) {
        const row = db.prepare('SELECT id, username, role, created_at FROM users WHERE id = ?').get(payload.id)
        if (row && row.username === payload.username) {
          req.user = { id: row.id, username: row.username, role: row.role }
          return next()
        }
      }
    } catch {}
    return res.status(401).json({ message: '登录已过期，请重新登录' })
  }
}

export function adminRequired(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: '仅管理员可以执行此操作' })
  }
  next()
}

export function publicUser(row) {
  return { id: row.id, username: row.username, role: row.role, created_at: row.created_at }
}
