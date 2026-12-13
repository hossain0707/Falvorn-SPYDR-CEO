# SPYDR engineering rules — mandatory change control

Applies to humans and AI coding agents. Owner directive: whenever anything is updated or edited, keep a permanent note.

1. Before changing files, identify the requested scope, current Git commit, production deployment and rollback point. Preserve the landing page, Simulation Showcase, Demo 1, Demo 2 and existing mission data unless explicitly authorized. Keep NEXUS-100 separate.
2. Create a scoped feature/fix branch and record issue, purpose, acceptance criteria and intended changes. No unrelated changes or silent configuration changes.
3. For every code, UI, model, schema, configuration, dependency, test or deployment change, update CHANGELOG.md and an append-only dated release record under docs/releases/. Update README, security, architecture, runbook and status documents where affected. Record exact file paths, before/after behavior, rationale, migration/configuration key names, test commands/results (including failures and skipped tests), risks and known limitations. Never commit secrets or private user data.
4. Commit code, documentation, migrations and regression tests together; use a meaningful message. Push and verify the Git commit and branch. Never force-push main. GitHub is the source of truth; normal production releases are blocked if source reconciliation or write access fails. Only the owner may explicitly authorize an exception; log and reconcile it before the next normal release.
5. Test in isolation and preview, then deploy the exact reviewed source from deploy/production/. Verify production health, source fingerprints, data preservation and relevant authenticated behavior. Record deployment ID, commit SHA, timestamp/time zone, rollback procedure and observed results. If live tests are not possible, state that explicitly.
6. Maintain PROJECT_STATUS.md with current live release, active model/provider, pending work, open defects, security limitations and release blockers. Record configuration changes without secret values. Never claim sync, verification or production readiness without evidence.
7. Keep release history append-only. Corrections must be dated and linked to the original entry. If GitHub is unavailable, keep a recovery record and report the blocker rather than claiming a successful commit.

## Definition of done
- Source, tests and relevant docs updated; change record complete.
- Tests and limitations recorded; exact Git commit pushed and verified.
- Preview checked; deployed source matches reviewed commit.
- Deployment and rollback recorded; live verification recorded or explicitly pending.

## Automatic deployment rule
Use the existing Vercel project's native Git integration once linked. Feature branches generate previews; reviewed and tested merges into main trigger production. Never deploy the legacy repository root or bypass required checks. See [automatic deployment runbook](docs/AUTOMATIC_DEPLOYMENT.md). The historical source manifest records one deployed snapshot; future releases need their own actual deployment verification record.

## Required handover and documentation discipline (2026-12-14)
Before any work, read README.md, HANDOVER.md, PROJECT_STATUS.md, ARCHITECTURE.md, PLANS.md and the latest release notes. Use DECISIONS.md to understand architectural choices, TROUBLESHOOTING.md for runtime inspection, RELEASE_CHECKLIST.md and the PR template for releases. Maintain DEVELOPMENT_LOG.md for every completed or interrupted engineering task, including precise links to evidence and next steps. Keep PROJECT_STATUS.md a coherent current-state summary; archive superseded statements rather than leaving conflicting current claims. Distinguish deployed server code, installed local connector, configured provider, successful live inference, and verified benchmark. Do not treat a prior chat or mock test as evidence of live behavior. For documentation-only changes, record unchanged runtime identity and any automatic deployment. Verify branch protection settings separately; policy alone is not enforcement. Never publish private execution logs, mission contents, keys, owner identifiers, database dumps or customer records. 

## Product direction (2026-12-14)
Read [PRODUCT_VISION.md](PRODUCT_VISION.md) before proposing work. Preserve the main goal: a persistent, general-purpose AI CEO coordinating multiple business/project workspaces, authorized agents, tools, automation and ongoing improvement. Treat completion of a report as a possible lifecycle checkpoint, not automatic permission to execute follow-up tasks. Do not confuse planned capabilities with current implementation, bypass approvals or assume external authority. Implement future phases only under separately authorized scope.
