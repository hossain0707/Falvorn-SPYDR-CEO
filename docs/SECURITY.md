# Current production security and limitations

Production is the Vercel/Supabase private-beta workspace; the [archived legacy security document](legacy/SECURITY.md) applies only to the original Python/SQLite app.

- Supabase Auth confirmed-user invitation allowlist, bearer session checks and owner-scoped mission access; server-side service role for storage with RLS and restricted grants documented in schema reference.
- Dedicated worker and connector authentication; fixed destinations, TLS, constant-time worker credential check; lease and version protection against stale writes.
- Separate production environment settings. No secrets, account lists, customer data or raw operational logs in public Git. Preview uses no production secrets; CI synthetic fixture only.
- Human finalization, explicit plan approval and approved execution budgets; no external actions. Model outputs are untrusted and require factual review. Structured outputs validated before commit; partial streamed reply is provisional and not private reasoning.
- Bounded input/output, deadlines, cloud quota, event/history size; same-origin checks and security headers. These are safeguards, not a penetration test.
- Known limitations: no enterprise RBAC/SSO, no independent immutable audit trail for production JSON, no hard global multi-worker concurrency guarantee, no certified privacy/compliance or disaster recovery. Local bridge support and real streaming require validation.
- Groq may receive conversation/task content during fallback. Only use authorized information. Do not expose local bridge directly to internet.
- Use individually authorized GitHub/Vercel/Supabase access and least privilege. Main protection was observed disabled; enforce review/CI via owner configuration and verify. Do not claim protections are enabled merely because they are documented.

Report suspected vulnerabilities privately to the project owner. Do not post exploit details or credentials in public issues. Rotate exposed credentials and document the fact of rotation, never values. See ARCHITECTURE, RELEASE_CHECKLIST and TROUBLESHOOTING.
