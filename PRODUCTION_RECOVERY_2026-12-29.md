# QR-V production recovery and repository reconciliation — 29 December 2026

Founder and architect: One Gregory Onegodian. ONEGODIAN, LLC.

## Source inventory
`repo-family.inventory.json` records exact main commit/tree and file blob identifiers for 18 QR-V-named repositories and two related integration repositories. It is a source inventory, not a claim that each source is operational. Three pre-existing reference copies in qrv-node match the source commits byte-for-byte: marketing (30 files), infrastructure (12), registry (34). Preserve history and do not deploy an archive or remove a repository before capability parity is proven. The existing `integration/multi-builder` branch of qrv-node diverges from main (104 behind, 4 ahead at inspection); do not overwrite or merge it wholesale.

## Live findings
- Hostinger qrv.network: connected to qrv-node, current deployment d3845036.
- Hostinger api.qrv.network: incorrectly connected to issuer-qrv, current deployment 0263e377. /healthz, /readyz and /version return login HTML after redirects rather than canonical API JSON.
- Public platform requests from the test client timed out; the deployed source mapping is confirmed, but availability is not.
- Supabase project qrv-registry is INACTIVE and schema listing returned an inaccessible-database error. Do not assume an empty database or create a second registry.
- API main 386b0ff migration had a syntax-corrupted credential DDL block; a local recovery candidate repairs it and validates isolated PostgreSQL migrations.
- Node main d3845036 package-lock did not match express-rate-limit/websocket-driver security pins. Refreshing the lock restored clean installs and local validation; integration lane coordination is required.

## Required release order
1. Restore access to the existing registry project and confirm that it is the single intended writable source. First inspect and back up the actual database; do not run migrations or create records until approved.
2. Repair API source, validate real migration/schema, deploy API to an isolated staging/preview; verify readiness, authorization and public data minimization (no original recipient or owner disclosure for restricted records).
3. Confirm the Hostinger API repository binding, preserve rollback to the prior exact deployment, and obtain founder approval for replacing the legacy app binding with qrv-api. Configure secrets through the hosting secret store only.
4. Reconcile qrv-node integration lane and its lockfile, verify fail-closed real API calls and protected routes.
5. Run controlled fixture issuance/verification/revocation against a disposable registry; verify no cross-tenant access, correct privacy, audit/lineage, expiry, and no false signatures. Real Ed25519, billable subscriptions, production credentials and production issuance remain uncertified.
6. Obtain independent security review and founder release approval; deploy and verify public routes and canonical JSON. No automatic production deployment, destructive deletion, database recreation, or billing activation.

## Rollback
Retain all source repositories, Hostinger versions and database backups. Revert source-only audit updates independently of application/database changes. Do not roll back registry data by overwriting live state.
