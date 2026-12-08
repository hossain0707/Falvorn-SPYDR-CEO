-- Extend existing conditional durable job scheduler to every execution path.
-- No table data or cloud quota changes. Safe to apply before the new code is deployed.
select cron.alter_job(job_id := (select jobid from cron.job where jobname='spydr-nexus2-durable-pending-v1'), command := $job$
 select net.http_post(url := 'https://falvorn-spydr-ceo.vercel.app/api/nexus2',
 body := '{"action":"worker"}'::jsonb,
 headers := jsonb_build_object('Content-Type','application/json','x-spydr-worker',
 (select decrypted_secret from vault.decrypted_secrets where name='spydr_nexus2_worker_v1')),
 timeout_milliseconds := 60000)
 where exists (select 1 from public.spydr_v1_missions where state->>'status' in ('planning','running','nexus_running','nexus2_running')
 and state ? 'localInference' and state#>>'{localInference,status}' in ('reserving','queued','running','failed','fallback'));
$job$);