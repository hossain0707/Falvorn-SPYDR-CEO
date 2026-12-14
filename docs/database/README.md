# Database recovery reference

These SQL files are reconstructed references based on observed production catalog and scheduler definitions, not original migration history. They have not been applied during reconciliation. Use only on a clean isolated environment after review. No customer rows or Vault secret values are included. Check existing RLS, grants, constraints, extensions and scheduler configuration before any migration. Do not apply blindly to the live project.

## Current database usage (2026-12-14)
Production uses existing mission JSON and usage tables; PR #5–7 did not change table schema. The tracked 202612090001_qwen_first_scheduler.sql migration broadens pending-job scheduler coverage; the schema and scheduler reference files remain historical recovery references, not a complete migration chain. Before applying any SQL, verify exact live schema, grants, backups and owner approval. Never publish mission rows, auth records, Vault values or private operational logs. See ARCHITECTURE.md at repository root for state contracts.


## OS02 database and resource policy increment — 2026-12-14
OS02 database and resource policy candidate (2026-12-14 KST): canonical immutable mission scope enforced with generated UUID/composite FK and trigger; separate workspace daily local and cloud attempt budgets (defaults 100 local/3 Groq, user-selected at creation, existing owner/global cloud caps retained); transactionally reserved per job/provider before inference; external tools explicitly denied. Shared physical GPU and owner cap remain, no dollar budget or external grants. Scoped mutations require enabled durable mode, including after feature rollback. Added isolated PostgreSQL 16 CI acceptance using synthetic data; no production schema/config changed. Exact-head CI pending. Prior UI CI 49283387586 passed.
