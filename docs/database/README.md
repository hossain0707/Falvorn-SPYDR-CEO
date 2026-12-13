# Database recovery reference

These SQL files are reconstructed references based on observed production catalog and scheduler definitions, not original migration history. They have not been applied during reconciliation. Use only on a clean isolated environment after review. No customer rows or Vault secret values are included. Check existing RLS, grants, constraints, extensions and scheduler configuration before any migration. Do not apply blindly to the live project.

## Current database usage (2026-12-14)
Production uses existing mission JSON and usage tables; PR #5–7 did not change table schema. The tracked 202612090001_qwen_first_scheduler.sql migration broadens pending-job scheduler coverage; the schema and scheduler reference files remain historical recovery references, not a complete migration chain. Before applying any SQL, verify exact live schema, grants, backups and owner approval. Never publish mission rows, auth records, Vault values or private operational logs. See ARCHITECTURE.md at repository root for state contracts.
