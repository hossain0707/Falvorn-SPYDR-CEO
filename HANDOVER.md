# SPYDR handover — new developer or new AI conversation

You do not need private chat history to continue engineering. Work from the repository, and confirm live state rather than assuming a previous conversation is accurate.

## First 15 minutes

1. Clone or open the correct repository, inspect main, current working tree, open PRs and latest CI. Never discard another contributor's uncommitted work.
2. Read AGENTS.md, PRODUCT_VISION.md, PROJECT_STATUS.md, ARCHITECTURE.md, PLANS.md and the latest release record. Review DECISIONS.md before proposing architectural changes.
3. Identify the exact requested scope and relevant runtime files. Confirm production alias and Git commit using authorized Vercel access; use health endpoints for nonsecret status. Check live mission state read-only if necessary and authorized.
4. Create a scoped branch. State intended changes, acceptance tests and rollback point in the PR. Do not use the legacy root as production.
5. Run offline tests; inspect automatic preview; document results and limitations. Obtain owner approval for production release when not already explicitly granted. Merge only reviewed, passing work. Verify deployed commit and record evidence.

## Copy-ready instruction for another coding assistant

> Read AGENTS.md, PRODUCT_VISION.md, HANDOVER.md, PROJECT_STATUS.md, ARCHITECTURE.md, PLANS.md, DECISIONS.md and the latest dated release record before changing SPYDR. Treat deploy/production as authoritative web runtime. Check GitHub main and live Vercel alias, preserve existing user data, landing page and simulation showcase, keep NEXUS-100 separate. Work in a scoped branch, add regression tests and document every change. Never access or commit secrets or private mission data. Do not perform a production merge without authorization, verified preview and passing Quality checks. Record actual verification and unresolved blockers in the repository. Continue from recorded evidence, not assumptions from old chats.

## Access and ownership

- GitHub: request repository collaborator access from owner; use individual identities and reviewed PRs.
- Vercel: owner grants project access; existing project and production branch main, root deploy/production.
- Supabase: authorized read-only inspection by default. Migration and data mutations require separate scoped approval. Never export private rows into public repository.
- Model: existing Windows/Kaggle bridge and connector; owner retains worker token. Do not share secrets or start a duplicate connector.
- Do not assume application account access equals GitHub collaborator access. No enterprise team/RBAC feature yet.

If you cannot verify any dependency, state the blocker, keep changes on a safe branch and document exact partial work. Do not invent logs, test outcomes or deployment status.
