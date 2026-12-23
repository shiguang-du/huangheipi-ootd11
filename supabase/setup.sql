-- ============================================================
-- 平价穿搭好物局 · 小麦肤色穿搭美妆助手 · Supabase 初始化脚本
-- 用法：Supabase Dashboard → SQL Editor → 粘贴本文件全部内容 → Run（运行一次即可）
-- 说明：建 7 张表 + 管理员触发器 + RLS 行级安全 + 社区种子数据
-- 审核：自由搭配（outfits）带 status（pending/approved/rejected），
--       公开搭配需管理员审核通过后才进入搭配广场。
-- ============================================================

-- ---------- 1. 表结构 ----------

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  role text not null default 'user' check (role in ('user','admin')),
  avatar text,
  banned boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.looks (
  id bigint generated always as identity primary key,
  title text not null,
  scene text not null,
  season text not null,
  budget int not null default 0,
  colors text not null default '',
  outfit text not null default '',
  makeup text not null default '',
  lip text not null default '',
  accessories text not null default '',
  reason text not null default '',
  avoid text not null default '',
  cover text not null default 'gradient-1',
  author_id uuid references public.users(id) on delete set null,
  status text not null default 'approved',
  likes int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.items (
  id bigint generated always as identity primary key,
  name text not null,
  category text not null,
  price_min int not null default 0,
  price_max int not null default 0,
  scene text not null,
  season text not null,
  reason text not null default '',
  avoid text not null default '',
  color_hex text not null default '',
  color_name text not null default '',
  submitted_by uuid references public.users(id) on delete set null,
  status text not null default 'approved',
  likes integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.favorites (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.users(id) on delete cascade,
  look_id bigint not null references public.looks(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, look_id)
);

create table if not exists public.comments (
  id bigint generated always as identity primary key,
  -- look_id / outfit_id 二选一：评论既可用于搭配方案，也可用于自由搭配（详见下方 outfits 建表后的补充）
  look_id bigint references public.looks(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  content text not null,
  status text not null default 'approved',
  created_at timestamptz not null default now()
);

create table if not exists public.wardrobe_items (
  id bigint generated always as identity primary key,
  name text not null,
  category text not null,
  color_name text not null,
  color_hex text not null,
  price int not null default 0,
  scene text not null,
  season text not null,
  reason text not null default '',
  avoid text not null default '',
  art text not null default 'top-tee',
  kind text not null default 'top',
  created_at timestamptz not null default now()
);

create table if not exists public.outfits (
  id bigint generated always as identity primary key,
  user_id uuid references public.users(id) on delete cascade,
  title text not null,
  scene text not null,
  season text not null,
  top_id bigint references public.wardrobe_items(id) on delete set null,
  bottom_id bigint references public.wardrobe_items(id) on delete set null,
  outer_id bigint references public.wardrobe_items(id) on delete set null,
  shoes_id bigint references public.wardrobe_items(id) on delete set null,
  accessory_id bigint references public.wardrobe_items(id) on delete set null,
  bag_id bigint references public.wardrobe_items(id) on delete set null,
  audio_id bigint references public.wardrobe_items(id) on delete set null,
  note text not null default '',
  is_public int not null default 1,
  status text not null default 'approved' check (status in ('pending','approved','rejected')),
  likes int not null default 0,
  created_at timestamptz not null default now()
);

-- 兼容升级：已存在的 outfits 表补上审核状态列（全新安装时上面建表已含该列，此处跳过）
alter table public.outfits add column if not exists status text not null default 'approved' check (status in ('pending','approved','rejected'));

-- 自由搭配评论：outfits 建表后，给 comments 补 outfit_id 外键与目标约束（避免前向引用）
alter table public.comments add column if not exists outfit_id bigint references public.outfits(id) on delete cascade;
alter table public.comments drop constraint if exists comments_target_check;
alter table public.comments add constraint comments_target_check check (look_id is not null or outfit_id is not null);

create index if not exists idx_looks_status_scene on public.looks(status, scene);
create index if not exists idx_looks_budget on public.looks(budget);
create index if not exists idx_items_category on public.items(category);
create index if not exists idx_items_status on public.items(status);
create index if not exists idx_favorites_user on public.favorites(user_id);
create index if not exists idx_favorites_look on public.favorites(look_id);
create index if not exists idx_comments_look on public.comments(look_id);
create index if not exists idx_comments_outfit on public.comments(outfit_id);
create index if not exists idx_wardrobe_kind on public.wardrobe_items(kind);
create index if not exists idx_outfits_public on public.outfits(is_public, status, id);
create index if not exists idx_outfits_status on public.outfits(status);

-- ---------- 2. 管理员判断函数（供 RLS 使用） ----------

create or replace function public.is_admin() returns boolean
language sql security definer stable
as $$
  select exists (select 1 from public.users where id = auth.uid() and role = 'admin');
$$;

-- 点赞去重表：每个用户对同一目标（自由搭配 / 好物）最多记一次赞，再次点击可取消
create table if not exists public.likes (
  user_id uuid not null references public.users(id) on delete cascade,
  target_type text not null check (target_type in ('outfit', 'item')),
  target_id bigint not null,
  created_at timestamptz not null default now(),
  primary key (user_id, target_type, target_id)
);
create index if not exists idx_likes_target on public.likes(target_type, target_id);
alter table public.likes enable row level security;

-- 点赞（切换：每个用户最多一次，再次点击取消；用 definer 函数读写 likes 表）
-- 参数名用 p_target_id，避免与 public.likes.target_id 列名歧义
create or replace function public.like_outfit(p_target_id bigint) returns boolean
language plpgsql security definer
as $$
declare
  v_uid uuid := auth.uid();
  v_liked boolean;
begin
  if v_uid is null then raise exception '请先登录'; end if;
  if not exists (select 1 from public.outfits where id = p_target_id and is_public = 1 and status = 'approved') then
    raise exception '搭配不存在或未公开';
  end if;
  if exists (select 1 from public.likes where user_id = v_uid and target_type = 'outfit' and target_id = p_target_id) then
    delete from public.likes where user_id = v_uid and target_type = 'outfit' and target_id = p_target_id;
    update public.outfits set likes = greatest(0, likes - 1) where id = p_target_id;
    v_liked := false;
  else
    insert into public.likes (user_id, target_type, target_id) values (v_uid, 'outfit', p_target_id);
    update public.outfits set likes = likes + 1 where id = p_target_id;
    v_liked := true;
  end if;
  return v_liked;
end;
$$;

-- 点赞好物（同样去重切换）
create or replace function public.like_item(p_target_id bigint) returns boolean
language plpgsql security definer
as $$
declare
  v_uid uuid := auth.uid();
  v_liked boolean;
begin
  if v_uid is null then raise exception '请先登录'; end if;
  if not exists (select 1 from public.items where id = p_target_id and status = 'approved') then
    raise exception '好物不存在或未通过审核';
  end if;
  if exists (select 1 from public.likes where user_id = v_uid and target_type = 'item' and target_id = p_target_id) then
    delete from public.likes where user_id = v_uid and target_type = 'item' and target_id = p_target_id;
    update public.items set likes = greatest(0, likes - 1) where id = p_target_id;
    v_liked := false;
  else
    insert into public.likes (user_id, target_type, target_id) values (v_uid, 'item', p_target_id);
    update public.items set likes = likes + 1 where id = p_target_id;
    v_liked := true;
  end if;
  return v_liked;
end;
$$;

-- 当前用户已点赞的目标 id 列表
create or replace function public.liked_ids(p_type text) returns bigint[]
language sql security definer stable
as $$
  select coalesce(array_agg(target_id), '{}'::bigint[])
  from public.likes
  where user_id = auth.uid() and target_type = p_type;
$$;

-- 全局收藏数（favorites 表 RLS 仅本人可见，故用 definer 函数统计，供列表/详情展示）
create or replace function public.fav_counts(p_ids bigint[])
returns table (look_id bigint, fav_count int)
language sql security definer stable
as $$
  select l.look_id, count(f.id)::int as fav_count
  from (select unnest(coalesce(p_ids, array[]::bigint[])) as look_id) l
  left join public.favorites f on f.look_id = l.look_id
  group by l.look_id;
$$;

-- ---------- 3. 新用户触发器（建 profile，默认普通用户） ----------

create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  uname text;
begin
  uname := coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1));
  insert into public.users (id, username, role)
  values (new.id, uname, 'user')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- 4. 行级安全（RLS） ----------

alter table public.users enable row level security;
alter table public.looks enable row level security;
alter table public.items enable row level security;
alter table public.favorites enable row level security;
alter table public.comments enable row level security;
alter table public.wardrobe_items enable row level security;
alter table public.outfits enable row level security;

-- users：用户名需公开展示，故允许查看；本人可改自己资料
drop policy if exists "users_select" on public.users;
create policy "users_select" on public.users for select using (true);
drop policy if exists "users_update_self" on public.users;
create policy "users_update_self" on public.users for update using (auth.uid() = id);
-- 管理员可更新任意用户（用于封禁/解封账号；封号本身是管理员手动操作，非系统自动评判）
drop policy if exists "users_update_admin" on public.users;
create policy "users_update_admin" on public.users for update using (is_admin()) with check (is_admin());

-- looks
drop policy if exists "looks_select" on public.looks;
create policy "looks_select" on public.looks for select
  using (status = 'approved' or is_admin() or author_id = auth.uid());
drop policy if exists "looks_insert" on public.looks;
create policy "looks_insert" on public.looks for insert with check (auth.uid() = author_id);
drop policy if exists "looks_update" on public.looks;
create policy "looks_update" on public.looks for update using (is_admin() or author_id = auth.uid());
drop policy if exists "looks_delete" on public.looks;
create policy "looks_delete" on public.looks for delete using (is_admin() or author_id = auth.uid());

-- items
drop policy if exists "items_select" on public.items;
create policy "items_select" on public.items for select
  using (status = 'approved' or is_admin() or submitted_by = auth.uid());
drop policy if exists "items_insert" on public.items;
create policy "items_insert" on public.items for insert with check (auth.uid() = submitted_by);
drop policy if exists "items_update" on public.items;
create policy "items_update" on public.items for update using (is_admin() or submitted_by = auth.uid());
drop policy if exists "items_delete" on public.items;
create policy "items_delete" on public.items for delete using (is_admin() or submitted_by = auth.uid());

-- favorites
drop policy if exists "fav_select" on public.favorites;
create policy "fav_select" on public.favorites for select using (auth.uid() = user_id);
drop policy if exists "fav_insert" on public.favorites;
create policy "fav_insert" on public.favorites for insert with check (auth.uid() = user_id);
drop policy if exists "fav_delete" on public.favorites;
create policy "fav_delete" on public.favorites for delete using (auth.uid() = user_id);

-- comments
drop policy if exists "comments_select" on public.comments;
create policy "comments_select" on public.comments for select
  using (status = 'approved' or is_admin() or user_id = auth.uid());
drop policy if exists "comments_insert" on public.comments;
create policy "comments_insert" on public.comments for insert with check (auth.uid() = user_id);
drop policy if exists "comments_delete" on public.comments;
create policy "comments_delete" on public.comments for delete using (is_admin() or user_id = auth.uid());

-- wardrobe_items：所有人可读；仅管理员可写（内容已预置）
drop policy if exists "wardrobe_select" on public.wardrobe_items;
create policy "wardrobe_select" on public.wardrobe_items for select using (true);
drop policy if exists "wardrobe_admin" on public.wardrobe_items;
create policy "wardrobe_admin" on public.wardrobe_items for all using (is_admin()) with check (is_admin());

-- outfits：广场仅公开且审核通过；作者可看自己全部；管理员可看全部
drop policy if exists "outfits_select" on public.outfits;
create policy "outfits_select" on public.outfits for select
  using ((is_public = 1 and status = 'approved') or is_admin() or user_id = auth.uid());
drop policy if exists "outfits_insert" on public.outfits;
create policy "outfits_insert" on public.outfits for insert with check (auth.uid() = user_id);
drop policy if exists "outfits_update" on public.outfits;
create policy "outfits_update" on public.outfits for update using (is_admin() or user_id = auth.uid());
drop policy if exists "outfits_delete" on public.outfits;
create policy "outfits_delete" on public.outfits for delete using (is_admin() or user_id = auth.uid());

-- ---------- 4.5 表与函数授权（RLS 生效的前提，anon/authenticated 必须有表级权限） ----------
grant usage on schema public to anon, authenticated;
grant select on public.users, public.looks, public.items, public.favorites, public.comments, public.wardrobe_items, public.outfits to anon, authenticated;
grant insert, update, delete on public.looks, public.items, public.favorites, public.comments, public.outfits to authenticated;
grant insert, update, delete on public.wardrobe_items to authenticated;
grant update on public.users to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.like_outfit(bigint) to authenticated;
grant execute on function public.like_item(bigint) to authenticated;
grant execute on function public.liked_ids(text) to anon, authenticated;
grant execute on function public.fav_counts(bigint[]) to anon, authenticated;

-- ---------- 5. 社区种子数据（首次为空时写入） ----------

do $$
begin
  -- 搭配方案（12 条，作者显示为"社区精选"）
  if not exists (select 1 from public.looks) then
    insert into public.looks
      (title, scene, season, budget, colors, outfit, makeup, lip, accessories, reason, avoid, cover, status, likes)
    values
    ('早八上课｜燕麦色针织 + 深蓝直筒裤','上课','春秋',95,'燕麦色 / 深蓝 / 奶油白',
     '燕麦色圆领针织（¥45-70）
深蓝高腰直筒裤（¥50-80，可淘基础款）
白色帆布鞋（¥60左右）',
     '润色隔离或轻薄粉底（按肤质选自然色号）＋棕调眉笔轻轻补眉尾','豆沙红棕唇泥（¥30-50），日常不突兀',
     '银色小圆耳钉（¥10-20）＋黑色帆布包','燕麦色比冷灰更衬黄黑皮，深蓝下装稳重又不显沉；整体干净利落，早八赶课也不费力。',
     '避开荧光绿、冷调浅灰蓝，容易显脏；上衣别选太薄的软塌料，容易没精神。','gradient-1','approved',20),
    ('图书馆自习｜墨绿卫衣 + 卡其工装裤','上课','春秋',110,'墨绿 / 卡其 / 黑色',
     '墨绿连帽卫衣（¥55-90）
卡其工装裤（¥60-90）
黑色板鞋（¥70左右）',
     '素颜霜或轻薄底妆（不追求厚遮瑕）＋透明睫毛膏','奶茶棕唇膏（¥25-40）',
     '黑框或细金属框眼镜（已有就戴）＋帆布托特包','墨绿低饱和不挑肤色，卡其比浅米色更友好；耐脏又舒服，自习一整天也自在。',
     '别选高饱和翠绿或大面积浅卡其，容易和黄调打架；卫衣领口太紧会显头大。','gradient-2','approved',23),
    ('周末食堂｜焦糖棕 T 恤 + 黑色半裙','日常','夏',75,'焦糖棕 / 黑 / 米白',
     '焦糖棕基础 T 恤（¥25-45）
黑色高腰 A 字半裙（¥40-60）
米白帆布鞋（¥50-70）',
     '轻薄底妆＋棕眉＋自然卷翘睫毛，五分钟搞定','砖红哑光唇釉薄涂（¥25-50）',
     '细银项链＋帆布小包','焦糖棕和黄黑皮是同色系呼应，暖调更和谐；黑裙压住整体，不会飘。',
     '避开灰粉色、冷紫色上衣；T 恤别选过于宽大的落肩，容易显矮。','gradient-3','approved',26),
    ('社团活动｜砖红衬衫 + 深灰西裤','日常','春秋',100,'砖红 / 深灰 / 白',
     '砖红宽松衬衫（¥45-70）
深灰九分西裤（¥50-80）
小白鞋（¥60左右）',
     '自然色号粉底薄涂＋修容轻扫下颌线','红棕唇泥（¥30-50）',
     '银色几何耳环（¥15-30）','砖红比正红温柔，和黄黑皮的暖调很合拍；深灰西裤比浅灰更显质感。',
     '避开玫红、荧光橘；衬衫不要选薄透款，叠穿吊带更安心。','gradient-4','approved',29),
    ('春游野餐｜米白 T + 牛仔外套 + 卡其裤','出游','春',140,'米白 / 浅蓝牛仔 / 卡其',
     '米白纯棉 T 恤（¥30-50）
浅蓝牛仔外套（¥70-100，可借旧款）
卡其直筒裤（¥50-80）',
     '防晒＋轻薄底妆＋棕眉，户外以舒服为主','豆沙粉棕润唇膏（¥20-40）',
     '棒球帽（¥20-40）＋帆布包','米白比纯白柔和，牛仔蓝中和黄调；卡其裤耐坐耐脏，拍照也干净。',
     '浅灰蓝牛仔容易显黑；外套别选 oversize 到胯部，比例会被压低。','gradient-5','approved',32),
    ('露营徒步｜姜黄背心 + 白衬衫防晒','出游','夏',115,'姜黄 / 米白 / 深棕',
     '姜黄棉质背心（¥35-55）
米白衬衫敞开当防晒层（¥45-70）
深棕工装短裤（¥50-70）',
     '防晒＋轻薄底妆，出汗后用吸油纸按压即可','奶茶棕唇膏（¥25-40）',
     '编织帽（¥20-35）＋运动水壶','姜黄是黄黑皮可以驾驭的暖色，比荧光黄友好；白衬衫敞开当防晒层，实用不闷。',
     '别选荧光黄或柠檬黄；背心别太紧，活动不方便。','gradient-6','approved',35),
    ('约会晚餐｜酒红针织 + 黑半裙','约会','秋冬',125,'酒红 / 黑 / 棕',
     '酒红修身针织（¥55-80）
黑色高腰半裙（¥50-80）
棕色短靴（旧款即可）',
     '自然色号底妆＋暖棕眼影大面积铺色','酒红棕唇釉（¥30-55），薄涂更日常',
     '细金色项链（¥15-30），比银色更暖','酒红显气色又不夸张，和黄黑皮的暖调融合度高；黑裙收敛视觉，重点落在领口和唇色。',
     '避开蓝紫调的玫红；针织别选马海毛太蓬松，容易显膨胀。','gradient-7','approved',38),
    ('晚自习约会｜黑色高领 + 棕色格纹裙','约会','秋冬',105,'黑 / 棕 / 焦糖',
     '黑色薄高领打底（¥35-55）
棕色格纹 A 字裙（¥60-90）
黑色及踝靴（旧款即可）',
     '底妆＋毛流感眉毛＋暖棕眼影','红棕唇泥（¥30-50）',
     '金属细手链（¥10-25）','黑色高领做背景，棕色格纹增加层次；暖棕比冷灰更适合黄黑皮。',
     '全身黑容易沉闷，记得用棕色或金属配饰破一破；格纹别太密，远看会乱。','gradient-8','approved',41),
    ('夏天上课｜米白 T + 浅蓝直筒牛仔','上课','夏',85,'米白 / 浅蓝 / 银',
     '米白纯棉 T 恤（¥30-50）
浅蓝直筒牛仔裤（¥55-80）
白色帆布鞋（¥50-70）',
     '防晒＋轻薄底妆＋眉毛，清爽不糊脸','豆沙棕唇膏（¥25-45）',
     '银色小耳钉（¥10-20）＋黑色双肩包','米白上装提亮面部，浅蓝牛仔清爽；银色小配饰比金色更不挑黄调。',
     '别选冷白＋浅灰蓝组合，容易显脏；T 恤领口别太大，容易没精神。','gradient-9','approved',44),
    ('冬天通勤｜驼色大衣 + 黑色内搭','日常','冬',190,'驼色 / 黑 / 深棕',
     '驼色呢子大衣（¥130-190，可关注反季）
黑色高领打底（¥35-55）
深棕直筒裤（¥60-90）',
     '滋润型底妆（按肤质选）＋暖棕腮红轻扫','红棕色唇膏（¥30-50）',
     '深棕围巾（¥20-40）','驼色是黄黑皮友好的经典暖色，黑内搭显瘦又稳；预算稍高，可以选反季或二手。',
     '避开浅灰、冷米白大衣；内搭别堆太高领，显脖子短。','gradient-10','approved',47),
    ('毕业照｜米白衬衫 + 深蓝马甲','出游','春秋',100,'米白 / 深蓝 / 棕',
     '米白宽松衬衫（¥45-70）
深蓝针织马甲（¥40-60）
卡其半裙或直筒裤（¥50-75）',
     '底妆＋眉毛＋自然睫毛，上镜以干净为主','豆沙红棕唇泥（¥30-50）',
     '棕色皮带（¥15-30）','米白比纯白上镜柔和，深蓝马甲增加学院感；整体干净，照片不容易过时。',
     '纯白衬衫在强光下容易反光过度；马甲别太紧，坐下会勒。','gradient-11','approved',50),
    ('答辩/面试｜深蓝衬衫 + 中灰西裤','上课','四季',120,'深蓝 / 中灰 / 白',
     '深蓝免烫衬衫（¥55-80）
中灰西裤（¥60-90）
黑色皮鞋或干净板鞋（旧款即可）',
     '轻薄底妆＋眉毛整齐，气色干净就够','豆沙棕唇膏薄涂（¥25-45）',
     '简洁黑色帆布包或文件袋','深蓝比黑色柔和，中灰西裤稳重；黄黑皮穿深蓝更显精神，也不容易显黄。',
     '避开浅灰蓝衬衫和亮银配饰；衬衫要熨平，比款式更重要。','gradient-12','approved',53);
  end if;

  -- 平价好物（21 件）
  if not exists (select 1 from public.items) then
    insert into public.items
      (name, category, price_min, price_max, scene, season, reason, avoid, color_hex, color_name, status)
    values
    ('燕麦色圆领针织衫','穿搭',45,70,'上课','春秋','暖调燕麦色比冷灰更衬黄黑皮，基础款好搭。','避开薄透软塌面料，容易没精神。','#d9c3a5','燕麦色','approved'),
    ('深蓝高腰直筒裤','穿搭',50,80,'上课','四季','深蓝稳重又比黑色柔和，高腰拉比例。','别选浅灰蓝，容易显脏。','#2f4a66','深蓝','approved'),
    ('墨绿连帽卫衣','穿搭',55,90,'上课','春秋','低饱和墨绿耐看，和黄黑皮的暖调不冲突。','高饱和翠绿要绕开。','#3f5b45','墨绿','approved'),
    ('焦糖棕基础 T 恤','穿搭',25,45,'日常','夏','暖棕色系和黄黑皮同调，显和谐。','灰粉、冷紫上衣要谨慎。','#b06a3c','焦糖棕','approved'),
    ('米白宽松衬衫','穿搭',45,70,'出游','春秋','米白比纯白柔和，上镜不反光过度。','太透记得叠穿吊带。','#f2e8d5','米白','approved'),
    ('砖红宽松衬衫','穿搭',45,70,'日常','春秋','砖红比正红温柔，暖调更友好。','玫红、荧光橘容易显土。','#b85b45','砖红','approved'),
    ('黄调自然色轻薄粉底液','底妆',45,90,'日常','四季','黄调/自然色号更贴合黄黑皮底色，薄涂不假面。','别盲目追白；每个人肤质不同，建议先试小样。','#d8a678','自然色','approved'),
    ('润色隔离乳','底妆',35,60,'上课','四季','润色均匀肤色，适合赶时间的早八。','在下颌线试色；敏感肌先局部测试。','#e7c9a9','润色','approved'),
    ('暖棕眉笔','底妆',15,35,'日常','四季','棕眉比黑眉柔和，和黄黑皮更协调。','下笔轻一点，别画成蜡笔小新。','#8a5a3b','暖棕','approved'),
    ('豆沙红棕唇泥','口红',25,50,'日常','四季','红棕调显气色，日常上学不夸张。','唇泥偏干，唇部状态差时先润唇。','#9c5646','豆沙红棕','approved'),
    ('砖红哑光唇釉','口红',25,55,'约会','四季','砖红比正红温柔，薄涂厚涂都好看。','哑光偏干，记得先做好唇部打底。','#a8412f','砖红','approved'),
    ('奶茶棕润唇膏','口红',20,40,'上课','四季','低调自然，素颜也能撑住气色。','追求高显色的话它不够，别期待太强。','#b98a6b','奶茶棕','approved'),
    ('枫叶红棕唇釉','口红',25,50,'约会','秋冬','红棕带一点枫叶感，显白又复古，秋冬氛围拉满。','哑光质地偏干，先涂润唇膏打底。','#8f3b2b','枫叶红棕','approved'),
    ('烂番茄色口红','口红',30,60,'出游','四季','橘红调提气色，黄黑皮涂很有活力，拍照上镜。','薄涂更日常，厚涂需配淡眼妆避免显凶。','#c3452e','烂番茄','approved'),
    ('玫瑰豆沙唇膏','口红',20,45,'上课','四季','豆沙里带一点玫瑰调，温柔不挑场合，素颜也能用。','偏粉调要选低饱和的，别选冷玫粉。','#a8615e','玫瑰豆沙','approved'),
    ('银色小圆耳钉','配饰',10,25,'上课','四季','小体积不抢戏，银色调不挑黄调。','耳洞敏感选防过敏材质。','#c9c9c9','银色','approved'),
    ('细金属项链','配饰',15,35,'约会','四季','一条细链就能增加层次，金色更暖银色更清爽。','脖颈短选短链，别堆太多层。','#d4a94a','金色','approved'),
    ('黑色帆布托特包','配饰',30,60,'上课','四季','能装电脑课本，耐脏百搭。','别买太薄的，装满会塌形。','#2b2b2b','黑色','approved'),
    ('深色发圈/发夹套装','配饰',10,20,'日常','四季','小物件换心情，深色不挑发色。','发夹别太紧，夹久会头疼。','#4a3728','深棕','approved'),
    ('半入耳式有线耳机','耳机',25,50,'上课','四季','价格友好，图书馆听着不漏音。','线材容易缠，收纳袋必备。','#e5e5e5','白色','approved'),
    ('平价头戴式耳机','耳机',70,120,'上课','四季','包耳设计隔音更好，自习专注度更高。','选不夹头的，戴久才舒服。','#3f3f3f','深灰','approved');
  end if;

  -- 自由搭配衣橱（34 件）
  if not exists (select 1 from public.wardrobe_items) then
    insert into public.wardrobe_items
      (name, category, color_name, color_hex, price, scene, season, reason, avoid, art, kind)
    values
    ('燕麦色圆领针织衫','上衣','燕麦色','#d9c3a5',55,'上课','春秋','暖调燕麦比冷灰更衬黄黑皮，基础款百搭。','别选太薄软塌的料子。','top-knit','top'),
    ('墨绿连帽卫衣','上衣','墨绿','#3f5b45',65,'上课','春秋','低饱和墨绿耐看，和暖调皮肤不打架。','高饱和翠绿要绕开。','top-hoodie','top'),
    ('焦糖棕基础 T 恤','上衣','焦糖棕','#b06a3c',35,'日常','夏','暖棕色系和黄黑皮同调，显和谐。','灰粉、冷紫上衣要谨慎。','top-tee','top'),
    ('米白宽松衬衫','上衣','米白','#f2e8d5',55,'出游','春秋','米白比纯白柔和，上镜不反光过度。','太透记得叠穿吊带。','top-shirt','top'),
    ('酒红修身针织','上衣','酒红','#7b3540',68,'约会','秋冬','酒红显气色，和黄黑皮暖调融合度高。','避开蓝紫调的玫红。','top-knit','top'),
    ('姜黄棉质背心','上衣','姜黄','#d9a441',40,'出游','夏','姜黄比荧光黄友好，暖调能驾驭。','别选柠檬黄或荧光黄。','top-tank','top'),
    ('黑色薄高领','上衣','黑色','#2b2b2b',45,'约会','秋冬','黑色做背景很稳，配暖棕下装更有层次。','领子别堆太高，显脖子短。','top-turtleneck','top'),
    ('砖红宽松衬衫','上衣','砖红','#b85b45',58,'日常','春秋','砖红比正红温柔，暖调更友好。','玫红、荧光橘容易显土。','top-shirt','top'),
    ('深蓝高腰直筒裤','下装','深蓝','#2f4a66',65,'上课','四季','深蓝稳重又比黑色柔和，高腰拉比例。','别选浅灰蓝，容易显脏。','bottom-pants','bottom'),
    ('卡其工装裤','下装','卡其','#a8926a',70,'上课','春秋','卡其比浅米色友好，耐脏实穿。','大面积浅卡其容易和黄调打架。','bottom-cargo','bottom'),
    ('黑色高腰 A 字半裙','下装','黑色','#222222',55,'约会','四季','黑色收敛视觉，把重点留给上衣和唇色。','裙长别卡在最显腿短的位置。','bottom-skirt','bottom'),
    ('浅蓝直筒牛仔','下装','浅蓝','#8fb0c9',68,'上课','夏','浅蓝牛仔清爽，中和黄调。','冷灰蓝容易显脏。','bottom-jeans','bottom'),
    ('深棕工装短裤','下装','深棕','#6b4a32',55,'出游','夏','深棕暖调耐脏，户外活动很合适。','裤腿别太宽，容易显矮。','bottom-shorts','bottom'),
    ('中灰西裤','下装','中灰','#6f6f6f',70,'上课','四季','中灰比浅灰更显质感，答辩面试都能穿。','避开浅灰蓝和亮银配饰。','bottom-pants','bottom'),
    ('浅蓝牛仔外套','外套','浅蓝牛仔','#7d9db8',85,'出游','春秋','牛仔蓝中和黄调，敞开穿更清爽。','别选 oversize 到胯部。','outer-jacket','outer'),
    ('驼色呢子大衣','外套','驼色','#c19a6b',165,'日常','冬','驼色是黄黑皮友好的经典暖色。','避开浅灰、冷米白大衣。','outer-coat','outer'),
    ('深蓝针织马甲','外套','深蓝','#34506e',50,'上课','春秋','学院感强，深蓝显精神。','马甲别太紧，坐下会勒。','outer-vest','outer'),
    ('米白防晒衬衫','外套','米白','#f0e6d2',55,'出游','夏','敞开当防晒层，实用不闷。','太透记得叠穿。','outer-shirt','outer'),
    ('白色帆布鞋','鞋履','米白','#f5f1e8',60,'上课','四季','干净百搭，学生党闭眼入。','浅色鞋要常刷，不然显脏。','shoes-canvas','shoes'),
    ('黑色板鞋','鞋履','黑色','#2c2c2c',70,'日常','四季','耐脏好搭，和深蓝深棕都很合。','鞋型别太笨重。','shoes-sneaker','shoes'),
    ('棕色短靴','鞋履','棕色','#6b442b',95,'约会','秋冬','暖棕呼应黄黑皮，秋冬氛围感强。','筒高别卡小腿最粗处。','shoes-boots','shoes'),
    ('米白帆布鞋','鞋履','米白','#e8dcc4',55,'出游','春夏','比纯白柔和，拍照干净。','注意防滑。','shoes-canvas','shoes'),
    ('银色小圆耳钉','配饰','银色','#c9c9c9',15,'上课','四季','小体积不抢戏，银色不挑黄调。','耳洞敏感选防过敏材质。','acc-earrings','accessory'),
    ('细金项链','配饰','金色','#d4a94a',25,'约会','四季','金色更暖，和黄黑皮很合拍。','脖颈短选短链。','acc-necklace','accessory'),
    ('细银项链','配饰','银色','#c9c9c9',22,'上课','四季','清爽低调，日常加一点层次。','别堆太多层。','acc-necklace','accessory'),
    ('深色棒球帽','配饰','深灰','#3b3b3b',30,'出游','四季','防晒又遮油头，早八友好。','帽型别太塌。','acc-cap','accessory'),
    ('编织草帽','配饰','浅棕','#c9a06a',28,'出游','夏','度假感强，和姜黄、卡其很搭。','风大注意固定。','acc-hat','accessory'),
    ('深色发夹套装','配饰','深棕','#4a3728',12,'日常','四季','小物件换心情，深色不挑发色。','别夹太紧。','acc-hairclip','accessory'),
    ('黑色帆布托特包','包袋','黑色','#2b2b2b',45,'上课','四季','能装电脑课本，耐脏百搭。','别买太薄的，装满会塌。','bag-tote','bag'),
    ('米白帆布包','包袋','米白','#efe6d3',38,'出游','春夏','清爽柔和，拍照好看。','浅色容易脏，注意清洗。','bag-tote','bag'),
    ('黑色双肩包','包袋','黑色','#2b2b2b',60,'上课','四季','解放双手，通勤上课都合适。','别选太鼓的，显厚重。','bag-backpack','bag'),
    ('半入耳式有线耳机','耳机','白色','#e5e5e5',35,'上课','四季','价格友好，图书馆不漏音。','线材容易缠，收纳袋必备。','audio-earbuds','audio'),
    ('平价头戴式耳机','耳机','深灰','#3f3f3f',95,'上课','四季','包耳隔音好，自习更专注。','选不夹头的。','audio-headphones','audio'),
    ('开放式耳夹耳机','耳机','浅金','#d8c8a8',110,'出游','四季','不塞耳，走路骑车更留意周围环境。','嘈杂环境低音量可能听不清。','audio-clip','audio');
  end if;
end
$$;

-- ============================================================
-- 完成。现在可以：
--  1) 在应用里注册账号（普通用户任意用户名）
--  2) 设置管理员：让某用户先注册登录，再到 SQL Editor 执行
--       update public.users set role = 'admin' where username = '你的用户名';
--  3) 审核自由搭配：用户勾选"同步到广场"的搭配先进入待审核(pending)，
--     管理员在「管理后台 → 自由搭配审核」中通过/拒绝；仅 approved 出现在广场。
-- ============================================================
