# Durable Qwen connector runbook

Existing Kaggle bridge: http://127.0.0.1:8000/v1. Model cyankiwi/Qwen3.8-27B-AWQ-INT4, vLLM max_model_len 65536 verified by user. Keep the bridge running. Connector is Python 3.10+ standard library and polls fixed SPYDR HTTPS endpoint; no public inbound port or Cloudflare tunnel needed. It strips reasoning and raw provider metadata from result submission.

## Activation
1. Generate a dedicated token locally: python -c "import secrets; print(secrets.token_hex(32))". Never commit or share token.
2. Configure production Vercel SPYDR_MODEL_PROVIDER=local-pull and sensitive SPYDR_LOCAL_WORKER_TOKEN matching the token. Preserve existing Groq and Supabase credentials and worker secret. Redeploy the exact reviewed source from deploy/production/; do not deploy legacy root.
3. Save connectors/spydr_qwen_connector.py in the Windows inference folder and run python spydr_qwen_connector.py in a separate terminal; enter token at hidden prompt. Keep bridge and connector running.
4. Test expanded Nexus 2 planning, approval, local job completion, heartbeat, long response, cancellation, offline/timeout fallback, duplicate protection and quota accounting. Use synthetic prompts, not customer data. Verify provider labels in mission history.

## Operation and recovery
Job deadline 30 minutes; v1 poll 5 seconds, v2 poll 3 seconds; heartbeat 20 seconds; scheduler checks every minute. One local job at a time. Local jobs use existing mission JSON state. Groq fallback uses GPT-OSS-20B, reserves another call within daily quota; no paid-provider substitution. Prompts may be sent to Groq on failure; only use authorized data. Since Qwen-first routing (PR #4), standard/legacy inference also uses durable local-pull when configured; old cloud handlers remain compatibility paths. On interruption inspect bridge health, connector console and mission state; avoid duplicate starts. Pause and drain or cancel pending jobs before rotating token or switching providers. To revert, drain pending jobs, set provider groq and redeploy reviewed runtime. Late leases are rejected; cancelling cloud state does not necessarily terminate underlying GPU computation. Live local planning/dialogue and Groq fallback have been observed; full recovery tests and v2 live acceptance remain outstanding.

## Environment keys (values never in Git)
SPYDR_ENABLE_LIVE, SPYDR_ALLOWED_EMAILS, SPYDR_SUPABASE_URL, SPYDR_SUPABASE_PUBLISHABLE_KEY, SPYDR_SUPABASE_SERVICE_ROLE_KEY, SPYDR_GROQ_API_KEY, optional SPYDR_MODEL, SPYDR_NEXUS_BACKGROUND, SPYDR_NEXUS_WORKER_SECRET, SPYDR_MODEL_PROVIDER, SPYDR_LOCAL_WORKER_TOKEN. Older direct HTTPS mode optionally uses SPYDR_LOCAL_API_URL, SPYDR_LOCAL_MODEL, SPYDR_LOCAL_API_KEY, SPYDR_LOCAL_CF_CLIENT_ID, SPYDR_LOCAL_CF_CLIENT_SECRET, SPYDR_LOCAL_FALLBACK, SPYDR_LOCAL_TIMEOUT_MS.

## Qwen-first update (2026-12-09)
The default durable mode is selected when a dedicated SPYDR_LOCAL_WORKER_TOKEN is configured and live settings are present. Explicit local-pull also supported. Standard CEO planning, specialist tasks and existing legacy Nexus runs now use the same queue as Nexus 2. Local attempts do not reserve the cloud quota; Groq fallback retains the existing 10/owner and 25/global UTC allowance. Configured token and live local inference have been verified; additional recovery and v2 live validation remain required. Existing cloud provider remains available when no connector is configured. Do not reset the quota counter. See release record and scheduler migration.

## Optimized connector v2 (2026-12-14)
After production deployment, stop only the connector when its active job has finished, keep the Kaggle API bridge running, replace the local script with the reviewed main branch version, and start it with the existing hidden worker token. No new tokens, configuration or model install. The v1 connector remains compatible but ignores new thinking/stream request fields. V2 sends chat_template_kwargs.enable_thinking for dialogue (off for quick/standard, on for deep), requests SSE, falls back to buffered JSON only for explicit request rejection or a bridge that returns JSON; no duplicate retry after stream interruption. Only decoded leading reply field is sent as provisional text, never reasoning deltas or raw JSON. Final structured response validated as before. Actual bridge compatibility, GPU speed and time-to-first-reply must be measured locally. Existing jobs and specialists retain previous generation policy. Interactive jobs get priority between jobs; jobs queued for 3 minutes regain FIFO priority. One connector only; no preemption. Queue time, provider duration, first visible reply, reported token counts, reason and transport recorded; unavailable measurements remain absent/null. No schema changes.

## Safe Windows v2 update
When the connector is idle, stop only its terminal with Ctrl+C. Keep the bridge running. In its existing folder (not a new duplicate worker), back up the current script and download the reviewed version from GitHub:
```powershell
Copy-Item .\spydr_qwen_connector.py .\spydr_qwen_connector.v1.backup.py
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/hossain0707/Falvorn-SPYDR-CEO/main/connectors/spydr_qwen_connector.py" -OutFile ".\spydr_qwen_connector.py"
python spydr_qwen_connector.py
```
Use the existing token only at the hidden prompt. Verify the v2 banner. No new authentication is required. Test a synthetic quick and deep message, record transport and timings without private content; do not infer performance from deployment alone. 
