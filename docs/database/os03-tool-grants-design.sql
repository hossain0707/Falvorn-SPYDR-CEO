-- Design candidate; NOT applied to production.
begin;
alter table public.spydr_v1_missions add constraint spydr_v3_mission_scope_unique unique(owner_id,organization_scope,id);
create table public.spydr_v3_tool_grants(
 id uuid primary key,
 owner_id uuid not null,
 organization_id uuid not null,
 mission_id uuid not null,
 tool_id text not null check(tool_id='github.public_repository_metadata'),
 resource text not null check(resource ~ '^[a-z0-9][a-z0-9-]{0,38}/[a-z0-9_.-]{1,100}$' and split_part(resource,'/',2) not in ('.','..')),
 status text not null default 'ready' check(status in ('ready','claimed','completed','failed','revoked')),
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
create index spydr_v3_tool_grants_scope_idx on public.spydr_v3_tool_grants(owner_id,organization_id,mission_id,created_at desc);
alter table public.spydr_v3_tool_grants enable row level security;
revoke all on public.spydr_v3_tool_grants from public,anon,authenticated,service_role;
grant select on public.spydr_v3_tool_grants to service_role;
grant insert(id,owner_id,organization_id,mission_id,tool_id,resource) on public.spydr_v3_tool_grants to service_role;
grant update(status,claimed_at,finished_at,receipt) on public.spydr_v3_tool_grants to service_role;
create function public.spydr_v3_grant_transition() returns trigger language plpgsql set search_path to 'pg_catalog','public' as $$
begin
 if tg_op='INSERT' then
  if new.status<>'ready' then raise exception 'Grant must start ready' using errcode='23514'; end if;
 elsif (old.status='ready' and new.status='claimed' and old.expires_at>clock_timestamp())
    or (old.status='ready' and new.status='revoked')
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
