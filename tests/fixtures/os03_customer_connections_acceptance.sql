-- Synthetic DB fixture only.
set role service_role;
do $$
declare own uuid:='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'; a uuid:='11111111-1111-4111-8111-111111111111'; g uuid:=gen_random_uuid(); foreign_scope uuid:='33333333-3333-4333-8333-333333333333';
begin
 begin
  insert into public.spydr_v3_connections(id,owner_id,organization_id,provider,state_hash,secret_envelope) values(g,own,foreign_scope,'google.calendar',repeat('a',64),'synthetic-envelope');
  raise exception 'Cross-owner connection allowed';
 exception when foreign_key_violation then null; end;
 insert into public.spydr_v3_connections(id,owner_id,organization_id,provider,state_hash,secret_envelope) values(g,own,a,'google.calendar',repeat('a',64),'synthetic-envelope');
 update public.spydr_v3_connections set status='exchanging' where id=g;
 update public.spydr_v3_connections set status='active',secret_envelope='synthetic-token-envelope',access_expires_at=now()+interval '1 hour' where id=g;
 begin
  update public.spydr_v3_connections set status='pending',access_expires_at=null where id=g;
  raise exception 'Replayed OAuth state allowed';
 exception when check_violation then null; end;
 update public.spydr_v3_connections set status='revoked',secret_envelope=null where id=g;
 assert (select secret_envelope is null from public.spydr_v3_connections where id=g);
 begin
  update public.spydr_v3_connections set status='active',secret_envelope='synthetic' where id=g;
  raise exception 'Revoked connection reactivated';
 exception when check_violation then null; end;
end $$;
reset role;
do $$ begin
 assert not has_table_privilege('anon','public.spydr_v3_connections','SELECT');
 assert not has_table_privilege('authenticated','public.spydr_v3_connections','SELECT');
 assert not has_column_privilege('service_role','public.spydr_v3_connections','organization_id','UPDATE');
end $$;
select 'PASS: customer connection ownership, one-time state transitions and disconnection' as result;
