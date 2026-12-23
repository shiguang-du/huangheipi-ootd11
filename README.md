# 小预算变美计划 · 平价穿搭美妆好物助手

面向预算有限、想穿得干净精神的黄黑皮学生群体。按「上课 / 日常 / 出游 / 约会」场景给出可照着穿的整体方案：衣服、底妆、口红、配饰、耳机一次配齐，只推低饱和暖色与百元内平价选项，每条都写清「适合理由 + 避雷点」，不承诺变白、不制造容貌焦虑。

> 技术架构：**Vue 3 + Vite + Vue Router + Pinia** 前端，**Supabase Edge Function（统一后端 API 网关）** 作为服务端中间层，**Supabase PostgreSQL + Auth** 作为数据库与认证，**GitHub Actions** 自动构建部署到 **GitHub Pages**。前端不直连数据库，所有业务数据的增删改查都经后端网关完成。

---

## 1. 项目背景与需求

- **谁在用**：预算有限、追求干净精神的黄黑皮 / 小麦肤色学生。
- **解决什么**：小红书 / 抖音的穿搭美妆内容碎片化，常混入高价单品，且很少解释「为什么适合黄黑皮、哪里要避雷」。本站把配色、穿搭、底妆、口红、配饰、耳机整合成场景化方案，并给出适合理由与避雷提醒。
- **为什么现有方案不够好**：推荐分散、价格不透明、缺少针对肤色的解释；本站只做低饱和暖色 + 百元内选项，每条都标注理由与避雷，并附真实单品图。
- **合规边界**：不承诺「变白」，不推荐刺激性功效产品；提示每个人肤质不同，建议先试小样、做局部测试。

## 2. 功能闭环

| 角色 | 功能 |
|---|---|
| 游客 | 浏览搭配方案与平价好物，按场景 / 季节 / 预算 / 关键词筛选，查看详情与留言，浏览 B 站灵感页 |
| 普通用户 | 注册登录、收藏方案、发表评论、点赞已通过审核的好物、在自由搭配上评论（无需审核）、发布搭配与好物（好物需审核通过后公开）、管理自己的投稿；个人中心可**上传个人头像照片**（管理员则固定显示管理员 logo 图标）；右上角显示**头像 + 昵称**并可点击进入个人中心 |
| 自由搭配 | 从 34 件衣橱单品中挑选上衣、下装、外套、鞋履、配饰、包袋、耳机，实时渲染人物上身效果，自动计算预算与配色友好度、汇总理由与避雷；可保存到「我的搭配」或申请同步到搭配广场（需管理员审核通过），支持套用、点赞与评论（无需审核），被拒后可重新提交 |
| 管理员 | 审核自由搭配与好物投稿（通过 / 拒绝 / 下架，审核界面展示与用户侧一致的带图片搭配预览）、查看统计数据、下架 / 恢复搭配方案与好物、管理评论（可直接删除自由搭配中的不良评论）、**用户管理（手动封禁 / 解封账号，全程人工操作、非系统自动评判）**；顶部导航只保留内容浏览与「管理后台」（隐藏个人收藏 / 中心），右上角头像可点击进入管理后台；评论区可一键封禁违规用户 |

**页面（12 个）**：首页、搭配方案、方案详情、平价好物、好物详情、自由搭配、B 站灵感、我的收藏、个人中心、管理后台、登录、注册。手机与桌面自适应。

> 单品图来自免费可商用图库，已下载到 `public/images/wardrobe/` 按单品 ID 命名、统一裁成方形，不依赖外链；`src/components/WardrobeIcon.vue` 保留原创 SVG 矢量图作为无图时的回退方案。

## 3. 技术栈与选型理由

| 层次 | 技术 | 理由 |
|---|---|---|
| 前端 | Vue 3 + Vite + Vue Router + Pinia | 组件化、路由与状态管理清晰，构建快，适配多页面交互 |
| 接口封装 | `src/api/index.js`（axios 风格） | 只负责向后端网关发 HTTP 请求，页面组件统一调用 `api.get/post/put/delete`，不接触数据库 |
| 后端网关 | Supabase Edge Function（`supabase/functions/api/index.ts`） | 真正的服务端中间层：统一处理所有业务数据的增删改查，用 service_role 访问数据库，并在服务端完成身份与权限校验，前端不直连数据库 |
| 数据库 | PostgreSQL（Supabase 默认数据库）+ RLS + Postgres 函数 | 主流关系型数据库，支持主键 / 外键 / 索引、行级安全策略；网关之外再保留 RLS 作为纵深防御 |
| 认证 | Supabase Auth | 负责登录 / 注册 / 会话签发 JWT；网关校验该 JWT 识别用户身份 |
| 部署 | GitHub Pages + GitHub Actions | 免费、公网可访问，push 自动构建部署，配置用 Repository Variables 管理 |

> **满足课程「数据库由后端统一访问、前端不直连数据库」的要求**：前端源码中不含任何 `supabase.from()` / `supabase.rpc()` 数据表操作，所有业务数据读写都通过 `src/api/index.js` 发往后端网关 `supabase/functions/api`，由网关在服务端统一访问数据库并鉴权。前端保留的 `supabase.auth.*` 仅为登录 / 注册 / 会话等认证服务调用，不直接查询数据表。

## 4. 数据库设计

建表脚本与初始化数据见 `supabase/setup.sql`，在 Supabase Dashboard 的 SQL Editor 中执行一次即可。

| 表 | 说明 | 关键字段 / 约束 |
|---|---|---|
| `users` | 用户资料 | 主键 `id`（关联 `auth.users`），唯一 `username`，`role`（user/admin），`avatar`（头像 data URL），`banned`（是否被管理员封禁，默认 false） |
| `looks` | 搭配方案 | 主键 `id`，外键 `author_id → users`，场景 / 季节 / 预算 / 配色 / 穿搭 / 底妆 / 口红 / 配饰 / 理由 / 避雷 / 状态 |
| `items` | 平价好物 | 主键 `id`，外键 `submitted_by → users`，分类 / 价格区间 / 场景 / 色名 / 色值 / 审核状态 `status` / 点赞数 `likes`；新提交进待审核，通过后才公开且可被点赞 |
| `favorites` | 收藏 | 联合唯一 `(user_id, look_id)`，外键分别指向用户与方案 |
| `comments` | 评论 | 外键 `look_id → looks`、`outfit_id → outfits`（二选一，约束 `comments_target_check`）、`user_id → users`；搭配方案与自由搭配均可评论，默认 `status='approved'` 免审核直接可见 |
| `wardrobe_items` | 衣橱单品 | 主键 `id`，`kind`（部位）、`art`（SVG 图形）、颜色名与色值、价格、场景、季节 |
| `outfits` | 用户自由搭配 | 主键 `id`，外键 `user_id → users`，7 个单品外键分别指向 `wardrobe_items`；`is_public` 是否申请公开，`status`（pending/approved/rejected）审核状态，仅「公开且通过」进入广场 |

**索引**：`idx_looks_status_scene`、`idx_looks_budget`、`idx_items_category`、`idx_items_status`、`idx_favorites_user`、`idx_favorites_look`、`idx_comments_look`、`idx_comments_outfit`、`idx_wardrobe_kind`、`idx_outfits_public`、`idx_outfits_status` 等。

**RLS 权限**：已发布（approved）内容所有人可读，用户只能改自己的投稿，管理员可管理全部内容；自由搭配的广场读权限为 `is_public = 1 且 status = 'approved'`，作者可看自己全部搭配、管理员可看全部。`users` 表除本人可改自己（`users_update_self`，`auth.uid() = id`）外，新增 `users_update_admin`（仅 `is_admin()`）供管理员封禁 / 解封任意用户；封禁本身由管理员在后台手动触发，网关在请求入口对 `banned = true` 的账号统一返回 403 拦截。`is_admin()`、`like_outfit()`、`like_item()`、`fav_counts()` 等 Postgres 函数支撑权限判断与统计（`like_outfit` 仅允许给已通过的公开搭配点赞，`like_item` 仅允许给已通过审核的好物点赞）。表与函数均对 `anon` / `authenticated` 做了 GRANT 授权。

初始化数据：12 套搭配、21 件好物、34 件衣橱单品。

> 衣橱 34 件单品的名称 / 色名 / 色值按实物照片核定，统一维护在 `src/data/wardrobe-palette.js`，供卡片显示与人物上身取色共用。

## 5. 接口与页面路由

前端数据访问统一封装在 `src/api/index.js`，对外暴露 `api.get/post/put/patch/delete`；这些方法只向后端网关 `supabase/functions/api` 发 HTTP 请求，由网关统一访问数据库。主要资源：

| 资源 | 能力 |
|---|---|
| `/stats` | 首页统计 |
| `/looks` | 搭配列表（搜索 / 筛选 / 分页 / 排序）、详情、发布、编辑、删除、收藏、评论 |
| `/items` | 好物列表（搜索 / 筛选 / 分页，仅已通过）、详情、发布（进待审核）、点赞（仅已通过可赞）、编辑、删除 |
| `/wardrobe` | 衣橱单品（分类 / 场景 / 季节筛选） |
| `/outfits` | 搭配广场（仅已通过审核）、保存搭配（公开搭配进待审核）、点赞、评论（免审核：`GET/POST /outfits/:id/comments`）、删除、被拒后重新提交审核 |
| `/me/*` | 我的收藏 / 投稿 / 数据概览 / 搭配（含审核状态）；`GET /me/profile` 返回资料（含 `avatar`），`PUT /me/profile` 改昵称 / 上传头像（data URL，服务端校验格式与大小） |
| `/admin/*` | 管理概览、自由搭配审核（带图片预览）、搭配方案 / 好物审核、评论管理（`DELETE /admin/comments/:id`）、**用户管理**（`GET /admin/users` 列表、`PATCH /admin/users/:id/ban` 封禁 / 解封，后端防自封 / 防封管理员） |

前端路由（`src/router/index.js`）：`/`、`/looks`、`/look/:id`、`/items`、`/item/:id`、`/mix`、`/creators`、`/saved`、`/profile`、`/admin`、`/login`、`/register`。`/saved`、`/profile`、`/admin` 设有登录 / 管理员守卫。

## 6. 本地运行

```bash
npm install
cp .env.example .env      # 填入自己的 Supabase URL 与 publishable key
npm run dev               # http://localhost:5173
npm run build             # 构建到 dist/
```

> 本地如需跑在项目根路径，可用 `DEPLOY_BASE=/ npm run dev`。

## 7. 测试账号

| 账号 | 密码 | 角色 | 用途 |
|---|---|---|---|
| `student01` | `123456` | 普通用户 | 收藏、评论、投稿搭配与好物，测试自由搭配提交审核 |
| 由普通用户提升 | 同该用户密码 | 管理员 | 登录后在「管理后台 → 自由搭配审核」通过 / 拒绝公开搭配 |

> 登录时直接填用户名即可（内部映射为合成邮箱 `用户名@local.hh` 走 Supabase Auth）。账号密码已实测可登录，如失效可在 Supabase Dashboard → Authentication 中重置。

**设置管理员**：先用任一账号注册并登录一次，再到 Supabase Dashboard → SQL Editor 执行：

```sql
update public.users set role = 'admin' where username = '你的用户名';
```

刷新页面后导航栏出现「管理后台」入口，进入后默认停在「自由搭配审核」页。撤销管理员：

```sql
update public.users set role = 'user' where username = '你的用户名';
```

> 管理员权限由服务端根据用户 `role` 判定（见网关 `requireAdmin` 与 RLS `is_admin()`），前端仅据此显示入口，不能靠隐藏按钮绕过鉴权。

## 8. 部署上线与运维

- **公网地址**：<https://shiguang-du.github.io/huangheipi-ootd11/>
- **部署方式**：GitHub 仓库 `shiguang-du/huangheipi-ootd11` → Actions 工作流 `.github/workflows/deploy-pages.yml`，push 到 `master` 自动构建并发布到 GitHub Pages（Pages Source 设为 GitHub Actions）。
- **后端网关部署**（`supabase/functions/api/index.ts`）：用 Supabase CLI 部署一次，关闭网关层 JWT 校验，由网关内部自行鉴权：
  ```bash
  supabase login
  supabase link --project-ref <项目REF>
  supabase functions deploy api --no-verify-jwt
  ```
  网关所需的 `SUPABASE_URL`、`SUPABASE_ANON_KEY`（或 publishable key）由 Supabase 运行时自动注入，**无需也不得写入仓库或前端**。网关用调用者 JWT 访问数据库，权限由 RLS 兜底，不依赖 service_role；更新网关代码后重新执行 `functions deploy` 即可。
- **自由搭配审核升级**：已部署的旧项目需在 Supabase SQL Editor 执行一次 `supabase/migration_outfit_review.sql`（幂等，可重复运行），并重新部署网关 `supabase functions deploy api --no-verify-jwt`；全新项目直接运行 `setup.sql` 即可，无需迁移脚本。
- **SPA 回退**：`public/404.html` 把子路径请求转交 `index.html`，由 Vue Router 还原路由，解决 GitHub Pages 刷新子页面 404 的问题；`index.html` 设置了 no-cache，避免旧版本缓存。
- **环境变量管理**：
  - 本地：复制 `.env.example` 为 `.env` 填入真实值；`.env` 与 `.env.production` 均被 `.gitignore` 忽略，**不提交到仓库**。
  - 线上：Supabase URL 与 publishable key 存放在 GitHub 仓库 **Variables**（Settings → Secrets and variables → Variables，变量名 `VITE_SUPABASE_URL`、`VITE_SUPABASE_ANON_KEY`），构建时由 Actions 注入。
  - Supabase publishable key（`sb_publishable_` 开头）按官方设计本就下发到浏览器，属公开 key；真正的 secret key / service_role 绝不写入前端或提交仓库。
- **日志**：GitHub Actions 每次构建的运行日志可在仓库 Actions 页查看；接口与数据问题可在 Supabase Dashboard 的 Logs 中排查。
- **备份与回滚**：
  - 数据库：在 Supabase Dashboard 使用 Database → Backups，或用 `pg_dump` 定期导出备份。
  - 代码回滚：Git 版本回退后 push，Actions 自动重新部署；历史版本提交均保留在 Git 记录中。

## 9. 答辩要点

- **需求**：学生党黄黑皮穿搭美妆信息碎片、高价推荐多、缺少适配理由；本站整合成场景化方案。
- **功能**：浏览 / 筛选 / 详情 / 收藏 / 评论 / 发布完整闭环；自由搭配器逐件挑选并渲染上身效果，计算预算与配色友好度；公开搭配先进入待审核，管理员在后台通过 / 拒绝 / 下架，被拒后可重新提交，仅审核通过者进入广场；自由搭配支持免审核评论，管理员可直接删除不良评论；个人中心支持上传个人头像（前端 canvas 压缩为 128px 后再上传），右上角显示头像 + 昵称并可点击跳转，管理员头像固定为 logo 图标、导航只保留内容浏览与管理后台；管理员可在「用户管理」中手动封禁 / 解封账号（封禁后该用户无法再调用任何接口，全程人工操作、非系统自动评判），也可在评论区一键封禁违规用户；普通用户与管理员两类权限。
- **设计**：Vue3 组件化页面、Pinia 管理登录态、统一接口封装；7 张表支撑用户、内容、互动与搭配，ER 关系见第 4 节。
- **技术栈**：Vue3 + Vite 适合多页面交互；Supabase 提供 Auth / 数据库 / RLS，免运维且合规；PostgreSQL 为主流关系型数据库；GitHub Pages + Actions 免费公网部署。
- **运维**：环境变量通过本地 `.env` 与 GitHub Variables 管理，构建 / 运行日志可查，数据库有备份方案，代码可 Git 回滚。

## 10. 诚信说明

本项目在需求分析、功能设计、技术选型、数据库设计与验收环节由本人主导完成，使用智能体（WorkBuddy 等）辅助开发与问题排查；核心代码与关键取舍均可现场讲解。项目为个人独立完成，未抄袭或拷贝他人作品。
