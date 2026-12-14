# Engineering development log

Dated, append-only engineering evidence index. This is a retrospective reconstruction from committed release records and merged PRs, not raw internal conversation logs. Private runtime logs remain in authorized systems. Older historical evidence is not rewritten.

| Date (KST) | Milestone | Evidence |
| --- | --- | --- |
| 2026-12-09 | Reconciled existing live source into deploy/production, retained legacy app | [PR #1](https://github.com/hossain0707/Falvorn-SPYDR-CEO/pull/1), [reconciliation](docs/releases/2026-12-09-production-reconciliation.md) |
| 2026-12-09 | Prepared and verified native Git connection | [PR #2](https://github.com/hossain0707/Falvorn-SPYDR-CEO/pull/2), [PR #3](https://github.com/hossain0707/Falvorn-SPYDR-CEO/pull/3) |
| 2026-12-09 | Qwen-first all-engine durable routing and separate Groq quota | [PR #4](https://github.com/hossain0707/Falvorn-SPYDR-CEO/pull/4), [release](docs/releases/2026-12-09-qwen-first-routing.md) |
| 2026-12-13 | Workspace V2 preview then Strategic Dialogue release | [PR #5](https://github.com/hossain0707/Falvorn-SPYDR-CEO/pull/5), [release](docs/releases/2026-12-13-strategic-dialogue.md) |
| 2026-12-13–14 | Adaptive conversation and instant replies | [PR #6](https://github.com/hossain0707/Falvorn-SPYDR-CEO/pull/6), [release](docs/releases/2026-12-13-adaptive-strategic-dialogue.md) |
| 2026-12-14 | Adaptive thinking, compatible SSE, context/scheduling/telemetry | [PR #7](https://github.com/hossain0707/Falvorn-SPYDR-CEO/pull/7), [release](docs/releases/2026-12-14-optimized-inference.md) |
| 2026-12-14 | Verified runtime commit/production alias, passing main CI; corrected current docs and added onboarding | [handover release](docs/releases/2026-12-14-engineering-handover.md) |

## Required entry format for future work

- Date/time zone, request and acceptance criteria.
- Branch, PR, commit, exact changed paths; rationale and before/after.
- Tests executed, result/run links, failed or skipped checks and why.
- Preview and production deployment ID, Git SHA and observed health; if not deployed, say so.
- Data/config impact, rollback, blockers and next owner action.
- Relevant ADR and release links; no secrets, prompts, private mission content or fabricated measurements.

Use this index plus the detailed release notes; Git history records actual diffs. Update PROJECT_STATUS for current state, not merely append another contradictory pending entry.

## 2026-12-14 — Product vision clarified
Owner requested recording the continuous, multi-business/project operating system direction. Added PRODUCT_VISION.md and aligned README, roadmap, plans, status, developer instructions and decisions. Documentation only; no runtime changes. See [vision record](docs/releases/2026-12-14-continuous-business-os-vision.md).

## 2026-12-14 — OS01 first implementation increment
Owner authorized sequential roadmap development. Added persistent review domain, durable queue integration, mission/approval UI, regression tests and release record. No schema or connector changes. Candidate verification in PR; later phases remain pending. See docs/releases/2026-12-14-os01-continuous-ceo.md.

## 2026-12-14 — OS01 verification and OS02 foundation
Verified PR #10, exact-head CI and live Vercel alias. Started feature/os02-workspace-foundation from b4400e781601d3601e07ceaa327aba75ccd6194a; see docs/releases/2026-12-14-os02-foundation.md for implementation, pending tests and remaining gates.

OS02 initial CI 49146150854 failed at the historical frontend backend allowlist; all earlier steps passed, downstream tests skipped. Commit ee2884444fb4478b7fe2c55a78ac056bb959ca00 adds only the reviewed _organizations.js path. Expanded mocked tests for two same-owner workspaces and quota/confirmation. Exact-head CI and preview verification pending. UI and full route isolation still pending.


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
