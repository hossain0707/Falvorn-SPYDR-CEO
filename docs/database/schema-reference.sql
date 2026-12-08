-- Reconstructed from live schema catalog, 2026-12-09.
-- Reference for clean isolated recovery only. DO NOT apply to existing production blindly.
-- Requires Supabase auth.users and pre-provisioned roles.
create table public.spydr_v1_missions (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 state jsonb not null check (jsonb_typeof(state)='object'),
 version bigint not null default 0 check(version>=0),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index spydr_v1_owner_updated_idx on public.spydr_v1_missions(owner_id,updated_at desc);
create table public.spydr_v1_usage(
 owner_id uuid not null references auth.users(id) on delete cascade,
 day date not null,
 calls integer not null check(calls>=0),
 primary key(owner_id,day)
);
alter table public.spydr_v1_missions enable row level security;
alter table public.spydr_v1_usage enable row level security;
revoke all on public.spydr_v1_missions,public.spydr_v1_usage from public,anon,authenticated;
grant select,insert,update on public.spydr_v1_missions,public.spydr_v1_usage to service_role;
create or replace function public.spydr_v1_create_mission(p_owner uuid,p_state jsonb)
returns uuid language plpgsql set search_path to 'pg_catalog','public' as $function$
declare v_id uuid;
begin
 perform pg_advisory_xact_lock(hashtext('spydr-mission-'||p_owner::text));
 if (select count(*) from public.spydr_v1_missions where owner_id=p_owner)>=30 then return null; end if;
 insert into public.spydr_v1_missions(owner_id,state) values(p_owner,p_state) returning id into v_id;
 return v_id;
end $function$;
create or replace function public.spydr_v1_reserve_call(p_owner uuid)
returns boolean language plpgsql set search_path to 'pg_catalog','public' as $function$
declare d date := (now() at time zone 'UTC')::date; c integer;
begin
 perform pg_advisory_xact_lock(hashtext('spydr-v1-global-daily-quota'));
 if (select coalesce(sum(calls),0) from public.spydr_v1_usage where day=d)>=25 then return false; end if;
 select calls into c from public.spydr_v1_usage where owner_id=p_owner and day=d;
 if coalesce(c,0)>=10 then return false; end if;
 insert into public.spydr_v1_usage(owner_id,day,calls) values(p_owner,d,1)
 on conflict(owner_id,day) do update set calls=public.spydr_v1_usage.calls+1;
 return true;
end $function$;
revoke all on function public.spydr_v1_create_mission(uuid,jsonb),public.spydr_v1_reserve_call(uuid) from public,anon,authenticated;
grant execute on function public.spydr_v1_create_mission(uuid,jsonb),public.spydr_v1_reserve_call(uuid) to service_role;
