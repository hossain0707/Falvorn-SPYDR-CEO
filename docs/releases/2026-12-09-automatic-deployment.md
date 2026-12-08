# GitHub → Vercel automatic deployment preparation — 2026-12-09 KST

## Requested change
Use native Git integration rather than manually uploading production files. Retain the existing Vercel project and domain, existing environment variables and database, and byte-identical current runtime.

## Baseline
- Repository: hossain0707/Falvorn-SPYDR-CEO; production branch: main.
- Source baseline: dda2e6e6a9b3fdf41ead5d1791e6b64b015528d3; live Vercel deployment: dpl_4RimoA6eeCHrxAYoDX3GbUuiPX8g.
- Existing Vercel project: falvorn-spydr-ceo; runtime root: deploy/production/.
- Verified that Vercel's GitHub repository discovery can see the repository and its default branch main.

## Configuration and outstanding action
Submitted project update for rootDirectory=deploy/production, framework=null, sourceFilesOutsideRootDirectory=false, gitForkProtection=true. The API accepted the update but its readback omits these fields; confirm root and fork protection in dashboard before connecting Git. The existing project has no repository link. Available project creation action does not reconnect an existing unlinked project; do not create a second project or move domains. Connect the existing repository from Vercel project Settings → Git and confirm main as production branch in Production environment settings. First Git-triggered build and automatic alias assignment remain unverified.

## Release procedure
For future changes, create a branch, update CHANGELOG.md and an append-only docs/releases/ record, run regression tests, review Vercel preview, and merge only after required checks pass. Native Vercel Git integration then builds main and assigns production automatically when successful. GitHub branch protection / Vercel deployment checks must be configured and verified separately; workflow execution alone is not a production gate. Do not add a second competing deploy workflow. Do not put any provider or deploy credential into Git.

## Verification and rollback
No runtime source edits, environment value changes, database writes or new production deployment in this preparation. Verify the first Git deployment's actual commit, Ready state, production alias and /api/workspace?action=health plus /api/nexus2?action=health. Confirm existing reports and simulations remain available. The known rollback candidate is dpl_4RimoA6eeCHrxAYoDX3GbUuiPX8g; use Vercel rollback for an urgent regression, then fix/revert in Git and restore automatic assignment. Do not revert the database blindly.

## CI change
Extended Quality checks to validate production JavaScript/JSON entrypoints and require a new release note, changelog and status update for runtime or connector changes in pull requests. This check is not itself a branch protection rule; required status checks still need dashboard configuration.
