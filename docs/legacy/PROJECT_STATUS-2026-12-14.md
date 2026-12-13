# SPYDR project status — 2026-12-09 KST

- Live production: https://falvorn-spydr-ceo.vercel.app/workspace.html
- Deployment: dpl_4RimoA6eeCHrxAYoDX3GbUuiPX8g. Reconciliation does not change production.
- Authoritative web runtime: deploy/production/ (38 verified source files); GitHub reconciliation branch contains original deployed bytes. Original root application remains available as standalone legacy implementation.
- Active model: Groq openai/gpt-oss-20b. Qwen model cyankiwi/Qwen3.8-27B-AWQ-INT4 (65536 context verified by user's local vLLM response). Local discovery and JSON inference passed; 14.7158733 seconds for 58 completion tokens, including 36 reasoning tokens. This does not establish production throughput.
- Durable local-pull mode is deployed but not activated. Requires dedicated worker token and running Windows connector. Expanded Nexus 2 only; legacy and standard use Groq. Local concurrency 1. Job deadline 30 minutes, poll 5s, heartbeat 20s. Daily quota 10 per owner / 25 globally; fallback separately reserved.
- Two conditional Supabase cron jobs installed and active. No production DB writes were made in reconciliation. Existing mission data and simulator preserved.
- Pending: activate connector, test authenticated planning/approval/long jobs/recovery/cancellation/live Groq fallback; browser acceptance tests; quota/latency benchmarking; cross-mission memory and enterprise OAuth. No claim of production-grade certification. NEXUS-100 untouched.
- Release rules: AGENTS.md. See docs/releases/2026-12-09-production-reconciliation.md and production-source-manifest.json for reproducibility.

- CI/CD preparation: GitHub main contains verified production source. Vercel root-directory update submitted for deploy/production; dashboard readback and existing project Git link still pending. See docs/AUTOMATIC_DEPLOYMENT.md. Native deployment not verified; current production remains dpl_4RimoA6eeCHrxAYoDX3GbUuiPX8g.

- Native Git connection confirmed on 2026-12-09 KST: existing Vercel project is linked to hossain0707/Falvorn-SPYDR-CEO. First Git-triggered build and production alias verification pending.

- 2026-12-09 KST — Qwen-first all-engine routing and separate quota accounting. Existing Groq daily RPC now called only for actual cloud fallback in durable mode; local work uses mission budgets, single connector concurrency and 30-minute job deadline. Without authenticated connector token the existing cloud route remains active. Standard planning, standard task and legacy advance use same durable queue when configured; existing approval and result validators reused. Scheduler predicate broadened for standard and legacy pending jobs. No table schema or usage counter resets. CI mocked routing tests included; live connector activation, browser acceptance and actual fallback pending. Rollback: revert this commit and scheduler predicate to previous reference after draining pending jobs. Baseline production dpl_EEpwaef3KkBrkUEn4ncCRhVEJypX; baseline main 4b4887ef10d06365719fd52b051556b6cf40c4af.

- 2026-12-13: Workspace V2 design preview in progress on feature/spydr-workspace-v2; production unchanged. Fixture uses synthetic data; remove before production merge. Live authenticated regression and owner approval required.

- 2026-12-13: owner approved V2 and strategic dialogue for production after validation. Candidate uses existing queue/storage, no schema or secret changes. Production verification and authenticated acceptance pending; see release record.

- 2026-12-13: adaptive dialogue release candidate; prior live greeting completed via Qwen. Live latency benchmarking and authenticated acceptance of new dialogue pending. No new credential or schema changes.

- 2026-12-14: inference optimization candidate; five missions preserved, no pending jobs at preflight. Connector v2 installation and real GPU/streaming acceptance pending. See docs/releases/2026-12-14-optimized-inference.md.
