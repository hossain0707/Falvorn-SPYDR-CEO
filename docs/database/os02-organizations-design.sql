-- DESIGN CANDIDATE ONLY. Do not apply to production or treat as migration history.
-- Validate on an isolated database before generating the final migration.
begin;
create table public.spydr_v2_organizations (
  id uuid primary key,
  owner_id uuid not null references auth.users(id) on delete restrict,
  name text not null check (char_length(trim(name)) between 2 and 120),
  kind text not null check (kind in ('business','software','research','idea','other')),
  goal text not null check (char_length(trim(goal)) between 10 and 3000),
  created_at timestamptz not null default now()
);
create index spydr_v2_organizations_owner_created_idx on public.spydr_v2_organizations(owner_id,created_at desc);
alter table public.spydr_v2_organizations enable row level security;
revoke all on table public.spydr_v2_organizations from public, anon, authenticated, service_role;
grant select, insert on table public.spydr_v2_organizations to service_role;
commit;
