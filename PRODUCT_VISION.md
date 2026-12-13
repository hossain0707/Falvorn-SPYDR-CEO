# SPYDR — continuous business and project operating system

**Product vision recorded 2026-12-14 KST.** Owner-approved direction; not an implementation or deployment authorization.

## Main goal

One human owner should be able to direct multiple businesses, projects, ideas and missions through a persistent AI CEO and a dynamically organized digital workforce. SPYDR must go beyond one-off plans and reports: understand each user's objective, organize suitable agents, execute authorized digital work, create recurring automations, monitor real outcomes, identify next steps, and continually improve the operation. The owner provides direction, permissions and oversight; the system coordinates the work. This is a general-purpose operating system, not a gold-trading-specific product.

## Continuous lifecycle

Understand → strategize → organize → execute → monitor → evaluate → improve → automate → expand → continue. A completed mission is evidence for a CEO review, not necessarily completion of the business or project. The CEO identifies unresolved requirements, dependencies, next opportunities and monitoring needs, then proposes or schedules subsequent work according to an approved policy. Finite objectives may finish; ongoing operations may continue until paused, stopped, completed or constrained by permissions or resources. Do not manufacture work to keep the system busy.

## Target architecture

Human owner → portfolio AI CEO → independent business/project workspaces → workspace managers → dynamic departments and specialist/sub-agents → approved tools and automations → measured outcomes and scoped organizational memory → CEO review.

| Module | Target responsibility |
| --- | --- |
| Persistent CEO engine | Maintain durable goals, priorities, review checkpoints and next actions |
| Business lifecycle manager | Support ideas, businesses, research, software projects and finite or ongoing missions |
| Multi-business manager | Separate workspace goals, resources, data, permissions and budgets |
| Autonomous mission generator | Identify and propose dependency-aware follow-up missions from real evidence |
| Automation builder | Create approved scheduled and event-driven workflows; pause, resume and revoke |
| Tool intelligence | Detect needed capabilities, choose approved tools, request missing access |
| Permission engine | Enforce scoped grants, approval, spending limits and human escalation |
| Organizational memory | Preserve decisions, findings, evidence and outcomes within authorized scope |
| Performance intelligence | Monitor actual KPIs, deadlines, task results, failures and resource use |
| Self-improvement engine | Evaluate outcomes and propose improvements; no unreviewed self-modification |

## Autonomy and boundaries

1. Advisory: recommendations and reports.
2. Assisted: prepared actions and proposed workflows for review.
3. Supervised: individually authorized digital execution.
4. Bounded autonomous operations: recurring actions only within explicit permissions, budgets and schedules.
5. Organizational coordination: persistent management across multiple isolated workspaces within the same safeguards.

Autonomy is granted by the owner, not inferred from a mission title or a model response. Sensitive, irreversible, regulated or out-of-scope actions require appropriate human review and legal authority. Never assume authority to transact, send, publish, deploy, access accounts or modify production systems. Physical operations and legally required human roles remain human responsibilities. Tool connections must be real, least-privilege and revocable. Use verified receipts, idempotent execution, retries with limits, audit logs, cost controls, pause/stop and human escalation. No fake external execution, fabricated KPIs or uncontrolled recursive loops. Private business data and secrets stay outside public Git.

## Phased delivery

| Phase | Planned scope | Acceptance gate |
| --- | --- | --- |
| 1 | Persistent CEO and continuous mission lifecycle | Completed mission triggers a bounded CEO review and proposed next mission, with evidence, deduplication and explicit approval; restart-safe |
| 2 | Independent business/project workspaces | At least two different domain workspaces remain isolated, with separate goals, resources and permissions |
| 3 | Tool registry and permission engine | Real sandbox integration, scoped grants, denial tests, revocation and action receipts; no unapproved external writes |
| 4 | Durable automation and event-driven execution | Approved recurring/event workflows survive restart, enforce budgets and stop/pause controls, prevent duplicate side effects |
| 5 | Organizational memory and performance monitoring | Traceable findings, scoped retrieval, measured results and failure escalation; no invented metrics |
| 6 | Continuous improvement and portfolio management | CEO reviews outcomes and proposes evidence-based improvements across independent operations, without bypassing approval or changing its own code |

Candidate integrations (not connected by this plan): GitHub/Vercel/Cloudflare, Gmail/Calendar, Supabase/database, CRM/ERP, accounting/inventory, web/browser research, APIs and MCP tools. Integrate only as justified by user requirements and authorized access.

## Existing foundation and change control

Current Workspace V2, Strategic Dialogue, Qwen-first/Groq fallback, Nexus 2, Supabase mission persistence and report exports are the foundation. Current production is a human-approved text-deliverable system; persistent CEO loops, external tool execution, multi-business isolation, recurring automations and cross-mission organizational memory are future development, not shipped capabilities. Keep existing missions and original landing/simulator unchanged; keep NEXUS-100 separate unless explicitly authorized. Resolve existing connector v2 live verification and governance blockers in PLANS.md. Implementation requires a scoped branch, design and data-contract review, tests, preview, approval and verified release following AGENTS.md. Do not start implementation solely because this vision is recorded.

**One Human. One AI CEO. Multiple Organizational Possibilities.**
