import initSqlJs from 'sql.js'
import bcrypt from 'bcryptjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, '..', 'data')
const dbFile = path.join(dataDir, 'app.db')

fs.mkdirSync(dataDir, { recursive: true })

const SQL = await initSqlJs({
  locateFile: (file) => path.join(__dirname, '..', 'node_modules', 'sql.js', 'dist', file)
})

const rawDb = fs.existsSync(dbFile)
  ? new SQL.Database(new Uint8Array(fs.readFileSync(dbFile)))
  : new SQL.Database()

let inTransaction = false

function save() {
  if (inTransaction) return
  const data = rawDb.export()
  fs.writeFileSync(dbFile, Buffer.from(data))
}

function bindValues(sql, args) {
  if (args.length === 1 && args[0] && typeof args[0] === 'object' && !Array.isArray(args[0])) {
    const source = args[0]
    const names = [...sql.matchAll(/@([\w]+)/g)].map((match) => match[1])
    return names.map((name) => source[name] ?? null)
  }
  return args.flat()
}

const db = {
  exec(sql) {
    rawDb.run(sql)
    save()
  },
  pragma(sql) {
    try { rawDb.run(`PRAGMA ${sql}`) } catch { /* WASM 环境不支持的编译指令直接跳过 */ }
  },
  prepare(sql) {
    return {
      get(...args) {
        const stmt = rawDb.prepare(sql)
        try {
          const values = bindValues(sql, args)
          if (values.length) stmt.bind(values)
          return stmt.step() ? stmt.getAsObject() : undefined
        } finally {
          stmt.free()
        }
      },
      all(...args) {
        const stmt = rawDb.prepare(sql)
        const rows = []
        try {
          const values = bindValues(sql, args)
          if (values.length) stmt.bind(values)
          while (stmt.step()) rows.push(stmt.getAsObject())
          return rows
        } finally {
          stmt.free()
        }
      },
      run(...args) {
        const stmt = rawDb.prepare(sql)
        try {
          const values = bindValues(sql, args)
          if (values.length) stmt.bind(values)
          stmt.step()
          const lastInsertRowid = rawDb.exec('SELECT last_insert_rowid() AS id')[0]?.values[0][0] ?? 0
          save()
          return { changes: rawDb.getRowsModified(), lastInsertRowid }
        } finally {
          stmt.free()
        }
      }
    }
  },
  transaction(fn) {
    return (...args) => {
      rawDb.run('BEGIN')
      inTransaction = true
      try {
        const result = fn(...args)
        rawDb.run('COMMIT')
        inTransaction = false
        save()
        return result
      } catch (error) {
        inTransaction = false
        rawDb.run('ROLLBACK')
        throw error
      }
    }
  }
}

db.pragma('foreign_keys = ON')

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS looks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    scene TEXT NOT NULL,
    season TEXT NOT NULL,
    budget INTEGER NOT NULL,
    colors TEXT NOT NULL,
    outfit TEXT NOT NULL,
    makeup TEXT NOT NULL,
    lip TEXT NOT NULL,
    accessories TEXT NOT NULL,
    reason TEXT NOT NULL,
    avoid TEXT NOT NULL,
    cover TEXT NOT NULL DEFAULT 'gradient-1',
    author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'approved',
    likes INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price_min INTEGER NOT NULL,
    price_max INTEGER NOT NULL,
    scene TEXT NOT NULL,
    season TEXT NOT NULL,
    reason TEXT NOT NULL,
    avoid TEXT NOT NULL,
    color_hex TEXT NOT NULL DEFAULT '',
    color_name TEXT NOT NULL DEFAULT '',
    submitted_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'approved',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    look_id INTEGER NOT NULL REFERENCES looks(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    UNIQUE (user_id, look_id)
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    look_id INTEGER NOT NULL REFERENCES looks(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'approved',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS wardrobe_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    color_name TEXT NOT NULL,
    color_hex TEXT NOT NULL,
    price INTEGER NOT NULL,
    scene TEXT NOT NULL,
    season TEXT NOT NULL,
    reason TEXT NOT NULL,
    avoid TEXT NOT NULL,
    art TEXT NOT NULL DEFAULT 'top-tee',
    kind TEXT NOT NULL DEFAULT 'top',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS outfits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    scene TEXT NOT NULL,
    season TEXT NOT NULL,
    top_id INTEGER REFERENCES wardrobe_items(id),
    bottom_id INTEGER REFERENCES wardrobe_items(id),
    outer_id INTEGER REFERENCES wardrobe_items(id),
    shoes_id INTEGER REFERENCES wardrobe_items(id),
    accessory_id INTEGER REFERENCES wardrobe_items(id),
    bag_id INTEGER REFERENCES wardrobe_items(id),
    audio_id INTEGER REFERENCES wardrobe_items(id),
    note TEXT NOT NULL DEFAULT '',
    is_public INTEGER NOT NULL DEFAULT 1,
    likes INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );

  CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
  CREATE INDEX IF NOT EXISTS idx_looks_status_scene ON looks(status, scene);
  CREATE INDEX IF NOT EXISTS idx_looks_budget ON looks(budget);
  CREATE INDEX IF NOT EXISTS idx_items_category ON items(category);
  CREATE INDEX IF NOT EXISTS idx_items_status ON items(status);
  CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id);
  CREATE INDEX IF NOT EXISTS idx_favorites_look ON favorites(look_id);
  CREATE INDEX IF NOT EXISTS idx_comments_look ON comments(look_id);
  CREATE INDEX IF NOT EXISTS idx_wardrobe_category ON wardrobe_items(category);
  CREATE INDEX IF NOT EXISTS idx_wardrobe_kind ON wardrobe_items(kind);
  CREATE INDEX IF NOT EXISTS idx_outfits_user ON outfits(user_id);
  CREATE INDEX IF NOT EXISTS idx_outfits_public ON outfits(is_public, id);
`)

// 平滑迁移：旧库 items 表若没有颜色列则补上，避免重建导致用户数据丢失
const itemColumns = rawDb.exec('PRAGMA table_info(items)')[0]?.values.map((row) => row[1]) || []
if (!itemColumns.includes('color_hex')) db.exec("ALTER TABLE items ADD COLUMN color_hex TEXT NOT NULL DEFAULT ''")
if (!itemColumns.includes('color_name')) db.exec("ALTER TABLE items ADD COLUMN color_name TEXT NOT NULL DEFAULT ''")

const looksSeed = [
  {
    title: '早八上课｜燕麦色针织 + 深蓝直筒裤',
    scene: '上课', season: '春秋', budget: 95,
    colors: '燕麦色 / 深蓝 / 奶油白', cover: 'gradient-1',
    outfit: '燕麦色圆领针织（¥45-70）\n深蓝高腰直筒裤（¥50-80，可淘基础款）\n白色帆布鞋（¥60左右）',
    makeup: '润色隔离或轻薄粉底（按肤质选自然色号）＋棕调眉笔轻轻补眉尾',
    lip: '豆沙红棕唇泥（¥30-50），日常不突兀',
    accessories: '银色小圆耳钉（¥10-20）＋黑色帆布包',
    reason: '燕麦色比冷灰更衬黄黑皮，深蓝下装稳重又不显沉；整体干净利落，早八赶课也不费力。',
    avoid: '避开荧光绿、冷调浅灰蓝，容易显脏；上衣别选太薄的软塌料，容易没精神。'
  },
  {
    title: '图书馆自习｜墨绿卫衣 + 卡其工装裤',
    scene: '上课', season: '春秋', budget: 110,
    colors: '墨绿 / 卡其 / 黑色', cover: 'gradient-2',
    outfit: '墨绿连帽卫衣（¥55-90）\n卡其工装裤（¥60-90）\n黑色板鞋（¥70左右）',
    makeup: '素颜霜或轻薄底妆（不追求厚遮瑕）＋透明睫毛膏',
    lip: '奶茶棕唇膏（¥25-40）',
    accessories: '黑框或细金属框眼镜（已有就戴）＋帆布托特包',
    reason: '墨绿低饱和不挑肤色，卡其比浅米色更友好；耐脏又舒服，自习一整天也自在。',
    avoid: '别选高饱和翠绿或大面积浅卡其，容易和黄调打架；卫衣领口太紧会显头大。'
  },
  {
    title: '周末食堂｜焦糖棕 T 恤 + 黑色半裙',
    scene: '日常', season: '夏', budget: 75,
    colors: '焦糖棕 / 黑 / 米白', cover: 'gradient-3',
    outfit: '焦糖棕基础 T 恤（¥25-45）\n黑色高腰 A 字半裙（¥40-60）\n米白帆布鞋（¥50-70）',
    makeup: '轻薄底妆＋棕眉＋自然卷翘睫毛，五分钟搞定',
    lip: '砖红哑光唇釉薄涂（¥25-50）',
    accessories: '细银项链＋帆布小包',
    reason: '焦糖棕和黄黑皮是同色系呼应，暖调更和谐；黑裙压住整体，不会飘。',
    avoid: '避开灰粉色、冷紫色上衣；T 恤别选过于宽大的落肩，容易显矮。'
  },
  {
    title: '社团活动｜砖红衬衫 + 深灰西裤',
    scene: '日常', season: '春秋', budget: 100,
    colors: '砖红 / 深灰 / 白', cover: 'gradient-4',
    outfit: '砖红宽松衬衫（¥45-70）\n深灰九分西裤（¥50-80）\n小白鞋（¥60左右）',
    makeup: '自然色号粉底薄涂＋修容轻扫下颌线',
    lip: '红棕唇泥（¥30-50）',
    accessories: '银色几何耳环（¥15-30）',
    reason: '砖红比正红温柔，和黄黑皮的暖调很合拍；深灰西裤比浅灰更显质感。',
    avoid: '避开玫红、荧光橘；衬衫不要选薄透款，叠穿吊带更安心。'
  },
  {
    title: '春游野餐｜米白 T + 牛仔外套 + 卡其裤',
    scene: '出游', season: '春', budget: 140,
    colors: '米白 / 浅蓝牛仔 / 卡其', cover: 'gradient-5',
    outfit: '米白纯棉 T 恤（¥30-50）\n浅蓝牛仔外套（¥70-100，可借旧款）\n卡其直筒裤（¥50-80）',
    makeup: '防晒＋轻薄底妆＋棕眉，户外以舒服为主',
    lip: '豆沙粉棕润唇膏（¥20-40）',
    accessories: '棒球帽（¥20-40）＋帆布包',
    reason: '米白比纯白柔和，牛仔蓝中和黄调；卡其裤耐坐耐脏，拍照也干净。',
    avoid: '浅灰蓝牛仔容易显黑；外套别选 oversize 到胯部，比例会被压低。'
  },
  {
    title: '露营徒步｜姜黄背心 + 白衬衫防晒',
    scene: '出游', season: '夏', budget: 115,
    colors: '姜黄 / 米白 / 深棕', cover: 'gradient-6',
    outfit: '姜黄棉质背心（¥35-55）\n米白衬衫敞开当防晒层（¥45-70）\n深棕工装短裤（¥50-70）',
    makeup: '防晒＋轻薄底妆，出汗后用吸油纸按压即可',
    lip: '奶茶棕唇膏（¥25-40）',
    accessories: '编织帽（¥20-35）＋运动水壶',
    reason: '姜黄是黄黑皮可以驾驭的暖色，比荧光黄友好；白衬衫敞开当防晒层，实用不闷。',
    avoid: '别选荧光黄或柠檬黄；背心别太紧，活动不方便。'
  },
  {
    title: '约会晚餐｜酒红针织 + 黑半裙',
    scene: '约会', season: '秋冬', budget: 125,
    colors: '酒红 / 黑 / 棕', cover: 'gradient-7',
    outfit: '酒红修身针织（¥55-80）\n黑色高腰半裙（¥50-80）\n棕色短靴（旧款即可）',
    makeup: '自然色号底妆＋暖棕眼影大面积铺色',
    lip: '酒红棕唇釉（¥30-55），薄涂更日常',
    accessories: '细金色项链（¥15-30），比银色更暖',
    reason: '酒红显气色又不夸张，和黄黑皮的暖调融合度高；黑裙收敛视觉，重点落在领口和唇色。',
    avoid: '避开蓝紫调的玫红；针织别选马海毛太蓬松，容易显膨胀。'
  },
  {
    title: '晚自习约会｜黑色高领 + 棕色格纹裙',
    scene: '约会', season: '秋冬', budget: 105,
    colors: '黑 / 棕 / 焦糖', cover: 'gradient-8',
    outfit: '黑色薄高领打底（¥35-55）\n棕色格纹 A 字裙（¥60-90）\n黑色及踝靴（旧款即可）',
    makeup: '底妆＋毛流感眉毛＋暖棕眼影',
    lip: '红棕唇泥（¥30-50）',
    accessories: '金属细手链（¥10-25）',
    reason: '黑色高领做背景，棕色格纹增加层次；暖棕比冷灰更适合黄黑皮。',
    avoid: '全身黑容易沉闷，记得用棕色或金属配饰破一破；格纹别太密，远看会乱。'
  },
  {
    title: '夏天上课｜米白 T + 浅蓝直筒牛仔',
    scene: '上课', season: '夏', budget: 85,
    colors: '米白 / 浅蓝 / 银', cover: 'gradient-9',
    outfit: '米白纯棉 T 恤（¥30-50）\n浅蓝直筒牛仔裤（¥55-80）\n白色帆布鞋（¥50-70）',
    makeup: '防晒＋轻薄底妆＋眉毛，清爽不糊脸',
    lip: '豆沙棕唇膏（¥25-45）',
    accessories: '银色小耳钉（¥10-20）＋黑色双肩包',
    reason: '米白上装提亮面部，浅蓝牛仔清爽；银色小配饰比金色更不挑黄调。',
    avoid: '别选冷白＋浅灰蓝组合，容易显脏；T 恤领口别太大，容易没精神。'
  },
  {
    title: '冬天通勤｜驼色大衣 + 黑色内搭',
    scene: '日常', season: '冬', budget: 190,
    colors: '驼色 / 黑 / 深棕', cover: 'gradient-10',
    outfit: '驼色呢子大衣（¥130-190，可关注反季）\n黑色高领打底（¥35-55）\n深棕直筒裤（¥60-90）',
    makeup: '滋润型底妆（按肤质选）＋暖棕腮红轻扫',
    lip: '红棕色唇膏（¥30-50）',
    accessories: '深棕围巾（¥20-40）',
    reason: '驼色是黄黑皮友好的经典暖色，黑内搭显瘦又稳；预算稍高，可以选反季或二手。',
    avoid: '避开浅灰、冷米白大衣；内搭别堆太高领，显脖子短。'
  },
  {
    title: '毕业照｜米白衬衫 + 深蓝马甲',
    scene: '出游', season: '春秋', budget: 100,
    colors: '米白 / 深蓝 / 棕', cover: 'gradient-11',
    outfit: '米白宽松衬衫（¥45-70）\n深蓝针织马甲（¥40-60）\n卡其半裙或直筒裤（¥50-75）',
    makeup: '底妆＋眉毛＋自然睫毛，上镜以干净为主',
    lip: '豆沙红棕唇泥（¥30-50）',
    accessories: '棕色皮带（¥15-30）',
    reason: '米白比纯白上镜柔和，深蓝马甲增加学院感；整体干净，照片不容易过时。',
    avoid: '纯白衬衫在强光下容易反光过度；马甲别太紧，坐下会勒。'
  },
  {
    title: '答辩/面试｜深蓝衬衫 + 中灰西裤',
    scene: '上课', season: '四季', budget: 120,
    colors: '深蓝 / 中灰 / 白', cover: 'gradient-12',
    outfit: '深蓝免烫衬衫（¥55-80）\n中灰西裤（¥60-90）\n黑色皮鞋或干净板鞋（旧款即可）',
    makeup: '轻薄底妆＋眉毛整齐，气色干净就够',
    lip: '豆沙棕唇膏薄涂（¥25-45）',
    accessories: '简洁黑色帆布包或文件袋',
    reason: '深蓝比黑色柔和，中灰西裤稳重；黄黑皮穿深蓝更显精神，也不容易显黄。',
    avoid: '避开浅灰蓝衬衫和亮银配饰；衬衫要熨平，比款式更重要。'
  }
]

// 字段顺序：名称, 分类, 最低价, 最高价, 场景, 季节, 理由, 避雷, 色号hex, 色号名
const itemsSeed = [
  ['燕麦色圆领针织衫', '穿搭', 45, 70, '上课', '春秋', '暖调燕麦色比冷灰更衬黄黑皮，基础款好搭。', '避开薄透软塌面料，容易没精神。', '#d9c3a5', '燕麦色'],
  ['深蓝高腰直筒裤', '穿搭', 50, 80, '上课', '四季', '深蓝稳重又比黑色柔和，高腰拉比例。', '别选浅灰蓝，容易显脏。', '#2f4a66', '深蓝'],
  ['墨绿连帽卫衣', '穿搭', 55, 90, '上课', '春秋', '低饱和墨绿耐看，和黄黑皮的暖调不冲突。', '高饱和翠绿要绕开。', '#3f5b45', '墨绿'],
  ['焦糖棕基础 T 恤', '穿搭', 25, 45, '日常', '夏', '暖棕色系和黄黑皮同调，显和谐。', '灰粉、冷紫上衣要谨慎。', '#b06a3c', '焦糖棕'],
  ['米白宽松衬衫', '穿搭', 45, 70, '出游', '春秋', '米白比纯白柔和，上镜不反光过度。', '太透记得叠穿吊带。', '#f2e8d5', '米白'],
  ['砖红宽松衬衫', '穿搭', 45, 70, '日常', '春秋', '砖红比正红温柔，暖调更友好。', '玫红、荧光橘容易显土。', '#b85b45', '砖红'],
  ['黄调自然色轻薄粉底液', '底妆', 45, 90, '日常', '四季', '黄调/自然色号更贴合黄黑皮底色，薄涂不假面。', '别盲目追白；每个人肤质不同，建议先试小样。', '#d8a678', '自然色'],
  ['润色隔离乳', '底妆', 35, 60, '上课', '四季', '润色均匀肤色，适合赶时间的早八。', '在下颌线试色；敏感肌先局部测试。', '#e7c9a9', '润色'],
  ['暖棕眉笔', '底妆', 15, 35, '日常', '四季', '棕眉比黑眉柔和，和黄黑皮更协调。', '下笔轻一点，别画成蜡笔小新。', '#8a5a3b', '暖棕'],
  ['豆沙红棕唇泥', '口红', 25, 50, '日常', '四季', '红棕调显气色，日常上学不夸张。', '唇泥偏干，唇部状态差时先润唇。', '#9c5646', '豆沙红棕'],
  ['砖红哑光唇釉', '口红', 25, 55, '约会', '四季', '砖红比正红温柔，薄涂厚涂都好看。', '哑光偏干，记得先做好唇部打底。', '#a8412f', '砖红'],
  ['奶茶棕润唇膏', '口红', 20, 40, '上课', '四季', '低调自然，素颜也能撑住气色。', '追求高显色的话它不够，别期待太强。', '#b98a6b', '奶茶棕'],
  ['枫叶红棕唇釉', '口红', 25, 50, '约会', '秋冬', '红棕带一点枫叶感，显白又复古，秋冬氛围拉满。', '哑光质地偏干，先涂润唇膏打底。', '#8f3b2b', '枫叶红棕'],
  ['烂番茄色口红', '口红', 30, 60, '出游', '四季', '橘红调提气色，黄黑皮涂很有活力，拍照上镜。', '薄涂更日常，厚涂需配淡眼妆避免显凶。', '#c3452e', '烂番茄'],
  ['玫瑰豆沙唇膏', '口红', 20, 45, '上课', '四季', '豆沙里带一点玫瑰调，温柔不挑场合，素颜也能用。', '偏粉调要选低饱和的，别选冷玫粉。', '#a8615e', '玫瑰豆沙'],
  ['银色小圆耳钉', '配饰', 10, 25, '上课', '四季', '小体积不抢戏，银色调不挑黄调。', '耳洞敏感选防过敏材质。', '#c9c9c9', '银色'],
  ['细金属项链', '配饰', 15, 35, '约会', '四季', '一条细链就能增加层次，金色更暖银色更清爽。', '脖颈短选短链，别堆太多层。', '#d4a94a', '金色'],
  ['黑色帆布托特包', '配饰', 30, 60, '上课', '四季', '能装电脑课本，耐脏百搭。', '别买太薄的，装满会塌形。', '#2b2b2b', '黑色'],
  ['深色发圈/发夹套装', '配饰', 10, 20, '日常', '四季', '小物件换心情，深色不挑发色。', '发夹别太紧，夹久会头疼。', '#4a3728', '深棕'],
  ['半入耳式有线耳机', '耳机', 25, 50, '上课', '四季', '价格友好，图书馆听着不漏音。', '线材容易缠，收纳袋必备。', '#e5e5e5', '白色'],
  ['平价头戴式耳机', '耳机', 70, 120, '上课', '四季', '包耳设计隔音更好，自习专注度更高。', '选不夹头的，戴久才舒服。', '#3f3f3f', '深灰'],
  ['开放式耳夹耳机', '耳机', 80, 130, '出游', '四季', '不塞耳，走路骑车更留意周围环境。', '嘈杂环境低音量可能听不清。', '#d8c8a8', '浅金']
]

// 自由搭配衣橱：原创 SVG 单品图，art 对应前端 WardrobeIcon 的图形类型
const wardrobeSeed = [
  ['燕麦色圆领针织衫', '上衣', '燕麦色', '#d9c3a5', 55, '上课', '春秋', '暖调燕麦比冷灰更衬黄黑皮，基础款百搭。', '别选太薄软塌的料子。', 'top-knit', 'top'],
  ['墨绿连帽卫衣', '上衣', '墨绿', '#3f5b45', 65, '上课', '春秋', '低饱和墨绿耐看，和暖调皮肤不打架。', '高饱和翠绿要绕开。', 'top-hoodie', 'top'],
  ['焦糖棕基础 T 恤', '上衣', '焦糖棕', '#b06a3c', 35, '日常', '夏', '暖棕色系和黄黑皮同调，显和谐。', '灰粉、冷紫上衣要谨慎。', 'top-tee', 'top'],
  ['米白宽松衬衫', '上衣', '米白', '#f2e8d5', 55, '出游', '春秋', '米白比纯白柔和，上镜不反光过度。', '太透记得叠穿吊带。', 'top-shirt', 'top'],
  ['酒红修身针织', '上衣', '酒红', '#7b3540', 68, '约会', '秋冬', '酒红显气色，和黄黑皮暖调融合度高。', '避开蓝紫调的玫红。', 'top-knit', 'top'],
  ['姜黄棉质背心', '上衣', '姜黄', '#d9a441', 40, '出游', '夏', '姜黄比荧光黄友好，暖调能驾驭。', '别选柠檬黄或荧光黄。', 'top-tank', 'top'],
  ['黑色薄高领', '上衣', '黑色', '#2b2b2b', 45, '约会', '秋冬', '黑色做背景很稳，配暖棕下装更有层次。', '领子别堆太高，显脖子短。', 'top-turtleneck', 'top'],
  ['砖红宽松衬衫', '上衣', '砖红', '#b85b45', 58, '日常', '春秋', '砖红比正红温柔，暖调更友好。', '玫红、荧光橘容易显土。', 'top-shirt', 'top'],

  ['深蓝高腰直筒裤', '下装', '深蓝', '#2f4a66', 65, '上课', '四季', '深蓝稳重又比黑色柔和，高腰拉比例。', '别选浅灰蓝，容易显脏。', 'bottom-pants', 'bottom'],
  ['卡其工装裤', '下装', '卡其', '#a8926a', 70, '上课', '春秋', '卡其比浅米色友好，耐脏实穿。', '大面积浅卡其容易和黄调打架。', 'bottom-cargo', 'bottom'],
  ['黑色高腰 A 字半裙', '下装', '黑色', '#222222', 55, '约会', '四季', '黑色收敛视觉，把重点留给上衣和唇色。', '裙长别卡在最显腿短的位置。', 'bottom-skirt', 'bottom'],
  ['浅蓝直筒牛仔', '下装', '浅蓝', '#8fb0c9', 68, '上课', '夏', '浅蓝牛仔清爽，中和黄调。', '冷灰蓝容易显脏。', 'bottom-jeans', 'bottom'],
  ['深棕工装短裤', '下装', '深棕', '#6b4a32', 55, '出游', '夏', '深棕暖调耐脏，户外活动很合适。', '裤腿别太宽，容易显矮。', 'bottom-shorts', 'bottom'],
  ['中灰西裤', '下装', '中灰', '#6f6f6f', 70, '上课', '四季', '中灰比浅灰更显质感，答辩面试都能穿。', '避开浅灰蓝和亮银配饰。', 'bottom-pants', 'bottom'],

  ['浅蓝牛仔外套', '外套', '浅蓝牛仔', '#7d9db8', 85, '出游', '春秋', '牛仔蓝中和黄调，敞开穿更清爽。', '别选 oversize 到胯部。', 'outer-jacket', 'outer'],
  ['驼色呢子大衣', '外套', '驼色', '#c19a6b', 165, '日常', '冬', '驼色是黄黑皮友好的经典暖色。', '避开浅灰、冷米白大衣。', 'outer-coat', 'outer'],
  ['深蓝针织马甲', '外套', '深蓝', '#34506e', 50, '上课', '春秋', '学院感强，深蓝显精神。', '马甲别太紧，坐下会勒。', 'outer-vest', 'outer'],
  ['米白防晒衬衫', '外套', '米白', '#f0e6d2', 55, '出游', '夏', '敞开当防晒层，实用不闷。', '太透记得叠穿。', 'outer-shirt', 'outer'],

  ['白色帆布鞋', '鞋履', '米白', '#f5f1e8', 60, '上课', '四季', '干净百搭，学生党闭眼入。', '浅色鞋要常刷，不然显脏。', 'shoes-canvas', 'shoes'],
  ['黑色板鞋', '鞋履', '黑色', '#2c2c2c', 70, '日常', '四季', '耐脏好搭，和深蓝深棕都很合。', '鞋型别太笨重。', 'shoes-sneaker', 'shoes'],
  ['棕色短靴', '鞋履', '棕色', '#6b442b', 95, '约会', '秋冬', '暖棕呼应黄黑皮，秋冬氛围感强。', '筒高别卡小腿最粗处。', 'shoes-boots', 'shoes'],
  ['米白帆布鞋', '鞋履', '米白', '#e8dcc4', 55, '出游', '春夏', '比纯白柔和，拍照干净。', '注意防滑。', 'shoes-canvas', 'shoes'],

  ['银色小圆耳钉', '配饰', '银色', '#c9c9c9', 15, '上课', '四季', '小体积不抢戏，银色不挑黄调。', '耳洞敏感选防过敏材质。', 'acc-earrings', 'accessory'],
  ['细金项链', '配饰', '金色', '#d4a94a', 25, '约会', '四季', '金色更暖，和黄黑皮很合拍。', '脖颈短选短链。', 'acc-necklace', 'accessory'],
  ['细银项链', '配饰', '银色', '#c9c9c9', 22, '上课', '四季', '清爽低调，日常加一点层次。', '别堆太多层。', 'acc-necklace', 'accessory'],
  ['深色棒球帽', '配饰', '深灰', '#3b3b3b', 30, '出游', '四季', '防晒又遮油头，早八友好。', '帽型别太塌。', 'acc-cap', 'accessory'],
  ['编织草帽', '配饰', '浅棕', '#c9a06a', 28, '出游', '夏', '度假感强，和姜黄、卡其很搭。', '风大注意固定。', 'acc-hat', 'accessory'],
  ['深色发夹套装', '配饰', '深棕', '#4a3728', 12, '日常', '四季', '小物件换心情，深色不挑发色。', '别夹太紧。', 'acc-hairclip', 'accessory'],

  ['黑色帆布托特包', '包袋', '黑色', '#2b2b2b', 45, '上课', '四季', '能装电脑课本，耐脏百搭。', '别买太薄的，装满会塌。', 'bag-tote', 'bag'],
  ['米白帆布包', '包袋', '米白', '#efe6d3', 38, '出游', '春夏', '清爽柔和，拍照好看。', '浅色容易脏，注意清洗。', 'bag-tote', 'bag'],
  ['黑色双肩包', '包袋', '黑色', '#2b2b2b', 60, '上课', '四季', '解放双手，通勤上课都合适。', '别选太鼓的，显厚重。', 'bag-backpack', 'bag'],

  ['半入耳式有线耳机', '耳机', '白色', '#e5e5e5', 35, '上课', '四季', '价格友好，图书馆不漏音。', '线材容易缠，收纳袋必备。', 'audio-earbuds', 'audio'],
  ['平价头戴式耳机', '耳机', '深灰', '#3f3f3f', 95, '上课', '四季', '包耳隔音好，自习更专注。', '选不夹头的。', 'audio-headphones', 'audio'],
  ['开放式耳夹耳机', '耳机', '浅金', '#d8c8a8', 110, '出游', '四季', '不塞耳，走路骑车更留意环境。', '嘈杂环境低音量可能听不清。', 'audio-clip', 'audio']
]

function seed() {
  const userCount = db.prepare('SELECT COUNT(*) AS c FROM users').get().c
  if (userCount === 0) {
    const insertUser = db.prepare('INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)')
    const hash = bcrypt.hashSync('123456', 10)
    insertUser.run('student01', hash, 'user')
    insertUser.run('admin01', hash, 'admin')
  }

  const admin = db.prepare("SELECT id FROM users WHERE role = 'admin' ORDER BY id LIMIT 1").get()
  const adminId = admin ? admin.id : 1

  const lookCount = db.prepare('SELECT COUNT(*) AS c FROM looks').get().c
  if (lookCount === 0) {
    const insertLook = db.prepare(`
      INSERT INTO looks (title, scene, season, budget, colors, outfit, makeup, lip, accessories, reason, avoid, cover, author_id, status, likes)
      VALUES (@title, @scene, @season, @budget, @colors, @outfit, @makeup, @lip, @accessories, @reason, @avoid, @cover, @author_id, 'approved', @likes)
    `)
    const insertMany = db.transaction((rows) => {
      rows.forEach((row, index) => insertLook.run({ ...row, author_id: adminId, likes: 20 + index * 3 }))
    })
    insertMany(looksSeed)
  }

  const itemCount = db.prepare('SELECT COUNT(*) AS c FROM items').get().c
  const insertItem = db.prepare(`
    INSERT INTO items (name, category, price_min, price_max, scene, season, reason, avoid, color_hex, color_name, submitted_by, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'approved')
  `)
  if (itemCount === 0) {
    const insertMany = db.transaction((rows) => {
      rows.forEach((row) => insertItem.run(...row, adminId))
    })
    insertMany(itemsSeed)
  } else {
    // 平滑迁移：给旧库里已有种子好物补上颜色；把新增色号按名称补插，避免重复
    const colorOf = new Map(itemsSeed.map((r) => [r[0], { hex: r[8], name: r[9] }]))
    const existing = db.prepare('SELECT id, name, color_hex FROM items').all()
    const existingNames = new Set(existing.map((r) => r.name))
    const fillColor = db.prepare('UPDATE items SET color_hex = ?, color_name = ? WHERE id = ? AND (color_hex IS NULL OR color_hex = \'\')')
    existing.forEach((row) => {
      const c = colorOf.get(row.name)
      if (c && !row.color_hex) fillColor.run(c.hex, c.name, row.id)
    })
    const addItem = db.transaction((rows) => {
      rows.forEach((row) => {
        if (!existingNames.has(row[0])) insertItem.run(...row, adminId)
      })
    })
    addItem(itemsSeed)
  }

  const wardrobeCount = db.prepare('SELECT COUNT(*) AS c FROM wardrobe_items').get().c
  if (wardrobeCount === 0) {
    const insertWardrobe = db.prepare(`
      INSERT INTO wardrobe_items (name, category, color_name, color_hex, price, scene, season, reason, avoid, art, kind)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    const insertMany = db.transaction((rows) => {
      rows.forEach((row) => insertWardrobe.run(...row))
    })
    insertMany(wardrobeSeed)
  }
}

seed()

// 按用户要求取消审核：历史“审核中”的内容直接上架
db.prepare("UPDATE looks SET status = 'approved' WHERE status = 'pending'").run()
db.prepare("UPDATE items SET status = 'approved' WHERE status = 'pending'").run()

export default db
