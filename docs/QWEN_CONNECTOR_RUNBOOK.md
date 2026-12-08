# Durable Qwen connector runbook

Existing Kaggle bridge: http://127.0.0.1:8000/v1. Model cyankiwi/Qwen3.8-27B-AWQ-INT4, vLLM max_model_len 65536 verified by user. Keep the bridge running. Connector is Python 3.10+ standard library and polls fixed SPYDR HTTPS endpoint; no public inbound port or Cloudflare tunnel needed. It strips reasoning and raw provider metadata from result submission.

## Activation
1. Generate a dedicated token locally: python -c "import secrets; print(secrets.token_hex(32))". Never commit or share token.
2. Configure production Vercel SPYDR_MODEL_PROVIDER=local-pull and sensitive SPYDR_LOCAL_WORKER_TOKEN matching the token. Preserve existing Groq and Supabase credentials and worker secret. Redeploy the exact reviewed source from deploy/production/; do not deploy legacy root.
3. Save connectors/spydr_qwen_connector.py in the Windows inference folder and run python spydr_qwen_connector.py in a separate terminal; enter token at hidden prompt. Keep bridge and connector running.
4. Test expanded Nexus 2 planning, approval, local job completion, heartbeat, long response, cancellation, offline/timeout fallback, duplicate protection and quota accounting. Use synthetic prompts, not customer data. Verify provider labels in mission history.

## Operation and recovery
Job deadline 30 minutes; poll 5 seconds; heartbeat 20 seconds; scheduler checks every minute. One local job at a time. Local jobs use existing mission JSON state. Groq fallback uses GPT-OSS-20B, reserves another call within daily quota; no paid-provider substitution. Prompts may be sent to Groq on failure; only use authorized data. Standard/legacy execution remains Groq. On interruption inspect bridge health, connector console and mission state; avoid duplicate starts. Pause and drain or cancel pending jobs before rotating token or switching providers. To revert, drain pending jobs, set provider groq and redeploy reviewed runtime. Late leases are rejected; cancelling cloud state does not necessarily terminate underlying GPU computation. Live production activation and recovery tests are outstanding.

## Environment keys (values never in Git)
SPYDR_ENABLE_LIVE, SPYDR_ALLOWED_EMAILS, SPYDR_SUPABASE_URL, SPYDR_SUPABASE_PUBLISHABLE_KEY, SPYDR_SUPABASE_SERVICE_ROLE_KEY, SPYDR_GROQ_API_KEY, optional SPYDR_MODEL, SPYDR_NEXUS_BACKGROUND, SPYDR_NEXUS_WORKER_SECRET, SPYDR_MODEL_PROVIDER, SPYDR_LOCAL_WORKER_TOKEN. Older direct HTTPS mode optionally uses SPYDR_LOCAL_API_URL, SPYDR_LOCAL_MODEL, SPYDR_LOCAL_API_KEY, SPYDR_LOCAL_CF_CLIENT_ID, SPYDR_LOCAL_CF_CLIENT_SECRET, SPYDR_LOCAL_FALLBACK, SPYDR_LOCAL_TIMEOUT_MS.

## Qwen-first update (2026-12-09)
The default durable mode is selected when a dedicated SPYDR_LOCAL_WORKER_TOKEN is configured and live settings are present. Explicit local-pull also supported. Standard CEO planning, specialist tasks and existing legacy Nexus runs now use the same queue as Nexus 2. Local attempts do not reserve the cloud quota; Groq fallback retains the existing 10/owner and 25/global UTC allowance. Configure token and keep connector running; live verification remains required. Existing cloud provider remains available when no connector is configured. Do not reset the quota counter. See release record and scheduler migration.
