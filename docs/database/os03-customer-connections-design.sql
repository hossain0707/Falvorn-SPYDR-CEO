-- Isolated candidate only. Apply after OS02; never automatically apply to production.
begin;
create table public.spydr_v3_connections(
 id uuid primary key,
 owner_id uuid not null,
 organization_id uuid not null,
 provider text not null check(provider='google.calendar'),
 state_hash text not null unique check(state_hash ~ '^[0-9a-f]{64}$'),
 status text not null default 'pending' check(status in ('pending','exchanging','active','failed','revoked')),
 secret_envelope text check(length(secret_envelope)<=12000),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 state_expires_at timestamptz not null default now()+interval '10 minutes',
 access_expires_at timestamptz,
 foreign key(owner_id,organization_id) references public.spydr_v2_organizations(owner_id,id) on delete restrict,
 check(state_expires_at>created_at and state_expires_at<=created_at+interval '10 minutes'),
 check((status in ('pending','exchanging') and secret_envelope is not null and access_expires_at is null)
 or (status='active' and secret_envelope is not null and access_expires_at is not null)
 or (status in ('failed','revoked') and secret_envelope is null))
);
create index spydr_v3_connections_scope_idx on public.spydr_v3_connections(owner_id,organization_id,created_at desc);
alter table public.spydr_v3_connections enable row level security;
revoke all on public.spydr_v3_connections from public,anon,authenticated,service_role;
grant select on public.spydr_v3_connections to service_role;
grant insert(id,owner_id,organization_id,provider,state_hash,secret_envelope) on public.spydr_v3_connections to service_role;
grant update(status,secret_envelope,access_expires_at,updated_at) on public.spydr_v3_connections to service_role;
create function public.spydr_v3_connection_transition() returns trigger language plpgsql set search_path to 'pg_catalog','public' as $$
begin
 if tg_op='INSERT' then
  perform pg_advisory_xact_lock(hashtextextended('spydr-v3-oauth-start',0));
  if new.status<>'pending' or (select count(*) from public.spydr_v3_connections where owner_id=new.owner_id and created_at>=now()-interval '1 day')>=20 then raise exception 'Connection creation limit' using errcode='23514'; end if;
 elsif (old.status='pending' and new.status='exchanging' and old.state_expires_at>clock_timestamp())
 or (old.status='exchanging' and new.status in ('active','failed'))
 or (old.status in ('pending','exchanging','active') and new.status='revoked') then
  return new;
 else raise exception 'Invalid connection transition' using errcode='23514';
 end if;
 return new;
end $$;
revoke all on function public.spydr_v3_connection_transition() from public,anon,authenticated;
grant execute on function public.spydr_v3_connection_transition() to service_role;
create trigger spydr_v3_connection_transition before insert or update on public.spydr_v3_connections for each row execute function public.spydr_v3_connection_transition();
commit;
