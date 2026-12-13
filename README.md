# SPYDR CEO by Falvorn AI

**One intelligence. An entire AI workforce.** A human-supervised, model-backed AI company workspace for strategic discussion, mission planning, approval, specialist orchestration and text deliverables.

[Live website](https://falvorn-spydr-ceo.vercel.app/) · [Private workspace](https://falvorn-spydr-ceo.vercel.app/workspace.html) · [Simulation showcase](https://falvorn-spydr-ceo.vercel.app/showcase.html)

## Start here — humans and AI coding assistants

Read [AGENTS.md](AGENTS.md), [HANDOVER.md](HANDOVER.md) and [PROJECT_STATUS.md](PROJECT_STATUS.md) before making any change. GitHub is the source of truth. The current production web runtime is **deploy/production/**. The root Python application and root public assets are legacy standalone implementations, not the live Vercel application.

| Resource | Purpose |
| --- | --- |
| [PRODUCT_VISION.md](PRODUCT_VISION.md) | Main product goal and continuous operating model |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Current components, API and data flow |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | Current runtime baseline, verified capabilities and blockers |
| [HANDOVER.md](HANDOVER.md) | New developer / new chat continuation guide |
| [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) | Chronological engineering evidence |
| [CHANGELOG.md](CHANGELOG.md) | Feature history |
| [DECISIONS.md](DECISIONS.md) | Architecture decisions and rationale |
| [PLANS.md](PLANS.md) | Priorities, open issues and acceptance gates |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Diagnose live execution safely |
| [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md) | Required release procedure |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Team collaboration and local tests |
| [Connector runbook](docs/QWEN_CONNECTOR_RUNBOOK.md) | Windows Qwen worker installation |
| [Deployment runbook](docs/AUTOMATIC_DEPLOYMENT.md) | Native GitHub/Vercel release |
| [Security](docs/SECURITY.md) | Current trust boundaries |
| [Database](docs/database/README.md) | Schema and migration references |
| [Release records](docs/releases/) | Append-only release evidence |
| [Historical standalone README](docs/legacy/README.md) | Original Python/SQLite application |

## Long-term product goal

SPYDR is evolving toward a persistent, human-supervised business and project operating system: one owner, multiple independent organizations and projects, a continuous AI CEO, dynamic workforce, authorized tools, automation, measured outcomes and ongoing improvement. See [PRODUCT_VISION.md](PRODUCT_VISION.md) for the authoritative target and phased acceptance gates. These are planned capabilities, not claims about today's production.

## Current product

- Command Center, AI CEO Office, Mission Control, Workforce HQ, Communication Hub, Knowledge Center, Deliverables Studio, Approval Center and AI Infrastructure.
- Strategic Dialogue: persisted conversation, context-aware response depth, draft brief, human finalization; quick mission creation remains available.
- CEO plan generation, separate human approval and bounded Nexus 2 specialist/sub-agent work with recorded consultation, clarification, review and mission memory.
- Qwen 27B AWQ via a local-pull Windows connector to the Kaggle/vLLM bridge; Groq GPT-OSS-20B automatic fallback. One connector executes one job at a time. No fixed local daily quota; mission budgets and deadlines apply.
- Updated connector supports dialogue thinking options and compatible SSE progress. Actual v2 installation, bridge compatibility and live latency improvement are **not verified** as of the latest audit.
- Owner-scoped Supabase mission persistence, actual job-state visibility, report exports (DOCX, Markdown, text and browser print/PDF). No autonomous external actions or claim of independently verified research.

## Develop and test

```bash
git clone https://github.com/hossain0707/Falvorn-SPYDR-CEO.git
cd Falvorn-SPYDR-CEO
git switch main
git pull --ff-only
git switch -c feature/your-scoped-change
python -m pip install "pytest>=8,<10"
python -m pytest -q
python scripts/check_production_release.py
node scripts/ui_logic_check.mjs
node --test tests/qwen_first_routing.test.cjs tests/strategic_dialogue.test.cjs tests/workspace_v2_contract.test.cjs
```

Python 3.13 is used in CI, connector requires 3.10+, Node.js with native fetch and node:test is required (Node 20+ recommended). See CONTRIBUTING for the browser test. Tests use synthetic data and mocked providers; they do not require production credentials. The historical snapshot checker is only for the original reconciliation commit, not current main.

## Deploy

Feature branch → automatic Vercel preview → passing Quality checks → reviewed/authorized PR merge to main → automatic production build → verify actual alias, health and source identity → record result. Never deploy the legacy root. Production configuration is managed outside Git, with no secrets or user records committed. See the release checklist. Git connection and automatic deployment are verified; branch protection was observed disabled and should be enabled by the owner when ready.

**Current limitations:** private beta, no enterprise RBAC/SSO, no external browsing or actions by agents, no guarantee of factual correctness, no parallel GPU execution with the single worker. Public code is not a public mission database. See PROJECT_STATUS and PLANS for explicit verification status.

Licensed under [MIT](LICENSE).
