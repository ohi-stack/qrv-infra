# QR-V Network Routing Map — proposed compatibility policy

**Source reconciliation:** 2026-12-30. This is a non-mutating documentation correction to PR #10's historical proposal. It is not proof of any DNS record, redirect, active origin, API readiness or production issuance. No DNS or hosting change is authorized by this document.

## Canonical authority

| Hostname | Intended repository | Boundary |
|---|---|---|
| `qrv.network` | `ohi-stack/qrv-node` | Browser-facing platform, public/protected routes and verification presentation |
| `api.qrv.network` | `ohi-stack/qrv-api` | Canonical API and registry data boundary; no duplicate backend |

The independent service-host topology and first-certificate mutation flow previously documented on this page are historical, retained in Git, and must not be reactivated. `qrv-registry` is registry schema/source; other historical QR-V repositories are source or integration inputs, not additional writable production authorities. `qrv-marketing-site` is reference-only, not a second public origin.

References:

- [Production environment contract](../PRODUCTION_ENVIRONMENT_CONTRACT.md) and [network manifest](../network.manifest.json) define the intended two-node topology; their capability descriptions are not live acceptance evidence.
- The [canonical browser route manifest](https://github.com/ohi-stack/qrv-node/blob/82b6d438ae2bb266fd9ea47f4ac0697ec59bdb57/config/routes.manifest.json) records browser-route intent at the inspected revision, not active route or feature certification.
- The [reviewed API OpenAPI source](https://github.com/ohi-stack/qrv-api/blob/6c7f3ec745bf01dc60bd19c436e8d33a5e7ffbc5/docs/openapi.json) defines the inspected API contract (not the superseded `openapi.yaml` path). In particular, the public verification request is `GET https://api.qrv.network/api/v1/verify/{QRVID}`. An unavailable service is not a missing record.

## Intended compatibility targets — not activated by this change

The existing [network manifest](../network.manifest.json) is the machine-readable inventory; no duplicate redirect file or automated DNS deployment is introduced here.

| Legacy hostname | Proposed canonical browser destination |
|---|---|
| `verify.qrv.network` | `https://qrv.network/verify` |
| `issuer.qrv.network` | `https://qrv.network/issuer` |
| `registry.qrv.network` | `https://qrv.network/registry` |
| `explorer.qrv.network` | `https://qrv.network/explorer` |
| `docs.qrv.network` | `https://qrv.network/docs` |
| `developers.qrv.network` | `https://qrv.network/developers` |
| `status.qrv.network` | `https://qrv.network/status` |
| `store.qrv.network` | `https://qrv.network/store` |
| `wallet.qrv.network` | `https://qrv.network/wallet` |
| `admin.qrv.network` | `https://qrv.network/admin` |

The only proposed compatibility redirect scope is browser GET/HEAD requests for explicitly tested paths. Do not proxy or redirect legacy mutation methods, authentication credentials, protected API requests, payment calls or private record paths into a browser route. Machine clients use the canonical API directly. Proposed permanent 308 redirects require verified path behavior, no credential forwarding or private-data exposure, rollback steps and separate founder approval before activation. A listed target does not authorize access or imply it is currently functional.

## Cutover gates

1. Confirm the one canonical public and API deployment mapping, exact source revisions and rollback target.
2. Independently verify public API health/version/readiness, read-only registry connectivity with certificate/hostname verification, fail-closed unavailable and nonexistent-record behavior. Do not relax TLS or expand database grants to make readiness green.
3. Confirm canonical browser routes and authentication boundaries, including desktop and mobile and negative-path handling.
4. Separately authorize, test and document any writable issuance/revocation lifecycle using an approved disposable registry fixture before claiming production lifecycle capability. The restricted production connection is not authority to seed a test record, mutate the registry, enable signing or activate billing.
5. Review each legacy hostname's actual DNS and existing email/verification dependencies, record a rollback snapshot and obtain explicit hosting/DNS approval. No record, nameserver or redirect should be changed simply because this plan was merged.

This change contains no operational configuration, migration, credential, deployment script, DNS mutation or live probes. Opening or merging this documentation is not a production release.
