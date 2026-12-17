# 平价穿搭好物局 · 小麦肤色穿搭美妆好物助手

Vue3 + Express + SQLite 全栈项目，面向学生群体的黄黑皮友好平价穿搭 / 美妆 / 好物推荐平台。

## 1. 项目背景

- **谁在用**：预算有限、想穿得干净精神的黄黑皮学生。
- **解决什么**：按「上课 / 日常 / 出游 / 约会」快速找到能照着穿的整体方案；配色、穿搭、底妆、口红、配饰、耳机一次给全。
- **现有方案不足**：小红书 / 抖音内容碎片化、常混入高价单品，且很少说明为什么适合黄黑皮、避雷点是什么。
- **本作品做法**：只推低饱和暖色和百元内平价选项，每条推荐都写清「适合理由 + 避雷点」，不承诺变白，不制造容貌焦虑。

## 2. 功能闭环

1. 游客：浏览搭配方案、平价好物，按场景 / 季节 / 预算 / 关键词筛选，查看详情与留言。
2. 普通用户：注册登录、收藏方案、发表评论、发布搭配与好物、管理自己的投稿（提交后直接上线，无需审核）。
3. **自由搭配**：从 30+ 件衣橱单品中分别挑选上衣、下装、外套、鞋履、配饰、包袋、耳机，实时拼出整套穿搭，自动计算预算与黄黑皮友好度，汇总适合理由和避雷提醒；可保存到「我的搭配」或同步到搭配广场，支持套用与点赞。
4. 管理员：查看统计数据、下架 / 恢复已发布内容、管理评论。
5. 数据闭环：用户行为、投稿与自由搭配全部写入 SQLite，通过后端 API 读写，前端不直连数据库。

页面：首页、搭配方案、方案详情、平价好物、**自由搭配**、我的收藏、个人中心、管理后台、登录、注册，共 10 个页面，手机与桌面自适应。

> 图片说明：自由搭配使用的单品图来自 **Pexels 免费可商用图库**（`public/images/wardrobe/`，按单品 ID 命名），已下载到本地、统一裁成方形，不依赖外链；图片主要来自 Pexels 社区摄影，可免费用于课程项目。`src/components/WardrobeIcon.vue` 保留原创 SVG 矢量图作为无图时的回退方案。

## 3. 技术栈与选型理由

| 层次 | 技术 | 理由 |
|---|---|---|
| 前端 | Vue3 + Vite + Vue Router + Pinia + Axios | 组件化、路由/状态管理清晰，构建快，适配本项目多页面交互 |
| 后端 | Node.js + Express | 轻量、接口开发快，和前端同语言，便于独立完成 |
| 数据库 | SQLite（sql.js / WebAssembly） | 满足考核要求的主流数据库；无需单独数据库服务，数据持久化到 `data/app.db`，部署简单 |
| 认证 | JWT + bcryptjs | 无状态登录，密码加盐哈希存储，不存明文 |
| 部署 | 单端口 HTTP 服务 | Express 同时托管 API 与 Vue 构建产物，公网可访问 |

> 说明： sql.js 是 SQLite 官方 WASM 编译版本，表结构、主键、外键、索引与 SQL 语法均为 SQLite。选择它是为了在无原生编译环境的部署沙箱中也能稳定运行。数据库文件会持久化保存。

## 4. 数据库设计

核心表：

- `users`：用户表。主键 `id`，唯一索引 `username`，字段 `password_hash`、`role`、`created_at`。
- `looks`：搭配方案表。主键 `id`，外键 `author_id -> users.id`，字段含场景、季节、预算、配色、穿搭、底妆、口红、配饰、理由、避雷、状态、收藏数。
- `items`：平价好物表。主键 `id`，外键 `submitted_by -> users.id`，字段含分类、价格区间、场景、理由、避雷、状态。
- `favorites`：收藏表。联合唯一 `(user_id, look_id)`，外键分别指向用户与方案。
- `comments`：评论表。外键 `look_id -> looks.id` 对应方案、`user_id -> users.id` 对应用户。
- `wardrobe_items`：自由搭配衣橱单品表。主键 `id`，字段含分类、颜色名与色值、价格、场景、季节、适合理由、避雷点、SVG 图形标识 `art`、部位标识 `kind`。
- `outfits`：用户自由搭配表。主键 `id`，外键 `user_id -> users.id`，并有 `top_id`、`bottom_id`、`outer_id`、`shoes_id`、`accessory_id`、`bag_id`、`audio_id` 七个外键指向 `wardrobe_items`，字段含标题、场景、季节、备注、是否公开、点赞数。

索引：`idx_users_username`、`idx_looks_status_scene`、`idx_looks_budget`、`idx_items_category`、`idx_items_status`、`idx_favorites_user`、`idx_favorites_look`、`idx_comments_look`、`idx_wardrobe_category`、`idx_wardrobe_kind`、`idx_outfits_user`、`idx_outfits_public`。

建表与初始化数据在 `server/db.js` 首次启动时自动执行，已内置 12 套搭配、19 件好物、30+ 件衣橱单品和测试账号。

## 5. 接口设计

| 方法 | 路径 | 说明 | 权限 |
|---|---|---|---|
| GET | `/api/health` | 健康检查 | 公开 |
| GET | `/api/stats` | 首页统计 | 公开 |
| POST | `/api/auth/register` | 注册 | 公开 |
| POST | `/api/auth/login` | 登录 | 公开 |
| GET/PUT | `/api/auth/me` | 当前用户信息 | 用户 |
| GET | `/api/looks` | 搭配列表（搜索/筛选/分页/排序） | 公开 |
| GET | `/api/looks/:id` | 搭配详情 | 公开/作者/管理员 |
| POST | `/api/looks` | 投稿搭配 | 用户 |
| PUT/DELETE | `/api/looks/:id` | 编辑/删除搭配 | 作者/管理员 |
| POST | `/api/looks/:id/favorite` | 收藏/取消收藏 | 用户 |
| GET/POST | `/api/looks/:id/comments` | 评论列表/发表评论 | 公开/用户 |
| GET | `/api/items` | 好物列表（搜索/筛选/分页） | 公开 |
| POST | `/api/items` | 投稿好物 | 用户 |
| PUT/DELETE | `/api/items/:id` | 编辑/删除好物 | 作者/管理员 |
| GET | `/api/me/favorites` | 我的收藏 | 用户 |
| GET | `/api/me/submissions` | 我的投稿 | 用户 |
| GET | `/api/me/overview` | 我的数据概览 | 用户 |
| GET | `/api/admin/overview` | 管理概览 | 管理员 |
| GET | `/api/admin/looks` | 已发搭配（支持 `?status=all`） | 管理员 |
| GET | `/api/admin/items` | 已发好物（支持 `?status=all`） | 管理员 |
| PATCH | `/api/admin/looks/:id/status` | 下架 / 恢复搭配 | 管理员 |
| PATCH | `/api/admin/items/:id/status` | 下架 / 恢复好物 | 管理员 |
| GET | `/api/wardrobe` | 衣橱单品列表（分类/场景/季节筛选） | 公开 |
| POST | `/api/outfits` | 保存一日自由搭配 | 用户 |
| GET | `/api/outfits` | 搭配广场（分页/场景筛选） | 公开 |
| GET | `/api/me/outfits` | 我的搭配 | 用户 |
| GET | `/api/outfits/:id` | 搭配详情（含关联单品） | 公开/作者/管理员 |
| POST | `/api/outfits/:id/like` | 搭配点赞 | 用户 |
| DELETE | `/api/outfits/:id` | 删除搭配 | 作者/管理员 |

## 6. 本地运行

```bash
npm install
npm run build
npm start
```

浏览器打开 `http://localhost:3000`。

开发模式：

```bash
npm run dev      # 前端 http://localhost:5173，需另开终端 npm start 提供 API
npm run test:smoke  # 对 http://127.0.0.1:3000 跑接口冒烟测试
```

## 7. 测试账号

| 账号 | 密码 | 角色 | 用途 |
|---|---|---|---|
| `student01` | `123456` | 普通用户 | 收藏、评论、投稿搭配与好物 |
| `admin01` | `123456` | 管理员 | 下架 / 恢复内容、查看管理概览 |

## 8. 部署上线

部署平台：WorkBuddy 应用发布（单端口 HTTP 服务）。

- 前端构建命令：`npm install && npm run build`
- 启动命令：`node server/index.js`
- 服务监听：`process.env.PORT || 3000`，绑定 `0.0.0.0`
- 环境变量：`.env.example` 中给出 `PORT`、`JWT_SECRET`、`NODE_ENV`；部署时注入 `PORT`
- JWT 密钥：`server/auth.js` 使用项目固定密钥（课程演示用途），保证重启/多实例后登录态一致
- 登录令牌传输：前端把 JWT 放在自定义请求头 `X-Auth-Token`（后端 `authRequired` 优先读取，兼容 `Authorization: Bearer`）。原因是公网发布平台的网关会注入并覆盖 `Authorization` 头，若只用它传令牌会被替换为网关会话令牌，导致所有需要登录的接口返回 401
- 公网地址：**https://hhs-style-buddy.app.workbuddy.host/?sharecode=64M2RHQD6D**

数据库备份：

```bash
cp data/app.db data/app.db.bak
```

恢复时把备份文件覆盖回 `data/app.db` 并重启服务即可。日志由 Node 进程输出，可在部署平台运行日志中查看。

## 9. 答辩-ready 说明

- **需求**：学生党黄黑皮穿搭美妆信息碎片、高价推荐多、缺少适配理由；本站把颜色、搭配、底妆、口红、配饰、耳机整合成场景化方案。
- **功能**：浏览/筛选/详情/收藏/评论/发布完整闭环（投稿后直接上线，无需审核）；新增自由搭配器，用户可逐件挑选单品拼出整套，系统计算预算、配色友好度并给出理由和避雷，搭配可持久化到广场。含普通用户与管理员两类权限（管理员可下架/恢复内容）。
- **设计**：Vue3 组件化页面，Pinia 管理登录态，Axios 统一封装接口；SQLite 五张表支撑用户、内容、互动与审核。
- **技术栈**：Vue3 + Vite 适合多页面交互；Express 轻量；SQLite 无需独立服务、便于部署与备份；JWT + bcrypt 保证基本安全。
- **运维**：JWT 使用项目固定密钥以保证多实例/重启后登录态一致（课程演示用途），API 与静态资源同端口部署，数据库文件可备份恢复，健康检查接口便于排障。
- **合规边界**：不承诺美白，不推荐刺激性功效产品；每次推荐都提醒肤质差异，建议先试小样。

## 10. 诚信说明

本项目在需求分析、功能设计、技术选型、数据库设计、代码编写与验收中由本人主导完成，使用智能体辅助开发与排查问题；核心代码与关键取舍均可现场讲解。
