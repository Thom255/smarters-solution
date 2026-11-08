# Stage 5A: Contact inquiry database migrations

This directory contains version-controlled PostgreSQL migration artifacts for the contact inquiry feature.

## Status

These files were remediated and reviewed as SQL design artifacts in Stage 5A. They were **not applied** to any database in this stage.

Environment probe results for this stage:
- No local PostgreSQL runtime was available.
- No Docker was available.
- No Supabase CLI was available.
- `pg` npm package installation was not verified.
- No production or staging database was connected.

Therefore:
- Do not treat these files as executed migrations.
- Do not apply them to production without a separate review and a local test run.
- Do not infer access-control correctness from the presence of RLS statements or privilege
  guidance comments.

## What this stage produced

### Implemented in the SQL artifacts

- `001_contact_inquiries.sql` — core schema and access-control guidance:
  - `inquiry_daily_reference_counters`
  - `inquiries`
  - `inquiry_status_history`
  - `inquiry_activity_history` with an optional `metadata JSONB` column
  - `email_delivery_tracking` with a persisted `claim_token UUID` column and the
    all-or-nothing lock consistency constraint described in the column/constraint
    comments
  - RLS enablement on all five tables
  - Removal of the invalid `email_delivery_tracking_status_history_previous_check`
    constraint
  - Validated `inquiry_status_history.previous_status` CHECK against the actual status
    set
  - documented role/privilege guidance kept explicitly as guidance, not executed grants

- `002_contact_inquiry_creation.sql` — creation path:
  - `inquiry_next_reference()` internal helper
  - dedicated `inquiry_submission_idempotency` table used to deduplicate submission
    attempts
  - `create_inquiry()` transactional creation function with atomic reference generation,
    initial status history, reference finalization activity, customer confirmation and
    internal notification outbox rows, insertion into the idempotency registry only on
    new-inquiry creation, and lookup that is independent of the email outbox
  - server-side input validation, explicit non-empty trimmed checks on required text
    fields, preferred-contact validation, and allowed-status enforcement

- `003_contact_admin_lifecycle.sql` — admin lifecycle helpers:
  - `archive_inquiry()`
  - `restore_inquiry()`
  - `assign_inquiry_admin()`
  - `unassign_inquiry_admin()`
  - `flag_inquiry_duplicate()`
  All of these are denied by default until the admin backend execution grant and the
  administrator authentication/authorization model are finalized. Actor UUIDs are audit
  context only. Assignment/unassignment reject no-op transitions. Duplicate flag is a soft
  activity-only marker.

- `004_contact_email_outbox_issues.sql` — outbox locking and retry helpers:
  - `claim_email_for_retry()`
  - `mark_email_sending()`
  - `record_email_provider_message()`
  - `record_email_transient_failure()`
  - `record_email_permanent_failure()`
  - `record_email_delivered()`
  - `cancel_email()`
  Claim persistence and ownership validation were corrected in this turn:
  - `claim_email_for_retry()` persists a fresh per-row `claim_token` and returns it.
  - `mark_email_sending()` validates the persisted `claim_token`, `locked_by`, and the
    five-minute claim window in the `UPDATE` WHERE clause.
  - `record_email_provider_message()` validates the same persisted claim token, requires
    status = `sending`, and clears `locked_at`, `locked_by`, and `claim_token` consistently
    on success.
  - `record_email_transient_failure()` validates the persisted claim token in both the
    `SELECT ... FOR UPDATE` and the final `UPDATE`, and it does not increment on a
    non-owned row.
  - `record_email_permanent_failure()` validates the persisted claim token and clears
    `claim_token` along with lock/retry metadata.
  - `record_email_delivered()` validates the persisted claim token and clears
    `claim_token` along with lock/retry metadata.
  - `cancel_email()` validates the persisted claim token and clears `claim_token` along
    with lock/retry metadata.
  - `record_email_transient_failure()` is documented so that the first real send attempt
    can be recorded at send initiation if the worker chooses, while the database only
    enforces bounded retry, per-row `max_retries`, a non-past `next_retry_at`, and
    per-row ownership.

- `README.md` — this file. It records current status, implemented vs documented vs blocked
  vs not-run distinctions, unresolved integration points, and the tests that remain blocked.

### Documented as guidance only

- Expected role separation: migration/schema owner, submission runtime, admin backend, and
  email worker.
- Recommended `REVOKE ALL ... FROM PUBLIC` and future `GRANT EXECUTE` statements for the
  functions. These are not executed GRANT/REVOKE and must be validated against the project's
  Supabase role model before use.
- Provider acceptance vs final delivery distinction for email outbox rows.
- Provider webhook signature verification and dedicated callback transition are documented
  as future work. They are not implemented, and no insecure public callback function was added.
- Partial unique index on `provider_message_id` is documented as provider-dependent and may
  need adjustment before deployment.
- `inquiry_next_reference()` is documented as an internal helper and not as a general-purpose
  counter API.
- Internal notification recipient is documented as a server-side configuration concern, not a
  public client-controlled parameter.

### Blocked pending authentication / deployment design

- Administrator authentication/authorization model is not finalized.
- Mapping from a trusted authenticated server context to a reliable administrator identity is
  blocked until that model is finalized.
- Actor UUIDs in admin functions are audit context only, not authorization proof.
- Exact GRANT/REVOKE delivery path for the project's Supabase setup must be validated before
  execution.
- Worker identity and email worker GRANT path are not finalized.
- Exact role and credential binding between the server action runtime and the restricted
  submission role must be confirmed before production use.
- Provider webhook verification is not implemented.
- Email worker runtime is not implemented.
- Email provider integration is not implemented.
- Admin UI for lifecycle functions is not implemented.

### Not implemented

- Email sending.
- Admin authentication/authorization.
- Any production or staging database connection.

### Not tested

No database-dependent tests were executed in Stage 5A because no verified local PostgreSQL
runtime was available. Specifically, the following are **blocked**, not passing:
- Required field and CHECK constraint enforcement
- Unique reference enforcement
- Atomic daily counter behavior and first-use concurrency for a new local date
- Counter exhaustion handling above `999999`
- Concurrent reference generation
- Transactional creation of inquiry, status history, activity history, and email outbox rows
- Submission idempotency behavior on repeated keys
- RLS and anonymous access restrictions
- Submission runtime privilege restrictions
- `ON DELETE RESTRICT` behavior
- Admin function deny-by-default execution restrictions
- Email claim locking, ownership validation, and transition enforcement
- Retry eligibility and backoff calculations
- Terminal outcome protection against stale callbacks
- Provider webhook signature verification
- Worker lock recovery and stale-`sending` reconciliation behavior

## PostgreSQL compatibility assumptions

- The artifacts assume a PostgreSQL environment where `gen_random_uuid()` is available through
  the project's runtime, extensions, or Supabase configuration.
- This migration set does **not** silently add an extension.
- If the target environment does not provide `gen_random_uuid()`, adapt the default expressions
  before execution.
- Standard `COMMENT ON` and `CREATE OR REPLACE FUNCTION` semantics are assumed.

## Design requirements reflected in the artifacts

Reference generation:
- Format: `SMR-YYMMDD-NNNNNN`
- Reference date timezone: `Africa/Dar_es_Salaam`
- Daily counter begins at `000001`
- Counter allocation uses a single `INSERT ... ON CONFLICT DO UPDATE ... RETURNING` path as
  the preferred concurrency-safe pattern for first-use and subsequent uses of the same local
  date
- Counter exhaustion above `999999` is rejected explicitly
- Reference generation and inquiry creation occur in the same transaction
- No inquiry is committed without a valid reference

Inquiry schema:
- No unique constraint on customer email
- Inquiry references are unique
- Required fields remain `NOT NULL`
- Explicit non-empty trimmed checks are present on the submission-path required text fields
- `preferred_contact` is constrained to the supported values and validated in `create_inquiry()`
- Status values are constrained to `new`, `pending`, `in_progress`, `completed`, `rejected`
- `ON DELETE RESTRICT` protects history and email references
- Soft archive and restore are supported
- Archive metadata is preserved after restore through activity metadata and a
  restoration-safe design
- Multiple archive/restore cycles are distinguishable in `inquiry_activity_history`
- Status history and activity history are separate
- Internal notes are not exposed to the public submission path

Email outbox:
- Email delivery is separate from inquiry status
- `idempotency_key` is unique
- `attempt_count` means total send attempts, including the initial attempt
- `max_retries` is the maximum total attempts allowed
- Transient failures use bounded exponential backoff with a positive delay and a backoff cap
- Retry time is never set in the past
- Jitter may be applied by the worker; if so, the database remains safe because it only
  enforces a non-past `next_retry_at`
- Permanent failures, bounces, and complaints are not retryable
- Worker ownership is validated through the persisted `claim_token`, `locked_by`, and the
  five-minute claim window, not through row id alone
- Pending rows are not skipped by the claim path; both first-use pending and eligible
  `temporary_failure` rows can be claimed
- Claim batch size is validated and bounded
- Abandoned locks older than 5 minutes are recoverable
- Rows that are currently `sending` with a valid lock are not silently reclaimed by the
  ordinary claim sweep; stale-`sending` reconciliation is documented as a separate future
  responsibility

Submit path security:
- RLS is enabled on all relevant tables
- No premature administrator RLS policies are added
- The submission runtime is not granted unrestricted `UPDATE` on inquiries
- Supabase `service_role` is not used as the normal submission credential
- Roles are separated: migration/schema owner, submission runtime, admin backend, and email
  worker
- `SECURITY DEFINER` functions use a fixed `search_path` and are documented as requiring
  explicit privilege review
- `inquiry_next_reference()` is treated as an internal helper and is not exposed as a
  general-purpose counter API
- The internal notification recipient is a server-side configuration concern, not a public
  client-controlled parameter

## Submission idempotency behavior

`create_inquiry()` uses `p_idempotency_key` as the submission deduplication token.

- If the same key is submitted again, the dedicated `inquiry_submission_idempotency` lookup
  returns the existing inquiry id, reference, and status instead of creating a second inquiry.
- A different idempotency key still creates a new inquiry and a new registry entry.
- Outbox `idempotency_key` uniqueness is a secondary layer for email sending; it is not the
  only duplicate-submission safeguard.
- Key retention and lifecycle assumptions are documented: the key must be unique per submission
  attempt, and its scope should be chosen so that repeat legitimate submissions and accidental
  duplicates are distinguishable from unrelated submissions.

## Email outbox lifecycle expectations

States:
- `pending`
- `sending`
- `sent`
- `delivered`
- `temporary_failure`
- `permanent_failure`
- `bounce`
- `complaint`
- `cancelled`

Notes:
- Provider acceptance is not the same as final delivery.
  `record_email_provider_message()` sets `sent`, records the provider message id, and clears
  worker locks and claim token on success; it is a worker-owned transition and does not verify
  a provider webhook signature.
- `record_email_delivered()` is the terminal delivery callback and clears lock/retry/claim
  metadata.
- Terminal outcomes are not overwritten by stale workers.
- Cancellation clears lock, retry, and claim metadata for pending or retry-eligible rows.
- The partial unique index on `provider_message_id` is documented as provider-dependent and may
  need adjustment before deployment.

## Claim-token ownership model

The email outbox artifacts use a persisted `claim_token UUID` column rather than only a
`locked_by`/lock-state check.

- `claim_email_for_retry()` allocates a fresh `claim_token` in the same atomic claim UPDATE.
- Every worker outcome function validates the persisted `claim_token` in its `UPDATE` WHERE
  clause, along with the expected status and, where relevant, `locked_by` and the five-minute
  claim window.
- Owner cleanup functions clear `claim_token` together with `locked_at` and `locked_by` so that
  the lock-consistency story stays all-or-nothing.
- `record_email_provider_message()` still validates the worker claim token in this artifact
  because it is a worker function; a real provider webhook callback path must be separated and
  must verify the provider's signature before using a dedicated callback transition.

## Static checks performed in this turn

After remediation:
- All five files were re-read from disk.
- `004` was checked for:
  - balanced `BEGIN`/`END;`
  - balanced dollar-quote function delimiters
  - balanced SQL block comments
  - persisted `claim_token` validation in every worker function
  - consistent lock/claim cleanup in owner cleanup paths
  - exact function signatures in each `COMMENT ON FUNCTION` statement
  - no new undeclared variables in the rewritten functions
- `002` was checked for a clean `COMMENT ON COLUMN email_delivery_tracking.max_retries` ending
  and an exact-signature `COMMENT ON FUNCTION create_inquiry()` matching the current function
  signature.
- `003` was checked for exact-signature `COMMENT ON FUNCTION` statements and a balanced final
  block-comment section.
- `001` was not re-edited in this turn; its prior corrections remain as previously applied.

Static checks do not prove SQL runtime correctness.

## Corrected files in this turn

- `supabase/migrations/002_contact_inquiry_creation.sql`
- `supabase/migrations/003_contact_admin_lifecycle.sql`
- `supabase/migrations/004_contact_email_outbox_issues.sql`
- `supabase/migrations/README.md`

No production or staging database was connected. No environment files, secrets, frontend files,
CSS files, or config files outside the approved migration set were modified.

## Next stage

Stage 5B should not begin until:
- These migrations are reviewed and approved.
- A local PostgreSQL test environment is available, or the team explicitly accepts that the next
  step will still be limited to artifacts and planning.
- The remaining blocked items above are resolved or explicitly deferred.
- Production is not connected for Stage 5A purposes.
