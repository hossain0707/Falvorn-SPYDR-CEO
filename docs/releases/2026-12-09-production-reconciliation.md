# Production reconciliation — 2026-12-09 KST

Purpose: restore GitHub as source of truth after write permission failures, without replacing the live deployment.

Previous GitHub main: aa6b18d9e8c9992b5526464993f36cdfcad8e580.
Production alias: https://falvorn-spydr-ceo.vercel.app/
Live deployment: dpl_4RimoA6eeCHrxAYoDX3GbUuiPX8g.
Source recovery commits: 82412f5911eaedfc141878ddd0fd6d8c571a91dd (12 API files) and 815f80b7400f1ad97cbfe3550b42ea4880d2bf56 (26 frontend/config files).

All 38 deployed raw file fingerprints were matched before creating Git objects. Manifest includes Git blob IDs and raw SHA-1. The original vercel.json came directly from the source API because the built preview transformed it. Common secret patterns and email-like strings were checked; the public form placeholder you@company.com is intentional. This is not a comprehensive security audit. No environment values, user records, private prompts or database exports are committed.

See CHANGELOG.md for earlier releases. Source tree includes the landing page, both simulations, real workspace, report studio, model routing, and orchestration API. Existing root Python application is retained as historical/standalone code, not the live Vercel runtime. All runtime paths are relative to deploy/production/. The connector is outside the deployed directory. Temporary recovery previews must never be promoted or included in source.

Verification: existing live health had storageVerified=true and both workspace and Nexus 2 ready. Exact source recovery verified 38/38; Qwen connector Git blob 6e51e585db66826803ba7852eb82f1638e9838d8. Previous isolated tests are recorded, not represented as freshly rerun live integration tests. The new verification script checks raw and Git hashes plus JS syntax; connector tests are synthetic. No production deployment required for this reconciliation.

Rollback: for a future runtime regression, restore the last verified source and redeploy with its matching configuration, or use the Vercel rollback target dpl_4RimoA6eeCHrxAYoDX3GbUuiPX8g while that deployment is retained. Do not roll back database state blindly. Revert repository changes with a normal Git revert, never force-push. Current deployment remains unchanged.

Known limitations: Groq currently active; local-pull activation and live end-to-end acceptance pending; authenticated browser QA, long-term cross-mission memory, OAuth integrations and performance benchmarks pending. NEXUS-100 remains separate. GitHub is not currently connected as a Vercel automatic deployment source; use verified deploy/production source for manual releases until reviewed Git integration is configured.
