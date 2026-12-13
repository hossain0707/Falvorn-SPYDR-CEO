# Troubleshooting and operating SPYDR

Read-only diagnosis first. Never reset a mission or quota counter just to clear an error.

| Symptom | Check | Safe action |
| --- | --- | --- |
| Chat says preparing reply | Mission Control / AI Infrastructure, localInference.status, heartbeat, elapsed, queue | Healthy claimed job is active; no ETA guarantee |
| Queued for Qwen | Existing connector console and other running jobs | Single connector processes one at a time; preserve queue |
| Slow simple question | Connector version, thinkingRequested/Accepted, transport and actual timing | Upgrade v2 only when idle; benchmark; avoid unnecessary model swap |
| No streaming | SSE support of bridge, v2 banner, latest transport metrics | Buffered fallback can be expected; no fake token stream |
| Groq fallback | lastInference.reason, history and daily quota | Diagnose local rejection, timeout, stale heartbeat or invalid result; no quota reset |
| Awaiting approval | Mission status, proposed plan | Human reviews and approves or declines; no specialist starts automatically from discussion |
| Agent says ready but is executing | Match localInference.node against nexus2.nodes and check running/heartbeat | This is more authoritative than task/ready badge |
| Background run paused | Error, clarification, attempts/budget, lock | Answer clarification or explicitly resume permitted work; don't duplicate |
| Old deployment UI | Production alias, Git commit, hard refresh | Confirm READY and source identity; don't manually redeploy by default |
| Health reports Groq but Qwen configured | providerPolicy, Nexus 2 health, recorded job provider | Legacy compatibility label is stale; health doesn't prove worker online |
| ChatGPT connection/Retry | ChatGPT app separate from SPYDR | Reload chat if needed; don't restart running inference solely for ChatGPT interruption |

## Read-only evidence

- `GET /api/workspace?action=health` for storage, readiness and providerPolicy.
- `GET /api/nexus2?action=health` for durable provider configuration and worker policy. connectionVerified is not a real idle worker heartbeat.
- In authorized Supabase SQL, query only necessary fields: mission status, pending job kind/status/node, heartbeat age, lastInference provider/status/reason and inferenceHistory metrics. Avoid returning full state, owner IDs, message text or secrets. Do not publish query results containing private data.
- Vercel deployment metadata and runtime logs, scoped to appropriate timeframe; redact sensitive values. GitHub Quality checks and browser test artifacts are synthetic.

## Recovery and rollback

Wait for active job completion or get explicit permission to cancel. Cancelled cloud lease does not guarantee underlying GPU generation stops immediately. Keep bridge running; update only connector per runbook. Do not run multiple connectors. For rollback, prefer reviewed revert through Git; urgent Vercel rollback only with authorization and verified compatibility, then restore native auto-assignment as needed. Do not revert database contents. Document incident, evidence, actions and remaining uncertainty.
