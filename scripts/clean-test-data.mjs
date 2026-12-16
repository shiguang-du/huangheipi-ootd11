// 一次性清理脚本：删除冒烟测试遗留的 s<时间戳> 测试账号及其投稿数据
// 保留正式测试账号 student01 / admin01 和所有种子内容
import db from '../server/db.js'

// s<时间戳> 为旧脚本遗留，smoke_test 为现行冒烟测试账号，都属于可清理数据
const testUsers = db.prepare("SELECT id, username FROM users WHERE username GLOB 's[0-9]*' OR username = 'smoke_test'").all()
const ids = testUsers.map((u) => u.id)
console.log('匹配到的测试账号:', testUsers.map((u) => u.username).join(', '))

if (!ids.length) {
  console.log('没有需要清理的测试账号')
  process.exit(0)
}

const placeholders = ids.map(() => '?').join(',')
let removedItems = 0
let removedLooks = 0
let removedUsers = 0

db.transaction(() => {
  // 删除测试账号投稿的好物与搭配
  const items = db.prepare(`SELECT COUNT(*) AS c FROM items WHERE submitted_by IN (${placeholders})`).get(...ids).c
  const looks = db.prepare(`SELECT COUNT(*) AS c FROM looks WHERE author_id IN (${placeholders})`).get(...ids).c

  db.prepare(`DELETE FROM items WHERE submitted_by IN (${placeholders})`).run(...ids)
  db.prepare(`DELETE FROM looks WHERE author_id IN (${placeholders})`).run(...ids)
  // 清理这些账号产生的收藏、评论、搭配等关联数据
  db.prepare(`DELETE FROM favorites WHERE user_id IN (${placeholders})`).run(...ids)
  db.prepare(`DELETE FROM comments WHERE user_id IN (${placeholders})`).run(...ids)
  db.prepare(`DELETE FROM outfits WHERE user_id IN (${placeholders})`).run(...ids)
  const deletedUsers = db.prepare(`DELETE FROM users WHERE id IN (${placeholders})`).run(...ids)

  removedItems = items
  removedLooks = looks
  removedUsers = deletedUsers.changes
})()

const remaining = {
  users: db.prepare('SELECT COUNT(*) AS c FROM users').get().c,
  items: db.prepare('SELECT COUNT(*) AS c FROM items').get().c,
  looks: db.prepare('SELECT COUNT(*) AS c FROM looks').get().c
}

console.log(JSON.stringify({ removedTestUsers: removedUsers, removedItems, removedLooks, remaining }, null, 2))
