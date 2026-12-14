-- DESIGN CANDIDATE ONLY. Do not apply to production without explicit approval.
-- Requires the existing v1 tables/RPCs. CI uses clean synthetic PostgreSQL.
begin;
set local lock_timeout = '3s';
set local statement_timeout = '60s';
lock table public.spydr_v1_missions in access exclusive mode;
do $$ begin
 if exists(select 1 from public.spydr_v1_missions where state ? 'organizationId' or state ? 'localInference' or state#>>'{nexus2,background}'='true') then
  raise exception 'Release preflight failed: scoped or active mission exists';
 end if;
end $$;
create schema spydr_release_backup;
revoke all on schema spydr_release_backup from public, anon, authenticated, service_role;
create table spydr_release_backup.os02_pre_missions as select id,owner_id,state,version,created_at,updated_at from public.spydr_v1_missions;
alter table spydr_release_backup.os02_pre_missions enable row level security;
revoke all on spydr_release_backup.os02_pre_missions from public,anon,authenticated,service_role;

create table public.spydr_v2_organizations (
 id uuid primary key,
 owner_id uuid not null references auth.users(id) on delete restrict,
 name text not null check (char_length(trim(name)) between 2 and 120),
 kind text not null check (kind in ('business','software','research','idea','other')),
 goal text not null check (char_length(trim(goal)) between 10 and 3000),
 local_daily_limit integer not null default 100 check (local_daily_limit between 1 and 1000),
 cloud_daily_limit integer not null default 3 check (cloud_daily_limit between 0 and 10),
 permissions jsonb not null default '{"externalTools":false}'::jsonb check (permissions='{"externalTools":false}'::jsonb),
 created_at timestamptz not null default now(),
 unique(owner_id,id)
);
create index spydr_v2_organizations_owner_created_idx on public.spydr_v2_organizations(owner_id,created_at desc);
alter table public.spydr_v2_organizations enable row level security;
revoke all on public.spydr_v2_organizations from public, anon, authenticated, service_role;
grant select,insert on public.spydr_v2_organizations to service_role;

-- A relational composite FK enforces owner membership even for service-role writes.
-- Existing unscoped missions remain nullable and unchanged.
alter table public.spydr_v1_missions
 add column organization_scope uuid generated always as ((state->>'organizationId')::uuid) stored,
 add constraint spydr_v2_mission_owner_scope_fk foreign key (owner_id,organization_scope)
 references public.spydr_v2_organizations(owner_id,id) on delete restrict;
create index spydr_v2_mission_scope_updated_idx on public.spydr_v1_missions(owner_id,organization_scope,updated_at desc);
create function public.spydr_v2_guard_scope() returns trigger
language plpgsql set search_path to 'pg_catalog','public' as $$
begin
 if new.state ? 'organizationId' then
  if jsonb_typeof(new.state->'organizationId') is distinct from 'string'
     or new.state->>'organizationId' is distinct from ((new.state->>'organizationId')::uuid)::text then
   raise exception 'Invalid canonical workspace scope' using errcode='23514';
  end if;
 end if;
 if tg_op='UPDATE' then
  if (old.state->'organizationId') is distinct from (new.state->'organizationId')
    or (old.state ? 'organizationId' and old.owner_id is distinct from new.owner_id) then
   raise exception 'Mission workspace is immutable' using errcode='23514';
  end if;
 end if;
 return new;
end $$;
revoke all on function public.spydr_v2_guard_scope() from public, anon, authenticated;
grant execute on function public.spydr_v2_guard_scope() to service_role;
create trigger spydr_v2_guard_scope before insert or update on public.spydr_v1_missions
for each row execute function public.spydr_v2_guard_scope();

-- Reservation receipts are immutable and idempotent per job/provider.
-- Limits count provider attempts, not tokens or dollars; failed requests can consume an allowance.
create table public.spydr_v2_workspace_reservations(
 workspace_id uuid not null references public.spydr_v2_organizations(id) on delete restrict,
 job_id uuid not null,
 provider text not null check(provider in ('local','groq')),
 day date not null,
 primary key(workspace_id,job_id,provider)
);
create index spydr_v2_workspace_reservations_day_idx on public.spydr_v2_workspace_reservations(workspace_id,day,provider);
alter table public.spydr_v2_workspace_reservations enable row level security;
revoke all on public.spydr_v2_workspace_reservations from public,anon,authenticated,service_role;
grant select,insert on public.spydr_v2_workspace_reservations to service_role;
create function public.spydr_v2_reserve_workspace_call(p_owner uuid,p_scope uuid,p_mission uuid,p_job uuid,p_provider text)
returns boolean language plpgsql set search_path to 'pg_catalog','public' as $$
declare d date := (now() at time zone 'UTC')::date; cap integer;
begin
 if p_provider is null or p_provider not in ('local','groq') or p_owner is null or p_scope is null or p_mission is null or p_job is null then return false; end if;
 perform pg_advisory_xact_lock(hashtextextended('spydr-v2-workspace-'||p_scope::text,0));
 select case when p_provider='local' then o.local_daily_limit else o.cloud_daily_limit end into cap
 from public.spydr_v2_organizations o where o.owner_id=p_owner and o.id=p_scope;
 if not found then return false; end if;
 if not exists(select 1 from public.spydr_v1_missions m where m.id=p_mission and m.owner_id=p_owner and m.organization_scope=p_scope
   and m.state#>>'{localInference,id}'=p_job::text
   and m.state#>>'{localInference,status}'=case when p_provider='local' then 'running' else 'fallback' end) then return false; end if;
 if exists(select 1 from public.spydr_v2_workspace_reservations r where r.workspace_id=p_scope and r.job_id=p_job and r.provider=p_provider) then return true; end if;
 if (select count(*) from public.spydr_v2_workspace_reservations r where r.workspace_id=p_scope and r.day=d and r.provider=p_provider)>=cap then return false; end if;
 if p_provider='groq' and not coalesce(public.spydr_v1_reserve_call(p_owner),false) then return false; end if;
 insert into public.spydr_v2_workspace_reservations(workspace_id,job_id,provider,day) values(p_scope,p_job,p_provider,d);
 return true;
end $$;
revoke all on function public.spydr_v2_reserve_workspace_call(uuid,uuid,uuid,uuid,text) from public,anon,authenticated,service_role;
grant execute on function public.spydr_v2_reserve_workspace_call(uuid,uuid,uuid,uuid,text) to service_role;
do $$ begin
 if exists((select id,owner_id,state,version,created_at,updated_at from public.spydr_v1_missions except select * from spydr_release_backup.os02_pre_missions) union all (select * from spydr_release_backup.os02_pre_missions except select id,owner_id,state,version,created_at,updated_at from public.spydr_v1_missions)) then
 raise exception 'Original mission preservation check failed';
 end if;
end $$;
commit;
