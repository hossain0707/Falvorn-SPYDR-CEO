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


## OS03-05 customer connection foundation — 2026-12-14
OS03-05: customer account connection candidate separate from agent grants. Google Calendar list-readonly OAuth authorization-code flow, S256 PKCE, hashed one-use ten-minute state, owner/workspace FK, encrypted AES-256-GCM envelope bound to owner/scope/connection, no token disclosure, local disconnect clears envelope. Online short-lived access token only; no refresh token retention or provider-wide revocation. Integrations UI connect/list/disconnect. Disabled by independent SPYDR_ENABLE_CUSTOMER_CONNECTIONS and requires Google OAuth client/redirect/key configuration; no credentials or live consent supplied. Connection is NOT yet a Google Calendar agent tool, and additional provider adapters require review. Mocked OAuth tests and disposable PostgreSQL added. Google OAuth docs: https://developers.google.com/identity/protocols/oauth2/web-server and https://developers.google.com/workspace/calendar/api/v3/reference/calendarList/list. No production migration or configuration changes.


## OS03-06 scoped private tool and MCP sandbox — 2026-12-14
OS03-06: reviewed MCP sandbox transport (2026-07-28 JSON-RPC, strict schema, bounded JSON/SSE, fixed administrator endpoint, no arbitrary model host/tool) and customer Google Calendar read-only summary adapter. Real isolated loopback MCP protocol test added, no live external MCP endpoint configured. Calendar grants reference exact active workspace connection; provider returns only counts/access-role summary, no calendar names or event data. Account context and persisted private tool evidence block Groq fallback; inherited CEO follow-up stays local-only. This privacy boundary needs full route review before release. Feature flags and authorized consent required. No live credentials, external account call or production changes. Existing OAuth implementation stores short-lived tokens only. Prior OAuth candidate CI 49295462328 passed; latest CI pending. Remaining: real authenticated sandbox with owner consent, provider renewal/verification, broader tool adapters and arbitrary-customer MCP onboarding after threat review.
