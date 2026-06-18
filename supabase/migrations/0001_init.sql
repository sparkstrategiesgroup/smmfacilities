-- SMM Facilities Digital Asset Dictionary — initial schema
--
-- Two domains:
--   1. assets          — the digital asset dictionary (metadata + Dropbox links)
--   2. website_pages    \
--      copy_elements    / — the website copy-rewrite tracker
--
-- Access model: OPEN (no login). RLS is ENABLED, with permissive policies so the
-- app's anon/publishable key can read & write. To lock this down later, replace
-- the `using (true)` policies with auth-based ones (see note at the bottom) and
-- add Supabase Auth in the client.

-- ── Helper: keep updated_at fresh on every UPDATE ───────────────────────────
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ── assets ──────────────────────────────────────────────────────────────────
create table if not exists public.assets (
  id            text primary key,
  position      integer not null default 0,
  name          text   not null default '',
  description   text   not null default '',
  category      text   not null check (category in ('cvpa','template','brand','logo','website','social','audit')),
  vertical      text   not null check (vertical in ('all','commercial-cleaning','ifm','general')),
  size          text   not null default '—',
  dimensions    text,
  format        text[] not null default '{}',
  where_to_use  text   not null default '',
  dropbox_link  text   not null default '',
  tags          text[] not null default '{}',
  last_updated  text   not null default '',
  status        text   not null default 'in-progress' check (status in ('active','needs-work','critical','in-progress')),
  assigned_to   text   not null default 'Unassigned'  check (assigned_to in ('Chris','Karina','Unassigned')),
  total_hours   numeric not null default 0,
  approval      text   not null default 'pending'     check (approval in ('pending','approved','denied')),
  client_notes  text   not null default '',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists assets_category_idx    on public.assets (category);
create index if not exists assets_vertical_idx     on public.assets (vertical);
create index if not exists assets_assigned_to_idx  on public.assets (assigned_to);
create index if not exists assets_tags_idx         on public.assets using gin (tags);

drop trigger if exists assets_set_updated_at on public.assets;
create trigger assets_set_updated_at
  before update on public.assets
  for each row execute function public.set_updated_at();

-- ── website_pages ───────────────────────────────────────────────────────────
create table if not exists public.website_pages (
  id          text primary key,
  position    integer not null default 0,
  page_name   text not null default '',
  url         text not null default '',
  description text not null default '',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

drop trigger if exists website_pages_set_updated_at on public.website_pages;
create trigger website_pages_set_updated_at
  before update on public.website_pages
  for each row execute function public.set_updated_at();

-- ── copy_elements ───────────────────────────────────────────────────────────
create table if not exists public.copy_elements (
  id             text primary key,
  page_id        text not null references public.website_pages (id) on delete cascade,
  position       integer not null default 0,
  section        text not null default '',
  element_type   text not null default '',
  current_copy   text not null default '',
  rewritten_copy text not null default '',
  word_count     integer not null default 0,
  issues         text not null default '',
  priority       text not null default 'Medium'    check (priority in ('Low','Medium','High','Critical')),
  status         text not null default 'To Review' check (status in ('Keep','To Review','Rewrite','Create Content')),
  approval       text not null default 'pending'   check (approval in ('pending','approved','denied')),
  client_notes   text not null default '',
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists copy_elements_page_id_idx on public.copy_elements (page_id);

drop trigger if exists copy_elements_set_updated_at on public.copy_elements;
create trigger copy_elements_set_updated_at
  before update on public.copy_elements
  for each row execute function public.set_updated_at();

-- ── Row Level Security — OPEN access ────────────────────────────────────────
-- RLS is on (so Supabase advisors stay happy) but the policies grant the public
-- anon role full access, because this app is intentionally open to anyone with
-- the link. The service_role key (server-side) always bypasses RLS.
alter table public.assets        enable row level security;
alter table public.website_pages enable row level security;
alter table public.copy_elements enable row level security;

drop policy if exists "assets open access"        on public.assets;
drop policy if exists "website_pages open access"  on public.website_pages;
drop policy if exists "copy_elements open access"  on public.copy_elements;

create policy "assets open access"       on public.assets        for all using (true) with check (true);
create policy "website_pages open access" on public.website_pages for all using (true) with check (true);
create policy "copy_elements open access" on public.copy_elements for all using (true) with check (true);

-- To require login instead, drop the policies above and use e.g.:
--   create policy "assets authed" on public.assets for all
--     to authenticated using (true) with check (true);
