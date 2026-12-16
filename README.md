# 黄黑皮学生党穿搭美妆好物助手

Vue3 + Express + SQLite 全栈项目，面向学生群体的黄黑皮友好平价穿搭 / 美妆 / 好物推荐平台。

## 1. 项目背景

- **谁在用**：预算有限、想穿得干净精神的黄黑皮学生。
- **解决什么**：按「上课 / 日常 / 出游 / 约会」快速找到能照着穿的整体方案；配色、穿搭、底妆、口红、配饰、耳机一次给全。
- **现有方案不足**：小红书 / 抖音内容碎片化、常混入高价单品，且很少说明为什么适合黄黑皮、避雷点是什么。
- **本作品做法**：只推低饱和暖色和百元内平价选项，每条推荐都写清「适合理由 + 避雷点」，不承诺变白，不制造容貌焦虑。

## 2. 功能闭环

1. 游客：浏览搭配方案、平价好物，按场景 / 季节 / 预算 / 关键词筛选，查看详情与留言。
2. 普通用户：注册登录、收藏方案、发表评论、投稿搭配与好物、管理自己的投稿。
3. 管理员：查看统计数据、审核投稿（通过 / 不通过）、管理评论。
4. 数据闭环：用户行为与投稿全部写入 SQLite，通过后端 API 读写，前端不直连数据库。

页面：首页、搭配方案、方案详情、平价好物、我的收藏、个人中心、管理后台、登录、注册，共 9 个页面，手机与桌面自适应。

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

索引：`idx_users_username`、`idx_looks_status_scene`、`idx_looks_budget`、`idx_items_category`、`idx_items_status`、`idx_favorites_user`、`idx_favorites_look`、`idx_comments_look`。

建表与初始化数据在 `server/db.js` 首次启动时自动执行，已内置 12 套搭配、19 件好物和测试账号。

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
| GET | `/api/admin/looks` | 待审搭配 | 管理员 |
| GET | `/api/admin/items` | 待审好物 | 管理员 |
| PATCH | `/api/admin/looks/:id/status` | 审核搭配 | 管理员 |
| PATCH | `/api/admin/items/:id/status` | 审核好物 | 管理员 |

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
| `admin01` | `123456` | 管理员 | 审核投稿、查看管理概览 |

## 8. 部署上线

部署平台：WorkBuddy 应用发布（单端口 HTTP 服务）。

- 前端构建命令：`npm install && npm run build`
- 启动命令：`node server/index.js`
- 服务监听：`process.env.PORT || 3000`，绑定 `0.0.0.0`
- 环境变量：`.env.example` 中给出 `PORT`、`JWT_SECRET`、`NODE_ENV`；部署时注入 `PORT` 和自定义 `JWT_SECRET`
- 公网地址：**https://hhs-style-buddy.app.workbuddy.host/?sharecode=64M2RHQD6D**

数据库备份：

```bash
cp data/app.db data/app.db.bak
```

恢复时把备份文件覆盖回 `data/app.db` 并重启服务即可。日志由 Node 进程输出，可在部署平台运行日志中查看。

## 9. 答辩-ready 说明

- **需求**：学生党黄黑皮穿搭美妆信息碎片、高价推荐多、缺少适配理由；本站把颜色、搭配、底妆、口红、配饰、耳机整合成场景化方案。
- **功能**：浏览/筛选/详情/收藏/评论/投稿/审核完整闭环，含普通用户与管理员两类权限。
- **设计**：Vue3 组件化页面，Pinia 管理登录态，Axios 统一封装接口；SQLite 五张表支撑用户、内容、互动与审核。
- **技术栈**：Vue3 + Vite 适合多页面交互；Express 轻量；SQLite 无需独立服务、便于部署与备份；JWT + bcrypt 保证基本安全。
- **运维**：环境变量管理密钥，API 与静态资源同端口部署，数据库文件可备份恢复，健康检查接口便于排障。
- **合规边界**：不承诺美白，不推荐刺激性功效产品；每次推荐都提醒肤质差异，建议先试小样。

## 10. 诚信说明

本项目在需求分析、功能设计、技术选型、数据库设计、代码编写与验收中由本人主导完成，使用智能体辅助开发与排查问题；核心代码与关键取舍均可现场讲解。
