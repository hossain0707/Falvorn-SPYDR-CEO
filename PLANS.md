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


## OS02 production release — 2026-12-14
OS02 production release — 2026-12-14 KST. Owner authorized release. PR #11 merged at 882641d4927064981d80d2471af5b5a50582f63c; production alias READY at dpl_2dLdsrmi3dXRtAhDXKFibeg7z1bQ. Exact candidate CI 49284461984 passed (both jobs), main CI 49285689441 passed at audit. Migration 20261214122436 spydr_os02_workspace_release applied with restricted same-database pre-migration snapshot and transactional preservation check. First migration attempt failed SQL syntax; catalog verified no changes, corrected quoting and reapplied successfully. All existing mission rows preserved exactly at post-migration verification. Production-only SPYDR_ENABLE_ORGANIZATIONS=true. Live workspace and Nexus 2 health returned HTTP 200, ready, storage verified, organizations enabled; workspace HTML contains selector and creation dialog. Local Qwen primary configured, Groq fallback configured; actual live inference and authenticated two-domain acceptance not verified. No external grants. Free plan lacks automatic backup; snapshot is not a full off-site backup. Retain restricted snapshot pending owner-reviewed backup/retention decision; do not restore it over newer data. Rollback: before any scoped missions, prior deployment dpl_Gown1mgsWQdoQUWVcMk17cJ2sCRR is compatible with unscoped rows; after scoped rows exist, do not revert to old application code that lacks scope guards. Prefer disabling feature on OS02-capable code or forward fix; retain DB constraints and ledger. OS03–OS06 remain planned.
