# Changelog

All notable changes to the standalone SPYDR by Falvorn AI project are recorded here.

## 1.0.0 — 2026-11-04

### Added

- Local-first owner workspace, session authentication and seven specialist agents
- CEO model-backed planning, manual plan fallback and mandatory strategy approval
- Human-triggered agent task execution and durable Markdown/text artifacts
- Recorded provider token usage and monthly preflight spending limits
- Tamper-evident SQLite audit chain and verification API
- Responsive six-view operations dashboard
- Docker/Compose, GitHub CI, Python integration tests, UI logic checks
- Documentation covering deployment, security, roadmap and upstream relationship

### Known limitations

- Not an upstream Paperclip fork or native Paperclip plugin
- No external action execution, sandboxed coding, background task queue, or multi-user RBAC
- Requires a user-configured compatible model provider for real AI execution
- Local tests do not establish real-provider compatibility or public security readiness

## Production catch-up — 2026-12-09 (KST)

This is a retrospective reconciliation record, not a new feature deployment. The existing 1.0.0 history is retained. Exact earlier release dates can be inspected in Vercel deployment metadata.

| Release | Production deployment | Changes and evidence |
|---|---|---|
| Report studio | dpl_6NF2ci1AAffajKpXZyEjrsZhKsPe | Professional Markdown rendering, DOCX/Markdown/TXT and print exports, workforce HQ; original simulator preserved. |
| Nexus Phase 1 | dpl_9wVzFZaqSJAj99XckiCtoXyXy9zK | Bounded dynamic specialists, clarification, consultation, review and history; 16 orchestration logic checks. |
| Nexus 2 | dpl_2M5DpY9UxiriBSuDVaRpysng4yZG | CEO + 11 departments, bounded recursive delegation, mission memory, parallel waves and conditional scheduler; 16 logic checks. |
| Reliability | dpl_6kikghkV8FqL9kDC1ubntT3UKtVZ | UUID-based mission selection, provider diagnostics, completion limits, specialist role names and legacy starts removed; isolated regression checks. Exact historical model finish reason unavailable. |
| Local API adapter | dpl_5ecVQ9yfVdmzMGjvmNkUNwgmxz91 | Administrator-configured authenticated HTTPS adapter, cloud default preserved; isolated routing tests. |
| Local-first fallback | dpl_vzPzuCVy6BdByzfcYSPJ3RRJH5vu | Groq fallback for transport/HTTP/empty/truncated/invalid JSON failures, no fallback for filtered content in HTTPS mode; 15 isolated tests. |
| Durable Qwen | dpl_4RimoA6eeCHrxAYoDX3GbUuiPX8g | Persistent job state, outbound connector, lease heartbeat, stale result protection, 30-minute deadline, fallback quota reservation and pending-job scheduler. 5 orchestration and 14 lifecycle fixture checks. |

### Repository reconciliation
- GitHub permissions restored. 38 deployed runtime source files recovered under deploy/production/ and checked byte-for-byte against Vercel raw SHA-1 fingerprints.
- Qwen connector stored separately; exact Git blob verified against the delivered Windows file.
- Original root Python application, source and CI preserved; the live Vercel runtime lives in deploy/production/. Do not deploy the legacy root over production.
- Added mandatory change-control rules, source manifest, status, operational runbook, database recovery reference and verification checks. No live feature, provider, database or simulator change made during reconciliation.
- Groq remains active; actual durable local inference and live fallback are not yet verified.

## Automatic deployment preparation — 2026-12-09 KST

- Requested native GitHub-to-Vercel deployment on the existing project; Vercel repository discovery confirmed access to SPYDR main.
- Submitted the production root configuration. Repository connection and first Git-triggered build are pending dashboard authorization/verification. No runtime files or production traffic changed.
- Added automatic deployment runbook and release record. See docs/releases/2026-12-09-automatic-deployment.md.

## Native Git connection — 2026-12-09 KST

- Owner connected the existing Vercel project to the SPYDR GitHub repository. Connection verified through Vercel Git deployment context. Documentation-only verification commit; no runtime source or database changes. Automatic build verification pending.

## Qwen-first provider policy — 2026-12-09 KST

2026-12-09 KST — Qwen-first all-engine routing and separate quota accounting. Existing Groq daily RPC now called only for actual cloud fallback in durable mode; local work uses mission budgets, single connector concurrency and 30-minute job deadline. Without authenticated connector token the existing cloud route remains active. Standard planning, standard task and legacy advance use same durable queue when configured; existing approval and result validators reused. Scheduler predicate broadened for standard and legacy pending jobs. No table schema or usage counter resets. CI mocked routing tests included; live connector activation, browser acceptance and actual fallback pending. Rollback: revert this commit and scheduler predicate to previous reference after draining pending jobs. Baseline production dpl_EEpwaef3KkBrkUEn4ncCRhVEJypX; baseline main 4b4887ef10d06365719fd52b051556b6cf40c4af.

## Workspace V2 design preview — 2026-12-13 KST

- Frontend-only redesign branch; separate read-only fixture for review. No production deployment or backend changes. See docs/releases/2026-12-13-workspace-v2-preview.md.

## Workspace V2 + Strategic Dialogue — 2026-12-13 KST

- Conversational mission preparation with saved dialogue, Qwen-first replies, editable brief, explicit finalization and separate approval. Quick mission form preserved. Remove public synthetic fixture; retain CI-only browser fixture. See docs/releases/2026-12-13-strategic-dialogue.md.

## Adaptive strategic dialogue — 2026-12-13 KST

- Instant low-risk social replies; automatic context and complexity-aware model budgets; optional brief updates; polished chat, Markdown, real progress and keyboard controls. Existing connector, core orchestration and database unchanged. See docs/releases/2026-12-13-adaptive-strategic-dialogue.md.

## Optimized inference — 2026-12-14 KST

- Dialogue thinking control, actual compatible SSE reply progress, bounded queue priority, compact context and measured telemetry. Backward compatible server; update local connector to enable new capabilities. See docs/releases/2026-12-14-optimized-inference.md.

## Engineering handover and documentation audit — 2026-12-14 KST

- Consolidated current production README/status and architecture, archived contradictory standalone/historical documentation, added onboarding, decisions, plans, engineering log, troubleshooting, release checklist and PR template. Recorded PR #7 READY production and passing PR/main CI evidence. No runtime, connector, tests, database or configuration changes. Main protection observed disabled; local connector v2 acceptance outstanding. See docs/releases/2026-12-14-engineering-handover.md.

## Continuous business OS product vision — 2026-12-14 KST
- Recorded main product goal, continuous CEO lifecycle, ten planned modules, autonomy boundaries and six delivery phases. Aligned engineering roadmap and handover. No feature, database or model changes. See PRODUCT_VISION.md.

## OS01 continuous CEO review candidate — 2026-12-14
- Added opt-in post-completion CEO review, bounded evidence-linked proposals, explicit accept/decline, one-shot draft creation and reconciliation. Preserved completed deliverables and independent execution approval. See docs/releases/2026-12-14-os01-continuous-ceo.md.

## OS02 workspace foundation candidate — 2026-12-14 KST
- Added disabled-by-default owner-bound workspace registry and scoped draft/list API, continuity scope inheritance, SQL design candidate and mocked regression tests. No production changes or full business isolation claim.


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


## OS03-01 database acceptance candidate
OS03-01 hardening: database CI now tests real PostgreSQL scope foreign key, irreversible conditional claim, expiry, revocation, required receipt, immutable resource and restricted roles. Service inserts limited to grant identity fields, no client expiry override. Added approval recheck regression. No production change. Broad external tool permission remains false; this candidate introduces only a separate one-shot exact-resource grant, disabled by SPYDR_ENABLE_TOOLS until reviewed and enabled. UI, agent requests, provider rate budgets, uncertain-claim reconciliation and real sandbox acceptance remain pending.


## OS03-02 permission interface and bounded tool discovery — 2026-12-14
OS03-02 development increment: mission tool-permission dialog with explicit one-use approval, execution, revocation, refresh and receipt history. Feature gated; selected independent workspace required; clear state on scope change or logout, no bearer exposure. Server suggests public repository metadata lookups from explicit GitHub URLs in approved objectives and task instructions only; no provider call, grant or execution on suggestion. This is deterministic discovery, not model-driven agent selection/resumption. Browser fixture exercises synthetic approval, execution receipt and revocation with no network. Candidate CI pending; previous OS03-01 CI 49289249723 passed. Production OS02 unchanged. Customer OAuth connection, broader model-driven requests, provider budgets and real sandbox execution still pending.


## OS03-03 durable model tool requests — 2026-12-14
OS03-03: durable Nexus specialist model can request one allowlisted tool with exact resource/reason, wait for owner grant, and resume on persisted terminal receipt, expiry, revocation or explicit decline. One tool request per node and remaining inference budget required; no automatic authorization. Scheduler reconciles using exact owner/workspace/mission/grant and optimistic mission version; waiting-only mission no longer throws on scheduler tick. UI binds suggested model request IDs and shows waiting count. Existing deterministic suggestions remain. Prior OS03-02 CI 49292027853 passed; new tests and preview pending. No production mutations. Scope: first public GitHub tool only; broader adapters, OAuth/MCP, rate limits, uncertain-claim reconciliation, full route/integration acceptance still pending.


## OS03-04 reviewed REST registry and budgets
OS03-04: reviewed REST adapter registry for GitHub, npm package metadata and Crossref research DOI metadata. Fixed hosts/GET, strict resource normalization, bounded projected data, no credentials or arbitrary endpoints. Model and owner permissions use registered tool IDs; UI offers three tools. DB trigger enforces daily issued-grant caps (20/workspace,60/owner,200/global) and claimed-attempt caps (10/30/50) under advisory lock, rechecks approved mission on claim. Candidate regression and disposable DB tests pending. No production migration. OAuth, MCP, real live sandbox and uncertain-claim recovery remain outstanding; hardcoded reviewed adapters are intentional safety boundary, not universal arbitrary API support.


## OS03-04 verification correction
OS03-04 correction: previous CI 49294649185 database passed; frontend contract failed because the reviewed new API module was not explicitly allowlisted. Added only _tool-adapters.js to guard; no weakening for other modules. Added actual DB quota-exhaustion test, accounting indexes, and owner-confirmed stale claim recovery (terminal uncertain receipt after two minutes, no re-execution). New CI pending. No production mutations.


## OS03-05 customer connection foundation — 2026-12-14
OS03-05: customer account connection candidate separate from agent grants. Google Calendar list-readonly OAuth authorization-code flow, S256 PKCE, hashed one-use ten-minute state, owner/workspace FK, encrypted AES-256-GCM envelope bound to owner/scope/connection, no token disclosure, local disconnect clears envelope. Online short-lived access token only; no refresh token retention or provider-wide revocation. Integrations UI connect/list/disconnect. Disabled by independent SPYDR_ENABLE_CUSTOMER_CONNECTIONS and requires Google OAuth client/redirect/key configuration; no credentials or live consent supplied. Connection is NOT yet a Google Calendar agent tool, and additional provider adapters require review. Mocked OAuth tests and disposable PostgreSQL added. Google OAuth docs: https://developers.google.com/identity/protocols/oauth2/web-server and https://developers.google.com/workspace/calendar/api/v3/reference/calendarList/list. No production migration or configuration changes.


## OS03-06 scoped private tool and MCP sandbox — 2026-12-14
OS03-06: reviewed MCP sandbox transport (2026-07-28 JSON-RPC, strict schema, bounded JSON/SSE, fixed administrator endpoint, no arbitrary model host/tool) and customer Google Calendar read-only summary adapter. Real isolated loopback MCP protocol test added, no live external MCP endpoint configured. Calendar grants reference exact active workspace connection; provider returns only counts/access-role summary, no calendar names or event data. Account context and persisted private tool evidence block Groq fallback; inherited CEO follow-up stays local-only. This privacy boundary needs full route review before release. Feature flags and authorized consent required. No live credentials, external account call or production changes. Existing OAuth implementation stores short-lived tokens only. Prior OAuth candidate CI 49295462328 passed; latest CI pending. Remaining: real authenticated sandbox with owner consent, provider renewal/verification, broader tool adapters and arbitrary-customer MCP onboarding after threat review.


## OS03-07 automatic approved execution and real public provider smoke — 2026-12-14
OS03-07: explicit owner 'Approve & let agent execute' stores one bound automatic grant; scheduler executes only the exact pending model request through the existing conditional claim and reconciles its receipt on a later tick. DB verifies pending request at issuance and claim; no automatic grants for arbitrary resources, no retries or writes. Manual grants remain two-step. Added agent route regression, cloud-fallback denial test, DB denial of unbound/declined automatic grants, independent real public provider smoke (GitHub/npm/Crossref, no credentials). Candidate CI pending. No production changes. Live OAuth consent, provider verification, customer MCP server connection and broader service-specific permissions remain gated.
