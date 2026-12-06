-- TerraMove Tours: database setup for upcoming trips and the admin page.
--
-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- It is safe to run again; it only creates what is missing and refreshes policies.

-- ---------------------------------------------------------------------------
-- Admins: the only people allowed to add, edit or delete trips.
-- Add someone by creating their user under Authentication -> Users, then:
--   insert into public.admins (user_id, email)
--   select id, email from auth.users where email = 'their@email.com';
-- ---------------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

drop policy if exists "Admins can see their own row" on public.admins;
create policy "Admins can see their own row" on public.admins
  for select to authenticated using (user_id = auth.uid());

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------------------------------------------------------------------------
-- Trips
-- ---------------------------------------------------------------------------
create table if not exists public.trips (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(title) between 3 and 120),
  type text not null check (type in ('hike', 'camping', 'city', 'retreat', 'day-trip')),
  start_date date not null,
  end_date date check (end_date is null or end_date >= start_date),
  location text not null,
  meeting_point text not null,
  price_rwf integer not null check (price_rwf >= 0),
  capacity integer not null check (capacity > 0),
  booked integer not null default 0 check (booked >= 0),
  level text not null check (level in ('Easy', 'Moderate', 'Challenging')),
  summary text not null,
  included text[] not null default '{}',
  bring text[] not null default '{}',
  image text not null,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists trips_start_date_idx on public.trips (start_date);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trips_touch_updated_at on public.trips;
create trigger trips_touch_updated_at
  before update on public.trips
  for each row execute function public.touch_updated_at();

alter table public.trips enable row level security;

-- Everyone can read published trips; admins can also read drafts.
drop policy if exists "Anyone can read published trips" on public.trips;
create policy "Anyone can read published trips" on public.trips
  for select to anon, authenticated using (published or public.is_admin());

drop policy if exists "Admins can add trips" on public.trips;
create policy "Admins can add trips" on public.trips
  for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins can edit trips" on public.trips;
create policy "Admins can edit trips" on public.trips
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can delete trips" on public.trips;
create policy "Admins can delete trips" on public.trips
  for delete to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Trip photos: public to view, only admins can upload. Max 5 MB, images only.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('trip-images', 'trip-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins can upload trip images" on storage.objects;
create policy "Admins can upload trip images" on storage.objects
  for insert to authenticated with check (bucket_id = 'trip-images' and public.is_admin());

drop policy if exists "Admins can replace trip images" on storage.objects;
create policy "Admins can replace trip images" on storage.objects
  for update to authenticated using (bucket_id = 'trip-images' and public.is_admin());

drop policy if exists "Admins can delete trip images" on storage.objects;
create policy "Admins can delete trip images" on storage.objects
  for delete to authenticated using (bucket_id = 'trip-images' and public.is_admin());

-- ---------------------------------------------------------------------------
-- Table access for the website. Newer Supabase projects don't grant this
-- automatically. Row-level security above still decides which rows each
-- user may read or change.
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.trips to anon, authenticated;
grant insert, update, delete on public.trips to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
