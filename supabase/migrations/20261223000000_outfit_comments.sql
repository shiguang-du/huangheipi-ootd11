-- 自由搭配评论：复用 comments 表，新增 outfit_id 外键
-- 说明：评论默认 status='approved'（无需审核，直接可见），管理员可另行删除不良评论。
-- 幂等：可重复执行。

-- 1) look_id 放宽为可空（一条评论要么关联搭配方案 look，要么关联自由搭配 outfit）
alter table public.comments alter column look_id drop not null;

-- 2) 新增自由搭配外键
alter table public.comments add column if not exists outfit_id bigint references public.outfits(id) on delete cascade;

-- 3) 约束：look_id 与 outfit_id 至少有一个非空（先删后建，保证幂等）
alter table public.comments drop constraint if exists comments_target_check;
alter table public.comments add constraint comments_target_check check (look_id is not null or outfit_id is not null);

-- 4) 索引
create index if not exists idx_comments_outfit on public.comments(outfit_id);
