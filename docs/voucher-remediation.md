# Voucher security remediation proposal

## Immediate containment

Do not deploy the prototype for real vouchers. Disable any live voucher functionality until server-side controls are implemented. Rotate any real credential previously committed or reused. Do not rewrite history without approval.

## Proposed architecture

Use a small authenticated API and PostgreSQL. Store only a keyed digest of high-entropy voucher codes; keep the digest key server-side. Use server-managed sessions or a verified identity provider, server-side role checks, TLS, CSRF protection where cookie authentication is used, and rate limits. Never embed admin secrets in frontend builds.

Redemption must be atomic: update only an unredeemed, unexpired voucher inside a transaction and record the redemption ledger in that same transaction. Use a unique idempotency key per authenticated caller and operation. Reject replays and conflicting payloads. Record security events without raw codes or credentials.

## Acceptance tests

- Unauthenticated and unauthorized requests fail.
- Expired and unknown vouchers fail.
- Concurrent redemption attempts produce exactly one successful ledger entry.
- Repeated idempotent requests do not create duplicate credits.
- Browser state manipulation cannot change server records.
- Logs and responses do not expose secrets.

## Release gate

Implement and run integration tests against a real database before enabling real redemptions. This document is a proposal, not a deployed fix.
