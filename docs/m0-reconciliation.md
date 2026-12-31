# M0: lab registry reconciliation (1 January 2027)

Registry main fdde17cba0ce1338acdd901f103fa4160f1f5346 had 13 entries; the production Labs site at https://labs.skunkworksacademy.com/catalog/labs.json had 22 (18 available, 3 draft, 1 planned). Its publishing source is skunkworks-academy/labs, not this registry. Only AST-101, LNX-101 and CLD-101 overlap by exact ID.

LNX-101 and CLD-101 are corrected to draft in the proposed registry because both the live catalogue and existing guide inventory label them draft. AST-101 remains published as a guide/design exercise (not managed runtime); the legacy data/labs.json lists it as draft and is non-authoritative. AST-102 is draft in labs-guides and remains unpromoted. Unmatched records are retained, not inferred to be equivalent or approved for live provisioning.

Run the comparator using actual captured live metadata to review drift. It does not alter either source or publish records.

```sh
node scripts/reconcile-live-catalogue.mjs data/catalog.json live-catalogue.json
```

| Exact ID | Proposed registry status | Observed live status |
|---|---|---|
| AST-101 | published | available |
| AST-301 | published | — |
| CLD-101 | draft | draft |
| CLD-301 | draft | — |
| DAT-101 | draft | — |
| DOP-201 | published | — |
| DPG-610A | published | — |
| INT-301 | draft | — |
| LAB-AZ-101 | — | available |
| LAB-CLD-101 | — | available |
| LAB-DAT-101 | — | available |
| LAB-DAT-102 | — | available |
| LAB-DEV-101 | — | available |
| LAB-FLR-201 | — | available |
| LAB-GCP-101 | — | available |
| LAB-ID-101 | — | available |
| LAB-KAL-201 | — | available |
| LAB-NET-101 | — | available |
| LAB-NET-102 | — | available |
| LAB-NET-201 | — | available |
| LAB-OSINT-201 | — | available |
| LAB-REM-201 | — | available |
| LAB-SEC-101 | — | available |
| LAB-SYS-102 | — | available |
| LNX-101 | draft | draft |
| LNX-201 | published | — |
| NET-101 | published | — |
| NET-202 | published | — |
| SEC-101 | — | planned |
| SEC-201 | published | — |
| SKW-JSON-2026 | — | available |
| SKW-OWASP10-2025 | — | draft |

## Governance

Reconcile unmatched IDs with curriculum owners, maintain stable IDs, record guide/version evidence, and explicitly distinguish public guide availability from entitled managed runtime readiness. Do not add unsupported taxonomy assignments or silently replace either live catalogue. No operational records, live deployments or authorisation changes were made.
