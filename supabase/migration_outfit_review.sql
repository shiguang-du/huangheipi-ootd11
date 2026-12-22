-- ============================================================
-- 自由搭配审核功能 · 增量迁移脚本
-- 适用：已按旧版 setup.sql 部署过的项目（全新安装请直接运行 setup.sql，无需本脚本）
-- 用法：Supabase Dashboard → SQL Editor → 粘贴全部内容 → Run
-- 说明：可重复运行，幂等，不改动历史搭配数据
-- ============================================================

-- 1) outfits 增加审核状态列；历史数据默认 approved，不影响已公开搭配的展示
alter table public.outfits
  add column if not exists status text not null default 'approved' check (status in ('pending','approved','rejected'));

-- 2) 索引：广场按 is_public + status 过滤，管理员按 status 筛选
drop index if exists idx_outfits_public;
create index if not exists idx_outfits_public on public.outfits(is_public, status, id);
create index if not exists idx_outfits_status on public.outfits(status);

-- 3) 点赞函数：只允许给「已通过审核的公开搭配」点赞
create or replace function public.like_outfit(target_id bigint) returns void
language plpgsql security definer
as $$
begin
  update public.outfits
     set likes = likes + 1
   where id = target_id and is_public = 1 and status = 'approved';
end;
$$;
grant execute on function public.like_outfit(bigint) to authenticated;

-- 4) RLS：广场读出需 is_public=1 且 status=approved；作者可读自己全部；管理员可读全部
drop policy if exists "outfits_select" on public.outfits;
create policy "outfits_select" on public.outfits for select
  using ((is_public = 1 and status = 'approved') or is_admin() or user_id = auth.uid());

-- 5) 设置管理员（按需执行，把目标用户先注册登录，再执行下面对应语句）
-- 提升为管理员：
--   update public.users set role = 'admin' where username = 'student01';
-- 撤销管理员：
--   update public.users set role = 'user' where username = 'student01';

-- ============================================================
-- 完成。前端行为：
--   · 用户勾选"同步到广场"保存搭配 → status=pending，仅本人可见
--   · 管理员在「管理后台 → 自由搭配审核」通过/拒绝
--   · 通过后 status=approved → 进入搭配广场，可被点赞
-- ============================================================
