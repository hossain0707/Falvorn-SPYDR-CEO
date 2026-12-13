# Workspace V2 design preview — 2026-12-13 KST

Scope: owner-approved frontend-only design branch. Production remains dpl_7HSa6H6eEKtmGNGuwBNxioxCk1zd / main 7cb2c3939d2f717ec7dcb2b3b466d76dec289154. No API, model, worker, database, credentials, public landing or simulator file changes. No merge without owner approval.

Adds consistent forest-green/gold shell, Command Center, CEO Office (existing mission creation and plans), Mission Control with persisted job-state labels and completed-task counts, Workforce HQ hierarchy, read-only recorded Communication Hub, mission-scoped Knowledge Center, Deliverables and Approval centers, AI Infrastructure with actual job state and reported counters, and a theme toggle. Existing IDs, authentication, mission actions, report exports and Nexus controls retained. Adds 15-second read-only refresh while signed in, with focus/dialog/open-details/visibility guards; no automatic inference calls. No fabricated generation percentages, ETA, hardware telemetry or new external integrations.

Preview-only route workspace-design-preview.html loads an explicit synthetic fixture, no real auth or API requests, and blocks all mutations. Remove the fixture route and script before any production merge unless separately approved. Normal workspace uses existing same-origin API and still requires valid auth and environment configuration; preview does not receive production secrets. Design fixture data are illustrative, not live metrics.

Files: deploy/production/workspace.html, deploy/production/workspace-core.js, deploy/production/workspace-v2.css, deploy/production/workspace-v2.js, deploy/production/workspace-v2-fixture.js, deploy/production/workspace-design-preview.html. Tests: static contract and syntax checks to be run in CI; authenticated real preview and live production regression pending. Rollback: discard branch; production unchanged.

Follow-up before review: guarded preview entry until frontend boot; corrected synthetic storage status, focus-aware polling and dark-mode sign-out; added headless Chrome smoke checks and screenshot artifacts using synthetic data only. Browser tests must pass before any promotion. No backend changes.

## Verified preview — 2026-12-13 KST

- Reviewed runtime commit: 8860bd94c7ed0689cf2e95f03cb29b20f01535ea. Automatic Vercel preview: dpl_5J9iFg8vAddyNjNnuJwpPe8NzroM, READY; https://falvorn-spydr-65dnvwux5-najmuleee1996-6229s-projects.vercel.app/workspace-design-preview.html.
- Quality checks run 49112873061, job 151076451631: all steps passed, including existing integration and Qwen routing tests, frontend contracts, and headless Chrome synthetic fixture smoke tests. Desktop/mobile screenshots uploaded as CI artifacts.
- Preview page accessible; production alias still dpl_7HSa6H6eEKtmGNGuwBNxioxCk1zd. No merge or production deployment. Live authenticated end-to-end regression remains pending; synthetic metrics are not live telemetry. Remove fixture files and fixture-dependent CI before eventual production merge, replacing them with appropriate safe regression tests. Owner design review required.
