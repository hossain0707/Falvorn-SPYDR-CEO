# Mandatory release checklist

Use with AGENTS.md and the PR template. Applies to changes by humans and AI. Document-only changes may skip live behavior tests with reason, but still verify source identity and automatic deployment if main merge triggers it.

## Before work
- [ ] Scope and owner authorization recorded; baseline main SHA, live deployment and rollback anchor checked.
- [ ] Inspect current source; preserve simulator, landing, mission data and NEXUS-100 boundary.
- [ ] Scoped branch created; acceptance criteria identified.

## Before merge
- [ ] Code/config/migration changes accompanied by regression tests and relevant runbooks.
- [ ] CHANGELOG, PROJECT_STATUS, DEVELOPMENT_LOG and new dated release record updated; ADR/PLANS/README adjusted as appropriate.
- [ ] No secrets, private logs, mission rows, user credentials or production fixture data committed.
- [ ] Quality checks passed for exact PR head; record run ID and failures/skips.
- [ ] Verify preview is READY, correct project/source and isolated from production credentials.
- [ ] Confirm main hasn't moved unexpectedly; inspect diff; owner-approved release scope; no force push.

## After merge
- [ ] Verify Git-triggered READY production alias matches merged SHA (not just a preview).
- [ ] Check health, source fingerprint/subtree, relevant authenticated behavior if possible, simulator and data preservation.
- [ ] Record actual deployment, commit, test evidence, timestamp/timezone, rollback and pending live acceptance in release record or linked PR verification section.
- [ ] Update current-status summary if changed; link to exact evidence. Never say production ready based only on mocked tests.
- [ ] Record local actions still required, such as Windows connector update, explicitly distinguish from cloud deployment.

Branch protection and required status checks must be separately enabled and confirmed by owner; a documented policy does not enforce GitHub settings. Never bypass checks or manually deploy unreviewed source.
