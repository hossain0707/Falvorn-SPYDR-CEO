# Architecture decision log

Retrospective decisions summarized from actual source, release records and owner-authorized work; not invented meeting minutes. Append new ADRs with date, context, choice, alternatives, tradeoffs and evidence.

| ADR | Decision | Rationale / tradeoff | Evidence |
| --- | --- | --- | --- |
| 001 | deploy/production is authoritative; retain legacy root | Preserve live app and historical standalone system; avoid wrong-root deployment | PR #1, reconciliation record |
| 002 | Native GitHub → Vercel | Reviewed branch previews and automatic main releases; requires correct project and CI checks | PR #2–3 |
| 003 | Durable local-pull Qwen primary, Groq fallback | Avoid exposing inbound local endpoint; preserve local reasoning and limited cloud backup; connector availability affects latency | PR #4 |
| 004 | Store mission state in owner-scoped versioned JSON | Reuse existing schema and atomic version checks; bounded histories and explicit recovery; not full event sourcing | api/nexus2.js, DB reference |
| 005 | Human-controlled finalization and approval | Discussion/planning is not permission to execute; no autonomous external actions | PR #5 |
| 006 | Frontend V2 preserves execution core and simulator | Improve UX without replacing engine; preview synthetic fixture isolated then removed | PR #5 |
| 007 | Adaptive budgets and narrowly matched instant replies | Avoid unnecessary inference, preserve substantive reasoning; heuristic rather than a learned classifier | PR #6 |
| 008 | Dialogue-only explicit thinking and incremental SSE | Improve conversation latency while preserving specialist policy; bridge compatibility and real latency must be measured | PR #7 |
| 009 | One connector, bounded dialogue priority | Keep local resource use manageable; no preemption; aged jobs regain priority | PR #7 |
| 010 | Private operational data outside Git | Public code/docs safe for team handover; authorized runtime inspection remains separate | AGENTS.md, SECURITY.md |

All are current unless superseded by a dated ADR. No production model replacement approved. No secret values or personal/customer data in decisions.

### ADR 011 — Continuous, general-purpose operating system (planned direction, 2026-12-14)
Keep Nexus 2 as mission execution foundation; plan a persistent CEO/business lifecycle above it. Distinguish a finite mission from an ongoing business, use evidence-driven follow-up and scoped owner authorization rather than infinite autonomous loops. A general-purpose multi-workspace design avoids hardcoding one industry. Target and gates: PRODUCT_VISION.md. No implementation decision or schema migration approved here.

### ADR 012 — OS02 staged foundation (2026-12-14)
Use a separate service-only organization registry with stable IDs rather than labels or fake missions. Preserve old mission rows; assign new drafts server-side, inherit continuity lineage. Keep feature disabled until isolated database and full-route isolation review. Existing owner-global caps and legacy routes retained in this increment; not a security boundary between workspaces.


## OS02 scope enforcement increment — 2026-12-14
OS02 scope enforcement increment (2026-12-14 KST): when feature enabled, workspace mission IDs require matching scope and registry membership before dispatch/delegation; scoped list/create and dialogue-start supported; continuity reconciliation checks scope. Portfolio list stays intentionally owner-wide. Existing unscoped rows unchanged. No migration, deployment enablement, model switch or external actions. Tests added; exact-head CI pending. UI must supply scope before activation.


## OS03-01 tool permission foundation — 2026-12-14
OS03-01 first increment authorized for development only, 2026-12-14 KST. Feature-gated tool registry and one-shot human-confirmed grant/execute/revoke API scoped to an approved mission and organization. Initial adapter fixed to public GitHub repository metadata GET; no credentials, arbitrary URLs, external writes or automatic agent execution. Conditional DB claim before request, terminal receipt, no retry on uncertainty. SQL design includes owner/mission composite FK and irreversible transitions. Mocked regression tests added; exact-head CI and disposable DB acceptance pending. Production remains OS02 commit 882641d4927064981d80d2471af5b5a50582f63c / dpl_2dLdsrmi3dXRtAhDXKFibeg7z1bQ; no production config/schema changes, no external provider request. Phase 2 documentation PR #12 separate and live acceptance still in progress. Remaining: SQL tests, permission UI, agent proposal-to-approval workflow, real sandbox acceptance, reconciliation and rate limits, release approval.
