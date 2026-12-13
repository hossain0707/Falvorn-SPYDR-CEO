# Native automatic deployments (existing SPYDR project)

**Current status (2026-12-14 KST):** Native GitHub-to-Vercel deployment is active and verified through PR #7 and its main commit. Root directory deploy/production, production branch main. No new project is required. The following setup steps are reference for recovery, not pending tasks. GitHub main branch protection was observed disabled; do not assume enforcement.

1. In [existing Vercel project settings](https://vercel.com/najmuleee1996-6229s-projects/falvorn-spydr-ceo/settings), confirm Root Directory is `deploy/production`, framework Other, and preserve existing build/output settings. Never use the standalone Python repository root.
2. Open [Git settings](https://vercel.com/najmuleee1996-6229s-projects/falvorn-spydr-ceo/settings/git). Connect `hossain0707/Falvorn-SPYDR-CEO`; authorize the Vercel GitHub App for this repository if requested. Confirm production branch `main` and automatic production domain assignment.
3. Keep fork protection enabled. In GitHub, require PR review as appropriate, passing Quality checks and no force pushes to main; where available configure Vercel Deployment Checks to require passing checks before production promotion. Do not assume settings are enabled until verified. Public previews must not have production credentials.
4. Verify a Git-triggered deployment for the correct commit: Ready state, production domain, workspace/Nexus health, and existing landing/showcase. Do not promote a failed preview.
5. From then on push feature branches for previews and merge approved changes into main for production. Vercel records deployment status and Git commit. Update change records and status before every release and record resulting deployment ID afterward. Do not regenerate the historical reconciliation manifest to pretend changed source is the old production snapshot.

Rollback: retain the prior verified deployment. Revert the faulty commit via PR or use Vercel rollback to restore traffic urgently; verify subsequent Git auto-assignment before resuming releases. Keep secrets in Vercel; do not duplicate them in GitHub.

See [release checklist](../RELEASE_CHECKLIST.md) and [current status](../PROJECT_STATUS.md). A docs-only merge may trigger a new production deployment with identical runtime bytes; verify source tree and alias.
