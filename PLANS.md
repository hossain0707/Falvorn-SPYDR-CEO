# Engineering plans

Prioritized 2026-12-14 KST. These are proposed tasks, not authorization to implement or deploy them. Do not infer completion from a plan.

| ID | Priority | Work | Acceptance evidence |
| --- | --- | --- | --- |
| P01 | P0 | Install connector v2 after current jobs finish | v2 startup banner, existing token works, healthy job claims |
| P02 | P0 | Live inference benchmark | Synthetic quick/standard/deep requests, queue/total/first reply, valid brief, actual thinking/transport, reported token counts, fallback reason; compare before/after without overclaim |
| P03 | P0 | Verify recovery and safety | Cancel/stale lease, malformed/truncated result, bridge disconnect, fallback quota, no specialist before approval |
| P04 | P1 | Mission visibility | Active department is identified from job node and heartbeat; consistent executing/waiting/completed labels across views |
| P05 | P1 | Provider health cleanup | Compatibility fields agree with durable policy without falsely asserting idle connector availability |
| P06 | P1 | Team release governance | Owner enables appropriate protected main, CI and review gates; verify settings, avoid bypass |
| P07 | P1 | Documentation discipline | Every PR has scope, tests, release note, handover status and actual deployment evidence |
| P08 | P2 | Reliability and backup/restore | Isolated restore drill, capacity, concurrency, timeouts, threat model |
| P09 | P2 | Evaluate smaller model | Only after P02; quality/latency/VRAM benchmark, no unapproved switch |
| P10 | P2 | Enterprise readiness | Design RBAC/SSO, evidence verification and external action permissions separately |

No NEXUS-100 integration or external action capability is part of the current authorized work. Public demo changes need explicit scope. See PROJECT_STATUS for verified work and blockers.
