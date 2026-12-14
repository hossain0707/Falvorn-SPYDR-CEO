-- Disposable CI only, after OS02 synthetic fixture.
insert into public.spydr_v3_tool_grants(id,owner_id,organization_id,mission_id,tool_id,resource,created_at,expires_at)
select '66666666-6666-4666-8666-666666666666',owner_id,organization_scope,id,'github.public_repository_metadata','example/project',now()-interval '20 minutes',now()-interval '10 minutes'
from public.spydr_v1_missions where organization_scope='11111111-1111-4111-8111-111111111111' limit 1;
set role service_role;
do $$
declare own uuid:='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'; a uuid:='11111111-1111-4111-8111-111111111111'; b uuid:='22222222-2222-4222-8222-222222222222';
ma uuid; g uuid:='77777777-7777-4777-8777-777777777777'; g2 uuid:='88888888-8888-4888-8888-888888888888'; expired uuid:='66666666-6666-4666-8666-666666666666'; n int;
begin
 select id into strict ma from public.spydr_v1_missions where organization_scope=a;
 update public.spydr_v1_missions set state=state||'{"status":"approved","decision":"approved"}'::jsonb where id=ma;
 begin
 insert into public.spydr_v3_tool_grants(id,owner_id,organization_id,mission_id,tool_id,resource) values(g,own,b,ma,'github.public_repository_metadata','example/project');
 raise exception 'Cross-workspace grant allowed';
 exception when foreign_key_violation then null; end;
 insert into public.spydr_v3_tool_grants(id,owner_id,organization_id,mission_id,tool_id,resource) values(g,own,a,ma,'github.public_repository_metadata','example/project'),(g2,own,a,ma,'github.public_repository_metadata','example/project');
 update public.spydr_v3_tool_grants set status='claimed',claimed_at=now() where id=g and status='ready' and expires_at>now();
 get diagnostics n=row_count; assert n=1;
 update public.spydr_v3_tool_grants set status='claimed',claimed_at=now() where id=g and status='ready' and expires_at>now();
 get diagnostics n=row_count; assert n=0;
 begin
 update public.spydr_v3_tool_grants set status='completed',finished_at=now() where id=g;
 raise exception 'Missing receipt allowed';
 exception when check_violation then null; end;
 update public.spydr_v3_tool_grants set status='completed',finished_at=now(),receipt='{"provider":"github","operation":"GET","result":{"stars":1}}' where id=g and status='claimed';
 begin
 update public.spydr_v3_tool_grants set status='ready',claimed_at=null,finished_at=null,receipt=null where id=g;
 raise exception 'Terminal grant could reopen';
 exception when check_violation then null; end;
 update public.spydr_v3_tool_grants set status='revoked',finished_at=now() where id=g2 and status='ready';
 begin
 update public.spydr_v3_tool_grants set status='claimed',claimed_at=now(),finished_at=null where id=g2;
 raise exception 'Revoked grant could execute';
 exception when check_violation then null; end;
 begin
 update public.spydr_v3_tool_grants set status='claimed',claimed_at=now() where id=expired;
 raise exception 'Expired grant could execute';
 exception when check_violation then null; end;
 begin
 update public.spydr_v3_tool_grants set resource='other/project' where id=g;
 raise exception 'Resource modification allowed';
 exception when insufficient_privilege then null; end;
 assert (select status='completed' and receipt is not null from public.spydr_v3_tool_grants where id=g);
 begin
  insert into public.spydr_v3_tool_grants(id,owner_id,organization_id,mission_id,tool_id,resource,auto_execute) values(gen_random_uuid(),own,a,ma,'github.public_repository_metadata','example/project',true);
  raise exception 'Unbound automatic grant allowed';
 exception when check_violation then null; end;
 g2:=gen_random_uuid();
 update public.spydr_v1_missions set state=state||jsonb_build_object('status','nexus2_running','nexus2',jsonb_build_object('nodes',jsonb_build_array(jsonb_build_object('status','tool_waiting','toolRequest',jsonb_build_object('id',g2,'toolId','github.public_repository_metadata','resource','example/project','status','pending'))))) where id=ma;
 insert into public.spydr_v3_tool_grants(id,owner_id,organization_id,mission_id,tool_id,resource,auto_execute) values(g2,own,a,ma,'github.public_repository_metadata','example/project',true);
 update public.spydr_v1_missions set state=jsonb_set(state,'{nexus2,nodes,0,toolRequest,status}','"declined"') where id=ma;
 begin
  update public.spydr_v3_tool_grants set status='claimed',claimed_at=now() where id=g2;
  raise exception 'Declined request automatically executed';
 exception when check_violation then null; end;
 update public.spydr_v3_tool_grants set status='revoked',finished_at=now() where id=g2;
 -- 1 already claimed today. Ten claims total; additional claim must fail.
 for i in 1..9 loop
  insert into public.spydr_v3_tool_grants(id,owner_id,organization_id,mission_id,tool_id,resource) values(gen_random_uuid(),own,a,ma,'npm.public_package_metadata','example') returning id into g2;
  update public.spydr_v3_tool_grants set status='claimed',claimed_at=now() where id=g2;
 end loop;
 insert into public.spydr_v3_tool_grants(id,owner_id,organization_id,mission_id,tool_id,resource) values(gen_random_uuid(),own,a,ma,'crossref.public_doi_metadata','10.1000/example') returning id into g2;
 begin
  update public.spydr_v3_tool_grants set status='claimed',claimed_at=now() where id=g2;
  raise exception 'Workspace daily claim cap bypass';
 exception when check_violation then null; end;
 assert (select count(*) from public.spydr_v3_tool_grants where organization_id=a and claimed_at is not null)=10;
end $$;
reset role;
do $$ begin
 assert not has_table_privilege('anon','public.spydr_v3_tool_grants','SELECT');
 assert not has_table_privilege('authenticated','public.spydr_v3_tool_grants','SELECT');
 assert not has_column_privilege('service_role','public.spydr_v3_tool_grants','resource','UPDATE');
 assert not has_column_privilege('service_role','public.spydr_v3_tool_grants','expires_at','INSERT');
end $$;
select 'PASS: OS03 scope, irreversible claim, expiry, revocation, receipt and privileges' as result;
