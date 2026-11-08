-- Migration: 001_contact_inquiries.sql
-- Purpose: create the contact inquiry schema and daily reference counter.
-- Stage: 5A (local/database design only)
-- Status: remediated, not applied.
-- Environment restriction: do not run against production without a separate review.
--
-- Design reminder:
-- This file uses Unix line endings. If the project tooling expected a
-- different newline style, regenerate the file from the approved content.
--
-- PostgreSQL compatibility assumptions:
-- - This migration assumes PostgreSQL 13 or later. PostgreSQL 13+ provides
--   gen_random_uuid() in the core pgcrypto-like behavior available without a
--   separate extension on supported runtimes; earlier versions may require
--   CREATE EXTENSION IF NOT EXISTS pgcrypto;. This migration does not silently
--   create any extension. If your target environment lacks gen_random_uuid(),
--   adapt the default expressions before execution.
-- - comment on table/column uses standard SQL COMMENT commands supported by
--   PostgreSQL.
-- - All table/index/RLS changes are written inside a single transaction below.

BEGIN;

-- ----------------------------------------------------------------------------
-- 1. Daily reference counter table
-- Tracks an atomic per-day counter for reference numbers like SMR-YYMMDD-000001
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS inquiry_daily_reference_counters (
  counter_date        DATE NOT NULL,
  last_counter_value  INTEGER NOT NULL DEFAULT 0,

  PRIMARY KEY (counter_date),

  CONSTRAINT inquiry_daily_reference_counters_last_counter_value_check
    CHECK (last_counter_value >= 0)
);

COMMENT ON TABLE inquiry_daily_reference_counters IS
  'Atomic per-day reference counter for SMR-YYMMDD-NNNNNN references. '
  'The counter value is incremented inside a SECURITY DEFINER function. '
  'Direct writes from runtime roles must be prevented by GRANT/REVOKE, not by '
  'RLS. RLS is enabled here mainly to keep even object ownership from bypassing '
  'the principle of least privilege.';

COMMENT ON COLUMN inquiry_daily_reference_counters.counter_date IS
  'Dar es Salaam local calendar date for the reference number prefix.';
COMMENT ON COLUMN inquiry_daily_reference_counters.last_counter_value IS
  'Most recently allocated counter value for the day. Incremented atomically.';

-- ----------------------------------------------------------------------------
-- 2. Inquiries
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS inquiries (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  reference          TEXT NOT NULL,
  name               TEXT NOT NULL,
  email              TEXT NOT NULL,
  phone              TEXT,
  company            TEXT,
  service            TEXT NOT NULL,
  budget             TEXT,
  message            TEXT NOT NULL,
  preferred_contact  TEXT NOT NULL,

  status             TEXT NOT NULL DEFAULT 'new',

  assigned_admin_id  UUID,

  is_archived        BOOLEAN NOT NULL DEFAULT false,
  archived_reason    TEXT,
  archived_at        TIMESTAMPTZ,
  archived_by_admin_id UUID,

  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT inquiries_reference_not_empty CHECK (trim(reference) <> ''),
  CONSTRAINT inquiries_name_not_empty CHECK (trim(name) <> ''),
  CONSTRAINT inquiries_email_not_empty CHECK (trim(email) <> ''),
  CONSTRAINT inquiries_service_not_empty CHECK (trim(service) <> ''),
  CONSTRAINT inquiries_message_not_empty CHECK (trim(message) <> ''),
  CONSTRAINT inquiries_preferred_contact_not_empty CHECK (trim(preferred_contact) <> ''),
  CONSTRAINT inquiries_preferred_contact_check CHECK (preferred_contact IN (
    'email',
    'phone',
    'email_and_phone'
  )),
  CONSTRAINT inquiries_status_check CHECK (status IN (
    'new',
    'pending',
    'in_progress',
    'completed',
    'rejected'
  )),
  CONSTRAINT inquiries_archived_metadata_consistency CHECK (
    NOT is_archived OR (
      archived_reason IS NOT NULL
      AND archived_at IS NOT NULL
      AND archived_by_admin_id IS NOT NULL
    )
  ),
  CONSTRAINT inquiries_restored_metadata_preservation CHECK (
    is_archived OR (
      archived_reason IS NULL
      AND archived_at IS NULL
      AND archived_by_admin_id IS NULL
    )
  )
);

COMMENT ON TABLE inquiries IS
  'Customer-facing contact inquiries. Status changes, archive/restore lifecycle, '
  'admin assignment, and reference finalization are recorded in separate history '
  'tables. Internal notes and administrative fields are not exposed to the public '
  'submission path.';

COMMENT ON COLUMN inquiries.reference IS
  'Public-facing unique inquiry reference, generated atomically by a function.';
COMMENT ON COLUMN inquiries.assigned_admin_id IS
  'Administrator currently responsible for the inquiry. Deferred identity model: '
  'this is a UUID until administrator authentication/authorization is finalized.';
COMMENT ON COLUMN inquiries.is_archived IS
  'Soft archive flag. Archive metadata is preserved in history and activity '
  'records so each archive/restore cycle remains auditable.';
COMMENT ON COLUMN inquiries.archived_reason IS
  'Reason recorded when the inquiry was archived. Preserved in activity history '
  'after restore.';
COMMENT ON COLUMN inquiries.archived_at IS
  'Time the inquiry was archived. Preserved in activity history after restore.';
COMMENT ON COLUMN inquiries.archived_by_admin_id IS
  'Administrator who archived the inquiry. Deferred identity model, same as '
  'assigned_admin_id.';

-- Unique reference is the real guarantee for public reference numbers.
CREATE UNIQUE INDEX IF NOT EXISTS inquiries_reference_key
  ON inquiries (reference);

CREATE INDEX IF NOT EXISTS inquiries_email_idx
  ON inquiries (email);

CREATE INDEX IF NOT EXISTS inquiries_status_idx
  ON inquiries (status);

CREATE INDEX IF NOT EXISTS inquiries_status_created_idx
  ON inquiries (status, created_at);

CREATE INDEX IF NOT EXISTS inquiries_archived_idx
  ON inquiries (is_archived);

CREATE INDEX IF NOT EXISTS inquiries_assigned_admin_idx
  ON inquiries (assigned_admin_id)
  WHERE assigned_admin_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS inquiries_archived_by_idx
  ON inquiries (archived_by_admin_id)
  WHERE archived_by_admin_id IS NOT NULL;

-- ----------------------------------------------------------------------------
-- 3. Inquiry status history
-- Records status changes only.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS inquiry_status_history (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  inquiry_id            UUID NOT NULL REFERENCES inquiries(id) ON DELETE RESTRICT,

  previous_status       TEXT,
  new_status            TEXT NOT NULL,

  changed_by_admin_id   UUID,
  note                  TEXT,
  metadata              JSONB,

  created_at            TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT inquiry_status_history_previous_status_check CHECK (
    previous_status IS NULL
    OR previous_status IN (
      'new',
      'pending',
      'in_progress',
      'completed',
      'rejected'
    )
  ),
  CONSTRAINT inquiry_status_history_status_check CHECK (new_status IN (
    'new',
    'pending',
    'in_progress',
    'completed',
    'rejected'
  ))
);

COMMENT ON TABLE inquiry_status_history IS
  'Status-only history for inquiries. Administrative metadata such as internal '
  'notes and structured event context should not be stored here for public '
  'consumption; richer context belongs in inquiry_activity_history.';

COMMENT ON COLUMN inquiry_status_history.metadata IS
  'Optional structured context for a status change. Reserved for status-history
  events that need richer context without overloading the text columns.';

CREATE INDEX IF NOT EXISTS inquiry_status_history_inquiry_created_idx
  ON inquiry_status_history (inquiry_id, created_at);

CREATE INDEX IF NOT EXISTS inquiry_status_history_created_idx
  ON inquiry_status_history (created_at);

CREATE INDEX IF NOT EXISTS inquiry_status_history_metadata_idx
  ON inquiry_status_history (metadata)
  WHERE metadata IS NOT NULL;

-- ----------------------------------------------------------------------------
-- 4. Inquiry activity history
-- Records non-status lifecycle events such as archival, restoration,
-- admin assignment, reference finalization and duplicate flags.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS inquiry_activity_history (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  inquiry_id            UUID NOT NULL REFERENCES inquiries(id) ON DELETE RESTRICT,

  activity_type         TEXT NOT NULL,
  previous_value        TEXT,
  new_value             TEXT,
  actor_admin_id        UUID,
  note                  TEXT,
  metadata              JSONB,

  created_at            TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT inquiry_activity_history_type_check CHECK (activity_type IN (
    'archive',
    'restore',
    'assign_admin',
    'unassign_admin',
    'reference_finalized',
    'duplicate_flag',
    'other'
  ))
);

COMMENT ON TABLE inquiry_activity_history IS
  'Non-status lifecycle history. Structured metadata may be attached to events '
  'that need richer context, such as archive/restore cycles, without overloading '
  'the text columns.';
COMMENT ON COLUMN inquiry_activity_history.metadata IS
  'Optional structured context for the event. For archive events, this column may
  hold the previous archived_at, archived_by_admin_id, and archived_reason so that
  a restore event can preserve the prior archive snapshot independently of later
  restore events.';

CREATE INDEX IF NOT EXISTS inquiry_activity_history_inquiry_created_idx
  ON inquiry_activity_history (inquiry_id, created_at);

CREATE INDEX IF NOT EXISTS inquiry_activity_history_type_idx
  ON inquiry_activity_history (activity_type)
  WHERE activity_type IS NOT NULL;

-- ----------------------------------------------------------------------------
-- 5. Email delivery tracking / outbox
-- Do not implement actual sending in Stage 5A.
-- Outbox fields support background processing and bounded retries.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS email_delivery_tracking (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  inquiry_id         UUID NOT NULL REFERENCES inquiries(id) ON DELETE RESTRICT,

  email_type         TEXT NOT NULL,
  recipient          TEXT NOT NULL,
  subject            TEXT,
  status             TEXT NOT NULL DEFAULT 'pending',

  idempotency_key       TEXT NOT NULL,
  provider_message_id   TEXT,
  claim_token           UUID,

  attempt_count         INTEGER NOT NULL DEFAULT 0,
  max_retries           INTEGER NOT NULL DEFAULT 5,

  next_retry_at         TIMESTAMPTZ,
  locked_at             TIMESTAMPTZ,
  locked_by             UUID,
  last_attempt_at       TIMESTAMPTZ,
  last_error            TEXT,

  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT email_delivery_tracking_status_check CHECK (status IN (
    'pending',
    'sending',
    'sent',
    'delivered',
    'temporary_failure',
    'permanent_failure',
    'bounce',
    'complaint',
    'cancelled'
  )),

  CONSTRAINT email_delivery_tracking_type_check CHECK (email_type IN (
    'internal_notification',
    'customer_confirmation'
  )),

  CONSTRAINT email_delivery_tracking_attempt_count_check CHECK (attempt_count >= 0),
  CONSTRAINT email_delivery_tracking_max_retries_check CHECK (max_retries > 0),

  CONSTRAINT email_delivery_tracking_lock_consistency CHECK (
    (locked_at IS NULL AND locked_by IS NULL AND claim_token IS NULL)
    OR (locked_at IS NOT NULL AND locked_by IS NOT NULL AND claim_token IS NOT NULL)
  ),

  CONSTRAINT email_delivery_tracking_recipient_not_empty CHECK (trim(recipient) <> ''),
  CONSTRAINT email_delivery_tracking_idempotency_key_not_empty CHECK (trim(idempotency_key) <> ''),

);

COMMENT ON TABLE email_delivery_tracking IS
  'Email outbox and delivery tracking. attempt_count is the total number of send
  attempts made for the row, including the initial attempt. A fresh row starts at
  0. max_retries is the maximum total attempts allowed.';

COMMENT ON COLUMN email_delivery_tracking.attempt_count IS
  'Total send attempts made so far, including the initial attempt.';
COMMENT ON COLUMN email_delivery_tracking.max_retries IS
  'Maximum total attempts allowed for the row.';
COMMENT ON COLUMN email_delivery_tracking.locked_at IS
  'Time a worker claimed the row. Used together with locked_by to prevent stale
  workers from overwriting newer outcomes. Cleared on terminal outcomes.';
COMMENT ON COLUMN email_delivery_tracking.locked_by IS
  'Worker identity associated with the current claim lock. Used together with
  locked_at. It is not, by itself, proof of ownership; ownership is established
  by the persisted claim_token.';

COMMENT ON COLUMN email_delivery_tracking.claim_token IS
  'Unpredictable token persisted when a row is claimed by a worker. Worker
  outcome functions must validate this persisted token. A row id or current
  lock state alone is never proof of ownership.';

CREATE UNIQUE INDEX IF NOT EXISTS email_delivery_tracking_idempotency_key_idx
  ON email_delivery_tracking (idempotency_key);

CREATE INDEX IF NOT EXISTS email_delivery_tracking_inquiry_idx
  ON email_delivery_tracking (inquiry_id);

CREATE INDEX IF NOT EXISTS email_delivery_tracking_type_idx
  ON email_delivery_tracking (inquiry_id, email_type);

CREATE INDEX IF NOT EXISTS email_delivery_tracking_next_retry_idx
  ON email_delivery_tracking (next_retry_at)
  WHERE status = 'temporary_failure';

-- Partial unique index for provider message id when present.
-- If your email provider can return the same provider_message_id for different
-- deliveries, remove or adjust this index before deployment.
CREATE UNIQUE INDEX IF NOT EXISTS email_delivery_tracking_provider_message_idx
  ON email_delivery_tracking (provider_message_id)
  WHERE provider_message_id IS NOT NULL;

-- ----------------------------------------------------------------------------
-- 6. Row Level Security
-- Enable RLS on all relevant tables.
-- No premature admin policies are added here.
-- Anonymous direct access remains blocked by default.
-- ----------------------------------------------------------------------------
ALTER TABLE inquiries
  ENABLE ROW LEVEL SECURITY;

ALTER TABLE inquiry_status_history
  ENABLE ROW LEVEL SECURITY;

ALTER TABLE inquiry_activity_history
  ENABLE ROW LEVEL SECURITY;

ALTER TABLE email_delivery_tracking
  ENABLE ROW LEVEL SECURITY;

ALTER TABLE inquiry_daily_reference_counters
  ENABLE ROW LEVEL SECURITY;

-- Placeholder note:
-- Authenticated-admin RLS policies should be added only after an
-- authentication model exists. Do not rely on a custom session variable
-- alone as the authorization boundary. RLS and SQL GRANT/REVOKE are
-- complementary controls: RLS narrows row visibility for roles that are
-- granted table access, but it does not by itself grant that access.
--
-- Important RLS accuracy note:
-- Enabling RLS on a table does not prevent the table owner from bypassing
-- RLS. By default in PostgreSQL, table owners, roles with the BYPASSRLS
-- attribute, and superusers can bypass RLS unless FORCE ROW LEVEL SECURITY
-- is enabled on the table. If your deployment intends to restrict even the
-- table owner, you must also enable FORCE ROW LEVEL SECURITY. This
-- migration enables RLS only; it does not enable FORCE ROW LEVEL SECURITY,
-- and it does not attempt to restrict table ownership.

COMMIT;

-- ----------------------------------------------------------------------------
-- 7. Recommended access control (documentation + apply step)
-- The statements in this section are intended guidance only.
-- They are intentionally not executed by this migration.
-- The statements in this section are intended guidance. Comments and label
-- markers are used deliberately so the file cannot be copied blindly as if these
-- grants were already executed.
--
-- Roles referenced below are conceptual until your environment creates them:
--   migration_owner        - schema owner used for migration execution and
--                             function ownership
--   submission_runtime     - restricted runtime role used by the contact form
--                             server action path
--   admin_backend          - future authenticated admin backend path
--   email_worker           - future restricted backend role or worker identity
--                             used only for outbox processing
--
-- You must review each statement before uncommenting it. In particular:
--   - Do not grant submission_runtime unrestricted UPDATE on inquiries.
--   - Do not grant submission_runtime EXECUTE on admin lifecycle functions.
--   - Do not use the Supabase service_role as the normal submission credential.
--   - Do not rely on a custom session variable as the only authorization boundary.
-- ----------------------------------------------------------------------------

/* ------------------------------------------------------------------
 * MIGRATION OWNER / SCHEMA OWNER
 * Functional role used to run migrations and to own SECURITY DEFINER
 * functions. Review the exact role name for your environment before use.
 * ------------------------------------------------------------------
GRANT CREATE, USAGE ON SCHEMA public TO ROLE migration_owner;
GRANT ALL ON ALL TABLES IN SCHEMA public TO ROLE migration_owner;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO ROLE migration_owner;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO ROLE migration_owner;
-- */

/* ------------------------------------------------------------------
 * SUBMISSION RUNTIME ROLE - RESTRICTED
 * Minimal rights needed for the public contact form submission path.
 * The submission runtime must not choose status, archive state,
 * admin assignment, or internal notification recipient.
 * ------------------------------------------------------------------
-- GRANT CONNECT ON DATABASE current_database() TO ROLE submission_runtime;
-- GRANT USAGE ON SCHEMA public TO ROLE submission_runtime;

-- The submission runtime writes through the approved SECURITY DEFINER
-- creation function. Direct table inserts for the submission path should
-- normally be funneled through that function. If direct inserts are required
-- operationally, keep them extremely narrow.

-- GRANT INSERT ON inquiries TO ROLE submission_runtime;
-- GRANT INSERT ON inquiry_status_history TO ROLE submission_runtime;
-- GRANT INSERT ON inquiry_activity_history TO ROLE submission_runtime;
-- GRANT INSERT ON email_delivery_tracking TO ROLE submission_runtime;
-- GRANT INSERT ON inquiry_daily_reference_counters TO ROLE submission_runtime;

-- A restricted runtime should not have open-ended UPDATE rights on inquiries.
-- Any UPDATE needed by the submission path must go through the approved
-- SECURITY DEFINER function, not through a blanket GRANT.

-- Read access, if any, should be limited to the rows the current request owns.
-- GRANT SELECT ON inquiries TO ROLE submission_runtime;
-- GRANT SELECT ON inquiry_status_history TO ROLE submission_runtime;
-- GRANT SELECT ON inquiry_activity_history TO ROLE submission_runtime;
-- GRANT SELECT ON email_delivery_tracking TO ROLE submission_runtime;
-- GRANT SELECT ON inquiry_daily_reference_counters TO ROLE submission_runtime;
-- */

/* ------------------------------------------------------------------
 * ADMIN BACKEND ROLE / PATH - DEFERRED
 * Reserved for authenticated admin operations after auth is designed.
 * No admin RLS policies are added in Stage 5A. No admin backend
 * execution grants are issued yet.
 * ------------------------------------------------------------------
-- GRANT CONNECT ON DATABASE current_database() TO ROLE admin_backend;
-- GRANT USAGE ON SCHEMA public TO ROLE admin_backend;

-- Admin reads should be scoped by authentication/authorization policies,
-- not by a blanket grant alone.

-- GRANT SELECT ON inquiries TO ROLE admin_backend;
-- GRANT SELECT ON inquiry_status_history TO ROLE admin_backend;
-- GRANT SELECT ON inquiry_activity_history TO ROLE admin_backend;
-- GRANT SELECT ON email_delivery_tracking TO ROLE admin_backend;
-- GRANT SELECT ON inquiry_daily_reference_counters TO ROLE admin_backend;

-- Admin writes must go through the restricted lifecycle functions, not
-- through open table grants. Do not grant broad UPDATE on inquiries to
-- admin_backend without also enforcing admin authentication/authorization
-- through the intended admin backend path.

-- GRANT UPDATE ON inquiries TO ROLE admin_backend;
-- GRANT INSERT ON inquiry_status_history TO ROLE admin_backend;
-- GRANT INSERT ON inquiry_activity_history TO ROLE admin_backend;
-- GRANT UPDATE ON email_delivery_tracking TO ROLE admin_backend;
-- */

/* ------------------------------------------------------------------
 * EMAIL WORKER ROLE - DEFERRED
 * Restricted role or backend identity used only for outbox processing.
 * Do not grant this to the public submission runtime.
 * ------------------------------------------------------------------
-- GRANT CONNECT ON DATABASE current_database() TO ROLE email_worker;
-- GRANT USAGE ON SCHEMA public TO ROLE email_worker;

-- The email worker needs controlled UPDATE rights on the outbox table only.
-- It should not have unrestricted UPDATE on inquiries or admin history.

-- GRANT SELECT ON email_delivery_tracking TO ROLE email_worker;
-- GRANT UPDATE ON email_delivery_tracking TO ROLE email_worker;
-- */

/* ------------------------------------------------------------------
 * FUNCTION OWNERSHIP
 * SECURITY DEFINER functions should be owned by a trusted role that can
 * perform the internal writes they encapsulate, and EXECUTE should be
 * granted only to the role(s) that are intended to call them.
 *
 * In particular:
 *   - inquiry_next_reference() is an internal helper. Do not expose it to
 *     the public or to the submission runtime as a general-purpose counter
 *     API. It is used only by create_inquiry().
 *   - create_inquiry() is the approved submission entry point.
 *   - Admin lifecycle functions are admin-only and must not be executable by
 *     the submission runtime.
 *   - Email worker functions are email-worker-only.
 * ------------------------------------------------------------------
-- */

/* ------------------------------------------------------------------
 * EXAMPLE PRIVILEGE STRATEGY - ADAPT BEFORE EXECUTING
 * This is a safe, deny-by-default outline. It is not executed by this file.
 *
 * 1. Default posture:
 *    - Revoke PUBLIC EXECUTE on all contact-inquiry functions.
 *    - Grant function execution only to the intended restricted roles.
 *
 * 2. Submission path:
 *    - Grant EXECUTE on create_inquiry() to ROLE submission_runtime only.
 *    - Do not grant EXECUTE on inquiry_next_reference(), archive_inquiry(),
 *      restore_inquiry(), assign_inquiry_admin(), unassign_inquiry_admin(),
 *      flag_inquiry_duplicate(), or any email worker function to
 *      submission_runtime.
 *
 * 3. Admin path:
 *    - Grant EXECUTE on archive_inquiry(), restore_inquiry(),
 *      assign_inquiry_admin(), unassign_inquiry_admin(), and
 *      flag_inquiry_duplicate() only to ROLE admin_backend (or an equivalent
 *      admin path), and only after admin authentication/authorization is
 *      finalized.
 *
 * 4. Email worker path:
 *    - Grant EXECUTE on claim_email_for_retry(), mark_email_sending(),
 *      record_email_provider_message(), record_email_transient_failure(),
 *      record_email_permanent_failure(), record_email_delivered(), and
 *      cancel_email() only to ROLE email_worker or an equivalent restricted
 *      backend path.
 *
 * 5. Ownership and schema hygiene:
 *    - Ownership of these SECURITY DEFINER functions must remain with a trusted
 *      migration/function-owner role, not with a public or runtime role.
 *    - Do not allow untrusted roles to create objects in schemas trusted by
 *      privileged functions.
 *    - Use a hardened search_path and schema-qualify objects where appropriate.
 *      SET search_path = public is a baseline, not a complete defense.
 * ------------------------------------------------------------------
-- */

-- ----------------------------------------------------------------------------
-- 8. Reference counter initialization helper
-- Run this once per day only if needed by your operational process, or rely
-- on the atomic upsert function to initialize missing rows.
-- ----------------------------------------------------------------------------
-- INSERT INTO inquiry_daily_reference_counters (counter_date, last_counter_value)
-- VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Dar_es_Salaam')::date, 0)
-- ON CONFLICT (counter_date) DO NOTHING;
