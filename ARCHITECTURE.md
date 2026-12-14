# Current architecture — production runtime

Authoritative code: [deploy/production](deploy/production/). Reference baseline f83a0ebca23475a1e610328ab47badd2a07c55eb, audited 2026-12-14 KST. Root Python/SQLite implementation is historical and separate.

```mermaid
flowchart TD
    H[Human owner] --> W[Workspace V2]
    W --> A[Same-origin Vercel APIs]
    A --> AUTH[Supabase Auth and allowlist]
    A --> DB[Owner-scoped mission JSON and version]
    DB --> Q[Durable inference queue]
    Q --> C[Windows outbound connector]
    C --> L[Local bridge / vLLM / Qwen 27B]
    L --> C
    C --> A
    Q --> S[Conditional Supabase scheduler]
    S --> A
    A --> G[Groq fallback with quota reservation]
    A --> V[Structured validation and saved results]
    V --> DB
    DB --> W
    W --> R[Report studio and exports]
```

## Component map

| Path | Responsibility |
| --- | --- |
| deploy/production/index.html, entry.*, showcase.html, demo*, public-* | Public entry and browser-only simulation; preserve |
| workspace.html, workspace-ui.js/css | Shell and boot |
| workspace-core.js | Session, mission actions, dialogue composer and polling |
| workspace-v2.js/css | Nine workspace views, status summaries, theme |
| workspace-nexus1.js, workspace-provider-core.js | Legacy and expanded execution controls |
| workspace-report-lib.js, workspace-report-studio.js | Safe text/Markdown rendering and export |
| api/workspace.js, api/nexus.js | Same-origin route wrappers; durable dispatch with cloud compatibility |
| api/nexus2.js | Durable scheduling, claim/lease, heartbeat, validation, fallback, orchestration |
| api/_strategic-dialogue.js | Conversation intent/budget, context, brief, finalization |
| api/_inference-telemetry.js | Bounded queue priority and measurements |
| api/_provider-workspace.js, api/_nexus-original.js | Standard/legacy domain and compatibility logic |
| api/_model-provider*.js, api/_model-reliability.js, api/_provider-nexus*.js, api/_nexus2* | Existing cloud/HTTPS compatibility routes and validators |
| connectors/spydr_qwen_connector.py | Outbound Python worker, fixed endpoints, local inference, heartbeat, optional SSE |
| supabase/migrations/ | Versioned DB changes; reconstructed recovery references in docs/database |
| tests/, scripts/, .github/workflows/quality.yml | Offline regression, browser smoke, CI |

Workspace file paths above are relative to deploy/production unless specified.

## Lifecycle

Discussion starts as a saved owner-scoped mission row, with no specialist work. An exact social phrase may get a labeled deterministic reply. Substantive dialogue enqueues a model job, temporarily sets planning while pending, and returns to discussion after validated reply. A null brief update preserves the current brief. Finalize requires explicit confirmation and creates draft; plan generation creates awaiting_approval; approval creates approved; starting standard execution or expanded Nexus execution is separate. Completed tasks remain persisted. Clarifications, exhausted budgets and errors can halt further execution.

For Nexus 2, root departments and bounded children are nodes in state.nexus2. An approved run selects a runnable node, locks it, enqueues a wave, validates results, records shared findings, then releases the lock. A node can delegate, consult a completed peer, request human clarification, produce a result or enter review/merge/revise. Only one job is processed by the intended single connector at a time; no claim of distributed global concurrency lock.

## Data contract

Supabase tables public.spydr_v1_missions (UUID, owner_id, state JSONB, version, timestamps) and public.spydr_v1_usage (owner, UTC date, calls). Owner-scoped server reads and version-checked writes. RLS and service-role-only storage access are documented in the recovered schema reference. RPCs reserve cloud usage and cap creation at 30 missions per owner. Discussions count as missions.

Key mission fields: title, objective, status, decision, summary, tasks, events; optional dialogue, nexus, nexus2, localInference, lastInference, inferenceAttempts, inferenceHistory. localInference stores request, job ID, kind, node, status, creation/deadline, claim timestamp, lease and heartbeat, optional provisional reply. Lease/version checks reject stale writes. On validated completion it is removed and result/telemetry saved. History is bounded (latest 30 inference records; event history bounded separately). Private mission content is never Git history.

## Routing and timing

Durable mode is active only when required live configuration and dedicated worker token are present. Qwen primary, Groq fallback; 30-minute job deadline, old worker polls 5 s, v2 3 s, heartbeat 20 s, stale heartbeat 120 s. Scheduler checks pending jobs conditionally every minute; queued jobs older than 90 s may fall back when no healthy job is running. New chat jobs prioritized between jobs; aged queued jobs at 180 s regain FIFO priority. Groq cap 10 calls per owner / 25 globally per UTC day; local work does not reserve this cap. Explicit content-filter response does not trigger fallback. Inference time and queue time differ.

Dialogue quick/standard/deep budgets 1024/2048/4096 tokens; v2 requests thinking off/off/on. Context preserves latest eight substantive messages, older user requirements and current brief; older assistant details can be omitted. SSE exposes only decoded leading reply field as provisional content; final schema validated. Buffered bridge compatibility is supported. Groq streaming not implemented; actual option acceptance and timing require live measurement. The request-average tokens/s metric is not raw GPU decode throughput.

## Trust and scope

Supabase Auth with invited confirmed users; separate connector and scheduler credentials, fixed outbound endpoints, TLS, no new inbound port. Human approval is mandatory. Model text is untrusted; agents cannot browse, send email, transact or run arbitrary shell commands. Public demo is simulated; no production credentials in previews. Read [docs/SECURITY.md](docs/SECURITY.md) and [TROUBLESHOOTING.md](TROUBLESHOOTING.md).

## OS01 candidate state contract
Optional state.continuity stores schema, enabled, attempts, status, reviewId, source task references, assessment, proposal, and childId. Review uses localInference.kind ceo-review and temporarily planning, returns completed with reports retained. Child state.continuitySource identifies parentId/reviewId; explicit one-shot creation claim plus owner-scoped reconciliation; no automatic retry on ambiguous response. See docs/releases/2026-12-14-os01-continuous-ceo.md for limits. This is a candidate, not evidence of deployment.

## OS02 foundation candidate
Optional state.organizationId identifies a registered owner-bound workspace for new scoped drafts; follow-up drafts inherit parent scope. The new organization-* API uses verified owner identity and scoped filters. SPYDR_ENABLE_ORGANIZATIONS must explicitly equal true; SQL registry design is not applied. Legacy routes still intentionally expose owner-wide missions and no workspace-specific resource or permission enforcement exists yet. This is not the Phase 2 isolation gate.


## OS02 scope enforcement increment — 2026-12-14
OS02 scope enforcement increment (2026-12-14 KST): when feature enabled, workspace mission IDs require matching scope and registry membership before dispatch/delegation; scoped list/create and dialogue-start supported; continuity reconciliation checks scope. Portfolio list stays intentionally owner-wide. Existing unscoped rows unchanged. No migration, deployment enablement, model switch or external actions. Tests added; exact-head CI pending. UI must supply scope before activation.


## OS02 workspace interface increment — 2026-12-14
OS02 workspace UI candidate: feature-gated selector, explicit workspace creation and quick-draft confirmation, scoped strategic dialogue, mission actions, and list-based views. Scope changes invalidate cached view data and in-flight responses; owner-wide portfolio retained. Synthetic browser fixture expanded for two scopes, creation and draft. No production enablement or DB migration. Exact-head CI and authenticated live acceptance pending.


## OS02 database and resource policy increment — 2026-12-14
OS02 database and resource policy candidate (2026-12-14 KST): canonical immutable mission scope enforced with generated UUID/composite FK and trigger; separate workspace daily local and cloud attempt budgets (defaults 100 local/3 Groq, user-selected at creation, existing owner/global cloud caps retained); transactionally reserved per job/provider before inference; external tools explicitly denied. Shared physical GPU and owner cap remain, no dollar budget or external grants. Scoped mutations require enabled durable mode, including after feature rollback. Added isolated PostgreSQL 16 CI acceptance using synthetic data; no production schema/config changed. Exact-head CI pending. Prior UI CI 49283387586 passed.


## OS02 scope and budget bypass hardening — 2026-12-14
OS02 defense-in-depth: existing cloud-only scheduler ignores scoped missions, workspace access still checks membership when worker secret is missing, external GitHub metadata action denied for scoped missions, explicit route regression tests prove budget denial cannot dispatch a provider call. Previous full CI 49284100235 and isolated PostgreSQL job passed; preview dpl_578dsP4vA8fSn89FQxbFLBG9eG9o READY. New exact-head checks pending. No production migration or model switch.


## OS03-01 tool permission foundation — 2026-12-14
OS03-01 first increment authorized for development only, 2026-12-14 KST. Feature-gated tool registry and one-shot human-confirmed grant/execute/revoke API scoped to an approved mission and organization. Initial adapter fixed to public GitHub repository metadata GET; no credentials, arbitrary URLs, external writes or automatic agent execution. Conditional DB claim before request, terminal receipt, no retry on uncertainty. SQL design includes owner/mission composite FK and irreversible transitions. Mocked regression tests added; exact-head CI and disposable DB acceptance pending. Production remains OS02 commit 882641d4927064981d80d2471af5b5a50582f63c / dpl_2dLdsrmi3dXRtAhDXKFibeg7z1bQ; no production config/schema changes, no external provider request. Phase 2 documentation PR #12 separate and live acceptance still in progress. Remaining: SQL tests, permission UI, agent proposal-to-approval workflow, real sandbox acceptance, reconciliation and rate limits, release approval.


## OS03-02 permission interface and bounded tool discovery — 2026-12-14
OS03-02 development increment: mission tool-permission dialog with explicit one-use approval, execution, revocation, refresh and receipt history. Feature gated; selected independent workspace required; clear state on scope change or logout, no bearer exposure. Server suggests public repository metadata lookups from explicit GitHub URLs in approved objectives and task instructions only; no provider call, grant or execution on suggestion. This is deterministic discovery, not model-driven agent selection/resumption. Browser fixture exercises synthetic approval, execution receipt and revocation with no network. Candidate CI pending; previous OS03-01 CI 49289249723 passed. Production OS02 unchanged. Customer OAuth connection, broader model-driven requests, provider budgets and real sandbox execution still pending.


## OS03-03 durable model tool requests — 2026-12-14
OS03-03: durable Nexus specialist model can request one allowlisted tool with exact resource/reason, wait for owner grant, and resume on persisted terminal receipt, expiry, revocation or explicit decline. One tool request per node and remaining inference budget required; no automatic authorization. Scheduler reconciles using exact owner/workspace/mission/grant and optimistic mission version; waiting-only mission no longer throws on scheduler tick. UI binds suggested model request IDs and shows waiting count. Existing deterministic suggestions remain. Prior OS03-02 CI 49292027853 passed; new tests and preview pending. No production mutations. Scope: first public GitHub tool only; broader adapters, OAuth/MCP, rate limits, uncertain-claim reconciliation, full route/integration acceptance still pending.


## OS03-04 reviewed REST registry and budgets
OS03-04: reviewed REST adapter registry for GitHub, npm package metadata and Crossref research DOI metadata. Fixed hosts/GET, strict resource normalization, bounded projected data, no credentials or arbitrary endpoints. Model and owner permissions use registered tool IDs; UI offers three tools. DB trigger enforces daily issued-grant caps (20/workspace,60/owner,200/global) and claimed-attempt caps (10/30/50) under advisory lock, rechecks approved mission on claim. Candidate regression and disposable DB tests pending. No production migration. OAuth, MCP, real live sandbox and uncertain-claim recovery remain outstanding; hardcoded reviewed adapters are intentional safety boundary, not universal arbitrary API support.


## OS03-05 customer connection foundation — 2026-12-14
OS03-05: customer account connection candidate separate from agent grants. Google Calendar list-readonly OAuth authorization-code flow, S256 PKCE, hashed one-use ten-minute state, owner/workspace FK, encrypted AES-256-GCM envelope bound to owner/scope/connection, no token disclosure, local disconnect clears envelope. Online short-lived access token only; no refresh token retention or provider-wide revocation. Integrations UI connect/list/disconnect. Disabled by independent SPYDR_ENABLE_CUSTOMER_CONNECTIONS and requires Google OAuth client/redirect/key configuration; no credentials or live consent supplied. Connection is NOT yet a Google Calendar agent tool, and additional provider adapters require review. Mocked OAuth tests and disposable PostgreSQL added. Google OAuth docs: https://developers.google.com/identity/protocols/oauth2/web-server and https://developers.google.com/workspace/calendar/api/v3/reference/calendarList/list. No production migration or configuration changes.


## OS03-06 scoped private tool and MCP sandbox — 2026-12-14
OS03-06: reviewed MCP sandbox transport (2026-07-28 JSON-RPC, strict schema, bounded JSON/SSE, fixed administrator endpoint, no arbitrary model host/tool) and customer Google Calendar read-only summary adapter. Real isolated loopback MCP protocol test added, no live external MCP endpoint configured. Calendar grants reference exact active workspace connection; provider returns only counts/access-role summary, no calendar names or event data. Account context and persisted private tool evidence block Groq fallback; inherited CEO follow-up stays local-only. This privacy boundary needs full route review before release. Feature flags and authorized consent required. No live credentials, external account call or production changes. Existing OAuth implementation stores short-lived tokens only. Prior OAuth candidate CI 49295462328 passed; latest CI pending. Remaining: real authenticated sandbox with owner consent, provider renewal/verification, broader tool adapters and arbitrary-customer MCP onboarding after threat review.


## OS03-07 automatic approved execution and real public provider smoke — 2026-12-14
OS03-07: explicit owner 'Approve & let agent execute' stores one bound automatic grant; scheduler executes only the exact pending model request through the existing conditional claim and reconciles its receipt on a later tick. DB verifies pending request at issuance and claim; no automatic grants for arbitrary resources, no retries or writes. Manual grants remain two-step. Added agent route regression, cloud-fallback denial test, DB denial of unbound/declined automatic grants, independent real public provider smoke (GitHub/npm/Crossref, no credentials). Candidate CI pending. No production changes. Live OAuth consent, provider verification, customer MCP server connection and broader service-specific permissions remain gated.
