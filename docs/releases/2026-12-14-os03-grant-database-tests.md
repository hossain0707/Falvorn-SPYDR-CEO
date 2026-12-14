# OS03-01 database acceptance candidate

OS03-01 hardening: database CI now tests real PostgreSQL scope foreign key, irreversible conditional claim, expiry, revocation, required receipt, immutable resource and restricted roles. Service inserts limited to grant identity fields, no client expiry override. Added approval recheck regression. No production change. Broad external tool permission remains false; this candidate introduces only a separate one-shot exact-resource grant, disabled by SPYDR_ENABLE_TOOLS until reviewed and enabled. UI, agent requests, provider rate budgets, uncertain-claim reconciliation and real sandbox acceptance remain pending.

Baseline production remains OS02 882641d4927064981d80d2471af5b5a50582f63c. Candidate base 46a62b9211252eb62b88c6219a5f9f14726c2153. Tests run by Quality checks on disposable PostgreSQL; results pending. No production migration, deployment, grants or external requests.
