# SPYDR — current project status

Last engineering audit: 2026-12-14 KST. This section is a dated runtime verification anchor, not a real-time dashboard. A documentation-only merge can create another deployment ID with identical application source; check GitHub main, Vercel production alias and the handover PR for the actual latest deployment.

## Verified runtime baseline

| Field | Recorded value |
| --- | --- |
| Repository | hossain0707/Falvorn-SPYDR-CEO |
| Runtime release | [PR #7](https://github.com/hossain0707/Falvorn-SPYDR-CEO/pull/7) |
| Runtime source commit | f83a0ebca23475a1e610328ab47badd2a07c55eb |
| Production at audit | dpl_3SrZD1joFmuU8SQmjMHN4qEq9Fvd |
| Previous rollback anchor | dpl_HA8WMpNpAeyL51X5taTuWb1qTbA1 |
| Source root | deploy/production/ |
| PR CI | [49127312803](https://github.com/hossain0707/Falvorn-SPYDR-CEO/actions/runs/49127312803) — passed |
| Main CI | [49127593411](https://github.com/hossain0707/Falvorn-SPYDR-CEO/actions/runs/49127593411) — passed |
| Source subtree Git identity | deploy: ffec0199be4f66b5fcfe53e523cb8e5d5183b83e; connectors: 4c3d5d10d03f24c2378ed1e7158ed78f9a1a5aa4 |
| Health | Nexus 2 ready, workspace ready, storage verified |
| Primary | cyankiwi/Qwen3.8-27B-AWQ-INT4, local-pull |
| Backup | openai/gpt-oss-20b, automatic fallback |
| Production Git automation | Verified READY and production alias matched runtime commit |
| Branch protection | Observed disabled; policy is documented but not enforced by GitHub settings |

## Implemented and evidenced

- Workspace V2 and saved Strategic Dialogue; human finalization and independent plan approval.
- Standard, legacy and expanded orchestration route to durable Qwen-first queue when active. Live local CEO plan and dialogue completion observed; live Groq fallback completed. No blanket certification of all failure paths.
- Nexus 2 bounded recursion, shared mission memory, agent messages, report rendering/export and human approval boundaries.
- Adaptive conversational budget, instant exact social responses, optional brief update, compact context.
- Connector v2 source committed and tested offline: dialogue thinking switch, SSE reading, provisional progress, bounded priority, telemetry. **Deployment of web code is not installation of the local connector.**
- No production credentials, mission texts, customer data, runtime logs or database dumps are included in Git.

## Open verification / blockers

1. Confirm local Windows connector v2 is installed and its startup banner is v2. Do not interrupt an active job. At audit there was no latest completed SSE or thinking-option acceptance evidence; this does not prove which connector binary is running.
2. Confirm actual bridge support for thinking flags and SSE. Measure quick/deep reply latency, first visible reply, reported tokens, compatibility fallback and cancellation. No model speed or quality parity claims.
3. Resolve UI health compatibility mismatch: workspace health legacy modelProvider label can still say Groq for standard/legacy. Durable providerPolicy and Nexus 2 health describe the configured routing. Actual recorded job/provider is authoritative for execution.
4. Improve active-node vs queued-task consistency in Mission Control; use localInference.node and lease heartbeat, not bare ready status, to identify the active agent.
5. Branch protection, required approvals and Vercel deployment gates should be configured and verified separately; not changed in this documentation-only task.
6. Formal security review, backup/restore drill, concurrency/scale, independent evidence verification and enterprise access control remain incomplete.

## Next maintainer

Start at [HANDOVER.md](HANDOVER.md), [PLANS.md](PLANS.md), [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) and [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md). Preserve the original landing page and simulator, existing mission data and NEXUS-100 separation. New scope requires explicit approval. Append release verification to a durable record and update this current summary whenever the runtime or configuration changes.

Historical status file from the pre-handover commit is preserved at [docs/legacy/PROJECT_STATUS-2026-12-14.md](docs/legacy/PROJECT_STATUS-2026-12-14.md).

## Product direction update — 2026-12-14
The owner clarified the primary goal: continuous management of multiple businesses, projects and ideas rather than one-off reports. [PRODUCT_VISION.md](PRODUCT_VISION.md) records the target and six future phases. [PLANS.md](PLANS.md) tracks OS01–OS06. Current runtime capabilities and unresolved verification remain unchanged. No new business OS feature is deployed by this documentation update.

## OS01 production release — 2026-12-14
PR #10 merged at b4400e781601d3601e07ceaa327aba75ccd6194a; Vercel production alias verified READY at dpl_Gown1mgsWQdoQUWVcMk17cJ2sCRR. PR CI 49144576972 and main CI 49144658784 passed. Live authenticated review/create remains untested. Earlier runtime baseline above is historical. Rollback dpl_E62SLkQR2EiAUwrghQVBVJK7fAK4.

## OS02 foundation candidate — 2026-12-14
Feature branch only; owner-bound workspace registry and scoped draft/list API, disabled by default. SQL design not applied; no UI selector, full workspace enforcement, budgets, permissions or live verification yet. OS03–OS06 pending. See docs/releases/2026-12-14-os02-foundation.md.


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
