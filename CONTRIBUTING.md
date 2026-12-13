# Contributing to SPYDR

Read [AGENTS.md](AGENTS.md), [HANDOVER.md](HANDOVER.md) and [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md). Use individual GitHub access, scoped branches and reviewed PRs. Do not push directly to main. No arbitrary external actions, credential exposure, public customer data, unauthorized database mutation or changes outside the request.

## Local verification

Use Python 3.13 (CI) and a current Node.js runtime (20+ recommended). Run:
```bash
python -m pip install "pytest>=8,<10"
python scripts/check.py
python -m pytest -q
node scripts/ui_logic_check.mjs
python scripts/check_production_release.py
node --test tests/qwen_first_routing.test.cjs tests/strategic_dialogue.test.cjs tests/workspace_v2_contract.test.cjs
```

Browser smoke test: CI uses Playwright 1.56.1, a Chromium/Chrome executable and local synthetic fixture. See scripts/check_workspace_v2_browser.cjs and .github/workflows/quality.yml for the exact setup. With Playwright installed, set NODE_PATH to its node_modules and CHROME_BIN to your Chrome executable if needed. Do not connect tests to production. The browser fixture is test-only and must not ship.

Historical `verify_production_snapshot.py` checks the recovered 38-file snapshot against its original manifest; it is not expected to pass on evolved main. Current syntax and change-record check is `check_production_release.py`. Compare actual Git tree/deployment fingerprints for current releases, not the historical manifest.

## Collaboration

Create a PR with purpose, test evidence, changes, scope and rollback. Update current documentation and append-only release/engineering records. Passing CI is necessary but not sufficient; verify live alias after authorized main merge. Existing automatic deployment is working; branch protection observed disabled, so follow policy and request owner enforcement separately.
