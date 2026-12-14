# Engineering plans

Prioritized 2026-12-14 KST. These are proposed tasks, not authorization to implement or deploy them. Do not infer completion from a plan.

| ID | Priority | Work | Acceptance evidence |
| --- | --- | --- | --- |
| P01 | P0 | Install connector v2 after current jobs finish | v2 startup banner, existing token works, healthy job claims |
| P02 | P0 | Live inference benchmark | Synthetic quick/standard/deep requests, queue/total/first reply, valid brief, actual thinking/transport, reported token counts, fallback reason; compare before/after without overclaim |
| P03 | P0 | Verify recovery and safety | Cancel/stale lease, malformed/truncated result, bridge disconnect, fallback quota, no specialist before approval |
| P04 | P1 | Mission visibility | Active department is identified from job node and heartbeat; consistent executing/waiting/completed labels across views |
| P05 | P1 | Provider health cleanup | Compatibility fields agree with durable policy without falsely asserting idle connector availability |
| P06 | P1 | Team release governance | Owner enables appropriate protected main, CI and review gates; verify settings, avoid bypass |
| P07 | P1 | Documentation discipline | Every PR has scope, tests, release note, handover status and actual deployment evidence |
| P08 | P2 | Reliability and backup/restore | Isolated restore drill, capacity, concurrency, timeouts, threat model |
| P09 | P2 | Evaluate smaller model | Only after P02; quality/latency/VRAM benchmark, no unapproved switch |
| P10 | P2 | Enterprise readiness | Design RBAC/SSO, evidence verification and external action permissions separately |

No NEXUS-100 integration or external action capability is part of the current authorized work. Public demo changes need explicit scope. See PROJECT_STATUS for verified work and blockers.

## Strategic product roadmap — 2026-12-14

The main goal is recorded in [PRODUCT_VISION.md](PRODUCT_VISION.md). Existing P01–P10 remain open or subject to verification; the following are future scope, not work authorization. Prioritize a bounded persistent CEO review before adding real external execution.

| ID | Phase | Planned work |
| --- | --- | --- |
| OS01 | 1 | Persistent CEO and next-mission review loop |
| OS02 | 2 | Independent businesses/projects and scoped goals |
| OS03 | 3 | Tool registry, authorization and permission engine |
| OS04 | 4 | Durable scheduled/event-triggered automations |
| OS05 | 5 | Organizational memory and outcome monitoring |
| OS06 | 6 | Continuous improvement and portfolio coordination |

See product vision for acceptance gates. No implementation, migration, model switch or integration authorization is implied.

## OS01 implementation increment — 2026-12-14
Phase 1 candidate: opt-in durable CEO completion review, evidence references, bounded retry, proposal confirmation and linked follow-up draft. See docs/releases/2026-12-14-os01-continuous-ceo.md. Isolated preview and live acceptance required. Phases 2–6 remain planned; no new integration or migration authorized by this increment.

## OS01 release / OS02 first increment — 2026-12-14
OS01 merged PR #10; exact PR and main CI passed, production READY, live authenticated test pending. OS02 foundation candidate provides disabled-by-default owner-bound registry plus scoped list/draft and inherited lineage. Before release: isolated DB migration validation, scoped strategic dialogue and all workspace UI/views, authorization checks across all relevant routes, separate resources/budgets and two-domain acceptance. OS03–OS06 remain planned.


## OS02 scope enforcement increment — 2026-12-14
OS02 scope enforcement increment (2026-12-14 KST): when feature enabled, workspace mission IDs require matching scope and registry membership before dispatch/delegation; scoped list/create and dialogue-start supported; continuity reconciliation checks scope. Portfolio list stays intentionally owner-wide. Existing unscoped rows unchanged. No migration, deployment enablement, model switch or external actions. Tests added; exact-head CI pending. UI must supply scope before activation.


## OS02 workspace interface increment — 2026-12-14
OS02 workspace UI candidate: feature-gated selector, explicit workspace creation and quick-draft confirmation, scoped strategic dialogue, mission actions, and list-based views. Scope changes invalidate cached view data and in-flight responses; owner-wide portfolio retained. Synthetic browser fixture expanded for two scopes, creation and draft. No production enablement or DB migration. Exact-head CI and authenticated live acceptance pending.


## OS02 database and resource policy increment — 2026-12-14
OS02 database and resource policy candidate (2026-12-14 KST): canonical immutable mission scope enforced with generated UUID/composite FK and trigger; separate workspace daily local and cloud attempt budgets (defaults 100 local/3 Groq, user-selected at creation, existing owner/global cloud caps retained); transactionally reserved per job/provider before inference; external tools explicitly denied. Shared physical GPU and owner cap remain, no dollar budget or external grants. Scoped mutations require enabled durable mode, including after feature rollback. Added isolated PostgreSQL 16 CI acceptance using synthetic data; no production schema/config changed. Exact-head CI pending. Prior UI CI 49283387586 passed.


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
