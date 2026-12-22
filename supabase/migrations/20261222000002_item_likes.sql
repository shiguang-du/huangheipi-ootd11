-- ============================================================
-- 单品/好物 · 点赞功能（增量迁移，幂等，可重复运行）
-- 需求：好物要「管理员审核通过」后，才能被点赞。
-- ============================================================

-- 1) items 增加点赞数列
alter table public.items
  add column if not exists likes integer not null default 0;

-- 2) 点赞函数：仅当 status='approved'（审核通过）才 +1，未通过/待审核一律不计数
create or replace function public.like_item(target_id bigint) returns void
language plpgsql security definer
as $$
begin
  update public.items
     set likes = likes + 1
   where id = target_id and status = 'approved';
end;
$$;
grant execute on function public.like_item(bigint) to authenticated;
