-- Prep meal planner — database setup.
-- Paste this whole file into Supabase → SQL Editor → New query, then click "Run".
-- Safe to run again: it only creates what's missing.

-- 1) Display names (shown on recipes people share)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '' check (char_length(name) <= 40)
);

-- 2) Recipes. Each person's recipes are private unless "shared" is on.
create table if not exists public.recipes (
  id text primary key check (char_length(id) <= 64),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  shared boolean not null default false,
  updated_at timestamptz not null default now()
);
create index if not exists recipes_user_idx on public.recipes(user_id);
create index if not exists recipes_shared_idx on public.recipes(shared) where shared;

-- 3) Each person's meal plan, grocery checkmarks and settings (one row per person)
create table if not exists public.user_state (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  plan jsonb not null default '{}'::jsonb,
  grocery jsonb not null default '{}'::jsonb,
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 4) Admins can remove anyone's recipe from the shared book.
--    Nobody can add themselves here from the app; you add yourself once (README step 5).
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

-- Row-level security: the rules that keep everyone's data private.
alter table public.profiles   enable row level security;
alter table public.recipes    enable row level security;
alter table public.user_state enable row level security;
alter table public.admins     enable row level security;

drop policy if exists "profiles: signed-in users can read names" on public.profiles;
create policy "profiles: signed-in users can read names" on public.profiles
  for select to authenticated using (true);
drop policy if exists "profiles: you can create yours" on public.profiles;
create policy "profiles: you can create yours" on public.profiles
  for insert to authenticated with check (id = auth.uid());
drop policy if exists "profiles: you can edit yours" on public.profiles;
create policy "profiles: you can edit yours" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "recipes: read yours and shared ones" on public.recipes;
create policy "recipes: read yours and shared ones" on public.recipes
  for select to authenticated using (user_id = auth.uid() or shared);
drop policy if exists "recipes: add your own" on public.recipes;
create policy "recipes: add your own" on public.recipes
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "recipes: edit your own" on public.recipes;
create policy "recipes: edit your own" on public.recipes
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "recipes: delete your own" on public.recipes;
create policy "recipes: delete your own" on public.recipes
  for delete to authenticated using (user_id = auth.uid());
drop policy if exists "recipes: admins can moderate the book" on public.recipes;
-- Admins remove a recipe from the shared book through this function
-- (it only flips "shared" off, and only for admins; it never reveals private recipes).
create or replace function public.admin_unshare(rid text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.admins a where a.user_id = auth.uid()) then
    raise exception 'not allowed';
  end if;
  update public.recipes set shared = false where id = rid;
end $$;
revoke all on function public.admin_unshare(text) from public, anon;
grant execute on function public.admin_unshare(text) to authenticated;

drop policy if exists "state: only you" on public.user_state;
create policy "state: only you" on public.user_state
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "admins: see if you are one" on public.admins;
create policy "admins: see if you are one" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- 5) Photo storage: anyone can view a photo by its link; you can only add/remove your own.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 3145728, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 3145728, allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "photos: upload to your folder" on storage.objects;
create policy "photos: upload to your folder" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "photos: update your files" on storage.objects;
create policy "photos: update your files" on storage.objects
  for update to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "photos: delete your files" on storage.objects;
create policy "photos: delete your files" on storage.objects
  for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
