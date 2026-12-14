-- Design candidate; NOT applied to production.
begin;
alter table public.spydr_v1_missions add constraint spydr_v3_mission_scope_unique unique(owner_id,organization_scope,id);
create table public.spydr_v3_tool_grants(
 id uuid primary key,
 owner_id uuid not null,
 organization_id uuid not null,
 mission_id uuid not null,
 tool_id text not null check(tool_id in ('github.public_repository_metadata','npm.public_package_metadata','crossref.public_doi_metadata','google.calendar_list_summary','mcp.reviewed_public_lookup')),
 resource text not null check(length(resource)<=160 and (
 (tool_id='github.public_repository_metadata' and resource ~ '^[a-z0-9][a-z0-9-]{0,38}/[a-z0-9_.-]{1,100}$' and split_part(resource,'/',2) not in ('.','..'))
 or (tool_id='npm.public_package_metadata' and length(resource)<=120 and resource ~ '^(@[a-z0-9][a-z0-9._-]*/)?[a-z0-9][a-z0-9._-]*$')
 or (tool_id='crossref.public_doi_metadata' and resource ~ '^10\.[0-9]{4,9}/[a-z0-9._;()/:+-]+$' and resource !~ '(^|/)\.{1,2}(/|$)')
 or (tool_id='google.calendar_list_summary' and resource ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$')
 or (tool_id='mcp.reviewed_public_lookup' and resource ~ '^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$'))),
 status text not null default 'ready' check(status in ('ready','claimed','completed','failed','revoked')),
 auto_execute boolean not null default false,
 created_at timestamptz not null default now(),
 expires_at timestamptz not null default (now()+interval '10 minutes'),
 claimed_at timestamptz,
 finished_at timestamptz,
 receipt jsonb,
 foreign key(owner_id,organization_id,mission_id) references public.spydr_v1_missions(owner_id,organization_scope,id) on delete restrict,
 check(expires_at>created_at and expires_at<=created_at+interval '10 minutes'),
 check((status='ready' and claimed_at is null and finished_at is null and receipt is null)
 or (status='claimed' and claimed_at is not null and finished_at is null and receipt is null)
 or (status='revoked' and claimed_at is null and finished_at is not null and receipt is null)
 or (status in ('completed','failed') and claimed_at is not null and finished_at is not null and receipt is not null and jsonb_typeof(receipt)='object' and octet_length(receipt::text)<=4096))
);
create index spydr_v3_tool_grants_created_idx on public.spydr_v3_tool_grants(created_at);
create index spydr_v3_tool_grants_claimed_idx on public.spydr_v3_tool_grants(claimed_at) where claimed_at is not null;
create index spydr_v3_tool_grants_scope_idx on public.spydr_v3_tool_grants(owner_id,organization_id,mission_id,created_at desc);
alter table public.spydr_v3_tool_grants enable row level security;
revoke all on public.spydr_v3_tool_grants from public,anon,authenticated,service_role;
grant select on public.spydr_v3_tool_grants to service_role;
grant insert(id,owner_id,organization_id,mission_id,tool_id,resource,auto_execute) on public.spydr_v3_tool_grants to service_role;
grant update(status,claimed_at,finished_at,receipt) on public.spydr_v3_tool_grants to service_role;
create function public.spydr_v3_grant_transition() returns trigger language plpgsql set search_path to 'pg_catalog','public' as $$
declare day_start timestamptz:=date_trunc('day',now() at time zone 'UTC') at time zone 'UTC';
begin
 -- Global lock then owner/workspace accounting. Count all issued grants (even revoked)
 -- and claimed attempts; protect free provider quotas and prevent unbounded grants.
 if tg_op='INSERT' then
  perform pg_advisory_xact_lock(hashtextextended('spydr-v3-tool-budget',0));
  if (select count(*) from public.spydr_v3_tool_grants where owner_id=new.owner_id and created_at>=day_start)>=60
     or (select count(*) from public.spydr_v3_tool_grants where organization_id=new.organization_id and created_at>=day_start)>=20
     or (select count(*) from public.spydr_v3_tool_grants where created_at>=day_start)>=200 then
    raise exception 'Tool grant daily budget reached' using errcode='23514';
  end if;
  if new.status<>'ready' then raise exception 'Grant must start ready' using errcode='23514'; end if;
  if new.auto_execute and not exists(
   select 1 from public.spydr_v1_missions m where m.id=new.mission_id and m.owner_id=new.owner_id and m.organization_scope=new.organization_id and m.state->>'decision'='approved' and m.state->>'status'='nexus2_running'
   and exists(select 1 from jsonb_array_elements(coalesce(m.state#>'{nexus2,nodes}','[]'::jsonb)) n where n->>'status'='tool_waiting' and n#>>'{toolRequest,status}'='pending' and n#>>'{toolRequest,id}'=new.id::text and n#>>'{toolRequest,toolId}'=new.tool_id and n#>>'{toolRequest,resource}'=new.resource) for share
  ) then raise exception 'Automatic grant requires exact pending agent request' using errcode='23514'; end if;
 elsif old.status='ready' and new.status='claimed' and old.expires_at>clock_timestamp() then
  perform pg_advisory_xact_lock(hashtextextended('spydr-v3-tool-budget',0));
  if not exists(select 1 from public.spydr_v1_missions m where m.id=new.mission_id and m.owner_id=new.owner_id and m.organization_scope=new.organization_id and m.state->>'decision'='approved' and m.state->>'status' in ('approved','nexus_running','nexus2_running','completed') for share) then
    raise exception 'Mission approval required' using errcode='23514'; end if;
  if new.auto_execute and not exists(
   select 1 from public.spydr_v1_missions m where m.id=new.mission_id and m.owner_id=new.owner_id and m.organization_scope=new.organization_id and m.state->>'decision'='approved' and m.state->>'status'='nexus2_running'
   and exists(select 1 from jsonb_array_elements(coalesce(m.state#>'{nexus2,nodes}','[]'::jsonb)) n where n->>'status'='tool_waiting' and n#>>'{toolRequest,status}'='pending' and n#>>'{toolRequest,id}'=new.id::text and n#>>'{toolRequest,toolId}'=new.tool_id and n#>>'{toolRequest,resource}'=new.resource) for share
  ) then raise exception 'Agent request is no longer pending' using errcode='23514'; end if;
  if (select count(*) from public.spydr_v3_tool_grants where owner_id=new.owner_id and claimed_at>=day_start)>=30
     or (select count(*) from public.spydr_v3_tool_grants where organization_id=new.organization_id and claimed_at>=day_start)>=10
     or (select count(*) from public.spydr_v3_tool_grants where claimed_at>=day_start)>=50 then
    raise exception 'Tool execution daily budget reached' using errcode='23514'; end if;
  return new;
 elsif (old.status='ready' and new.status='revoked')
    or (old.status='claimed' and new.status in ('completed','failed') and old.claimed_at=new.claimed_at) then
  return new;
 else raise exception 'Invalid grant transition' using errcode='23514';
 end if;
 return new;
end $$;
revoke all on function public.spydr_v3_grant_transition() from public,anon,authenticated;
grant execute on function public.spydr_v3_grant_transition() to service_role;
create trigger spydr_v3_grant_transition before insert or update on public.spydr_v3_tool_grants for each row execute function public.spydr_v3_grant_transition();
commit;
