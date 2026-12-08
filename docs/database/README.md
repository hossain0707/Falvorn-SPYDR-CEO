# Database recovery reference

These SQL files are reconstructed references based on observed production catalog and scheduler definitions, not original migration history. They have not been applied during reconciliation. Use only on a clean isolated environment after review. No customer rows or Vault secret values are included. Check existing RLS, grants, constraints, extensions and scheduler configuration before any migration. Do not apply blindly to the live project.
