-- Reference only; live schedules already installed, no secret values included.
-- Provision dedicated Vault secret named spydr_nexus2_worker_v1 separately,
-- matching SPYDR_NEXUS_WORKER_SECRET, and verify pg_cron/pg_net availability.
-- Review target hostname and intended deployment before applying to clean environment.
select cron.schedule('spydr-nexus2-worker-v1','* * * * *',$job$
 select net.http_post(url := 'https://falvorn-spydr-ceo.vercel.app/api/nexus2',
 body := '{"action":"worker"}'::jsonb,
 headers := jsonb_build_object('Content-Type','application/json','x-spydr-worker',
 (select decrypted_secret from vault.decrypted_secrets where name='spydr_nexus2_worker_v1')),
 timeout_milliseconds := 60000)
 where exists (select 1 from public.spydr_v1_missions where state->>'status'='nexus2_running'
 and state->>'decision'='approved' and state#>>'{nexus2,background}'='true'
 and state#>>'{nexus2,lock}' is null and state#>>'{nexus2,clarification}' is null
 and (state#>>'{nexus2,calls}')::int < (state#>>'{nexus2,budget}')::int);
$job$);
select cron.schedule('spydr-nexus2-durable-pending-v1','* * * * *',$job$
 select net.http_post(url := 'https://falvorn-spydr-ceo.vercel.app/api/nexus2',
 body := '{"action":"worker"}'::jsonb,
 headers := jsonb_build_object('Content-Type','application/json','x-spydr-worker',
 (select decrypted_secret from vault.decrypted_secrets where name='spydr_nexus2_worker_v1')),
 timeout_milliseconds := 60000)
 where exists (select 1 from public.spydr_v1_missions where state->>'status' in ('planning','nexus2_running')
 and state ? 'localInference' and state#>>'{localInference,status}' in ('reserving','queued','running','failed','fallback'));
$job$);
