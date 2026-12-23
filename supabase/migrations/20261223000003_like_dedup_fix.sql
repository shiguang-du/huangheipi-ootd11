-- ============================================================
-- 修复 20261223000002_like_dedup.sql 中 like_outfit / like_item
-- 参数名 target_id 与 public.likes.target_id 列名冲突导致的歧义错误：
--   ERROR: column reference "target_id" is ambiguous
-- 将参数更名为 p_target_id，并重建两个函数（幂等）。
-- ============================================================

drop function if exists public.like_outfit(bigint);
drop function if exists public.like_item(bigint);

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

grant execute on function public.like_outfit(bigint) to authenticated;
grant execute on function public.like_item(bigint) to authenticated;
