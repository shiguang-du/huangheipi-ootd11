-- ============================================================
-- 用户头像 + 封禁字段 + 管理员可更新任意用户（封号）
-- ------------------------------------------------------------
-- ① avatar  text：头像（前端 canvas 压缩后的 data URL base64；管理员头像固定为 logo，不用此字段）
-- ② banned  boolean：账号是否被封禁（网关请求入口统一拦截，封号后无法再调用任何接口）
-- ③ RLS：users_update_self 只允许改自己，管理员封别人的号会被挡；
--        新增 users_update_admin，仅 is_admin() 可更新任意行（多条 UPDATE 策略按 OR 合并）
-- ============================================================

alter table public.users add column if not exists avatar text;
alter table public.users add column if not exists banned boolean not null default false;

drop policy if exists "users_update_admin" on public.users;
create policy "users_update_admin" on public.users
  for update using (is_admin()) with check (is_admin());
