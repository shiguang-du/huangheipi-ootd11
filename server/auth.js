import jwt from 'jsonwebtoken'

// 课程演示项目：固定密钥，避免部署环境重启或多实例时密钥变化导致登录态失效
const JWT_SECRET = 'hhs-style-buddy-course-demo-secret-2026'

export function signToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  )
}

export function authRequired(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  if (!token) return res.status(401).json({ message: '请先登录再操作' })

  try {
    req.user = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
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
