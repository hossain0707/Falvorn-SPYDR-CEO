-- Synthetic two-domain and cross-owner checks, no production data.
set role service_role;
do $$
declare
 own uuid := 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'; other uuid := 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
 a uuid := '11111111-1111-4111-8111-111111111111'; b uuid := '22222222-2222-4222-8222-222222222222';
 foreign_scope uuid := '33333333-3333-4333-8333-333333333333';
 j uuid := '44444444-4444-4444-8444-444444444444'; j2 uuid := '55555555-5555-4555-8555-555555555555';
 ma uuid; mb uuid; legacy uuid; d date := (now() at time zone 'UTC')::date;
begin
 insert into public.spydr_v2_organizations(id,owner_id,name,kind,goal,local_daily_limit,cloud_daily_limit)
 values (a,own,'Delivery','business','Develop delivery services',1,1),(b,own,'Research','research','Validate research methods',1,1),(foreign_scope,other,'Foreign','software','Develop software systems',1,1);
 ma:=public.spydr_v1_create_mission(own,jsonb_build_object('organizationId',a,'localInference',jsonb_build_object('id',j,'status','running')));
 mb:=public.spydr_v1_create_mission(own,jsonb_build_object('organizationId',b,'localInference',jsonb_build_object('id',j,'status','running')));
 legacy:=public.spydr_v1_create_mission(own,'{"title":"Legacy"}');
 assert (select count(*) from public.spydr_v1_missions where owner_id=own and organization_scope=a)=1;
 assert (select count(*) from public.spydr_v1_missions where owner_id=own and organization_scope=b)=1;
 assert (select organization_scope is null from public.spydr_v1_missions where id=legacy);
 begin
  perform public.spydr_v1_create_mission(own,jsonb_build_object('organizationId',foreign_scope));
  raise exception 'Cross-owner insertion was not rejected';
 exception when foreign_key_violation then null;
 end;
 begin
  update public.spydr_v1_missions set state=jsonb_set(state,'{organizationId}',to_jsonb(b)) where id=ma;
  raise exception 'Workspace reassignment was not rejected';
 exception when check_violation then null;
 end;
 begin
  update public.spydr_v1_missions set state=state-'organizationId' where id=ma;
  raise exception 'Scope removal was not rejected';
 exception when check_violation then null;
 end;
 assert not public.spydr_v2_reserve_workspace_call(other,a,ma,j,'local');
 assert not public.spydr_v2_reserve_workspace_call(own,b,ma,j,'local');
 assert not public.spydr_v2_reserve_workspace_call(own,a,ma,j2,'local');
 assert public.spydr_v2_reserve_workspace_call(own,a,ma,j,'local');
 assert public.spydr_v2_reserve_workspace_call(own,a,ma,j,'local');
 assert public.spydr_v2_reserve_workspace_call(own,b,mb,j,'local');
 update public.spydr_v1_missions set state=jsonb_set(state,'{localInference,id}',to_jsonb(j2)) where id=ma;
 assert not public.spydr_v2_reserve_workspace_call(own,a,ma,j2,'local');
 assert not public.spydr_v2_reserve_workspace_call(own,a,ma,j2,'groq');
 update public.spydr_v1_missions set state=jsonb_set(state,'{localInference,status}','"fallback"') where id in(ma,mb);
 assert public.spydr_v2_reserve_workspace_call(own,a,ma,j2,'groq');
 assert public.spydr_v2_reserve_workspace_call(own,a,ma,j2,'groq');
 assert public.spydr_v2_reserve_workspace_call(own,b,mb,j,'groq');
 assert (select calls from public.spydr_v1_usage where owner_id=own and day=d)=2;
 update public.spydr_v1_missions set state=jsonb_set(state,'{localInference,id}',to_jsonb(j)) where id=ma;
 assert not public.spydr_v2_reserve_workspace_call(own,a,ma,j,'groq');
 assert (select count(*) from public.spydr_v2_workspace_reservations where workspace_id=a)=2;
 assert (select permissions='{"externalTools":false}'::jsonb from public.spydr_v2_organizations where id=a);
 begin
  insert into public.spydr_v2_organizations(id,owner_id,name,kind,goal,permissions) values(gen_random_uuid(),own,'Invalid','business','Synthetic rejected grant','{"externalTools":true}');
  raise exception 'External tool permission bypass';
 exception when check_violation then null;
 end;
end $$;
reset role;
do $$ begin
 assert not has_table_privilege('anon','public.spydr_v2_organizations','SELECT');
 assert not has_table_privilege('authenticated','public.spydr_v2_workspace_reservations','SELECT');
 assert not has_function_privilege('authenticated','public.spydr_v2_reserve_workspace_call(uuid,uuid,uuid,uuid,text)','EXECUTE');
end $$;
select 'PASS: isolated PostgreSQL two-domain membership, immutability, quota, permissions and legacy preservation' as result;
