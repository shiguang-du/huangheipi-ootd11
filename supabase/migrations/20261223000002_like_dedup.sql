-- ============================================================
-- 点赞去重：每个用户对同一目标（自由搭配 / 好物）最多记一次赞
-- 再次点击可取消点赞（小红书 / 抖音式切换），likes 列同步 ±1
-- 增量迁移，幂等，可重复运行
-- ============================================================

-- 1) 点赞记录表：主键即唯一约束，保证 (user_id, target_type, target_id) 不重复
create table if not exists public.likes (
  user_id uuid not null references public.users(id) on delete cascade,
  target_type text not null check (target_type in ('outfit', 'item')),
  target_id bigint not null,
  created_at timestamptz not null default now(),
  primary key (user_id, target_type, target_id)
);
create index if not exists idx_likes_target on public.likes(target_type, target_id);
alter table public.likes enable row level security;
-- 仅通过 security definer 函数读写，不对外暴露 RLS 策略

-- 2) 旧版 like_outfit / like_item 返回 void，不能直接 create or replace 改返回类型，先删再建
drop function if exists public.like_outfit(bigint);
drop function if exists public.like_item(bigint);

-- 自由搭配点赞：切换（已赞→取消，未赞→点赞），返回当前是否已赞
create or replace function public.like_outfit(target_id bigint) returns boolean
language plpgsql security definer
as $$
declare
  v_uid uuid := auth.uid();
  v_liked boolean;
begin
  if v_uid is null then raise exception '请先登录'; end if;
  if not exists (select 1 from public.outfits where id = target_id and is_public = 1 and status = 'approved') then
    raise exception '搭配不存在或未公开';
  end if;
  if exists (select 1 from public.likes where user_id = v_uid and target_type = 'outfit' and target_id = target_id) then
    delete from public.likes where user_id = v_uid and target_type = 'outfit' and target_id = target_id;
    update public.outfits set likes = greatest(0, likes - 1) where id = target_id;
    v_liked := false;
  else
    insert into public.likes (user_id, target_type, target_id) values (v_uid, 'outfit', target_id);
    update public.outfits set likes = likes + 1 where id = target_id;
    v_liked := true;
  end if;
  return v_liked;
end;
$$;

-- 3) 好物点赞：同样去重切换
create or replace function public.like_item(target_id bigint) returns boolean
language plpgsql security definer
as $$
declare
  v_uid uuid := auth.uid();
  v_liked boolean;
begin
  if v_uid is null then raise exception '请先登录'; end if;
  if not exists (select 1 from public.items where id = target_id and status = 'approved') then
    raise exception '好物不存在或未通过审核';
  end if;
  if exists (select 1 from public.likes where user_id = v_uid and target_type = 'item' and target_id = target_id) then
    delete from public.likes where user_id = v_uid and target_type = 'item' and target_id = target_id;
    update public.items set likes = greatest(0, likes - 1) where id = target_id;
    v_liked := false;
  else
    insert into public.likes (user_id, target_type, target_id) values (v_uid, 'item', target_id);
    update public.items set likes = likes + 1 where id = target_id;
    v_liked := true;
  end if;
  return v_liked;
end;
$$;

-- 4) 当前用户已点赞的目标 id 列表（供列表/详情标记 liked_by_me）
create or replace function public.liked_ids(p_type text) returns bigint[]
language sql security definer stable
as $$
  select coalesce(array_agg(target_id), '{}'::bigint[])
  from public.likes
  where user_id = auth.uid() and target_type = p_type;
$$;

grant execute on function public.like_outfit(bigint) to authenticated;
grant execute on function public.like_item(bigint) to authenticated;
grant execute on function public.liked_ids(text) to anon, authenticated;
