-- Migration: 002_contact_inquiry_creation.sql
-- Purpose: transactional inquiry creation with atomic reference generation.
-- Stage: 5A (local/database design only)
-- Status: remediated, not applied.
-- Important: reviewed as SQL design, not executed against a database in this stage.
--
-- Notes for this file:
-- - Reference generation uses Africa/Dar_es_Salaam local date for the public
--   reference prefix. Actual timestamps are stored using TIMESTAMPTZ semantics.
-- - Reference format: SMR-YYMMDD-NNNNNN, where NNNNNN is a padded daily counter
--   starting at 000001 and rejected above 999999.
-- - The counter increment uses a single INSERT ... ON CONFLICT DO UPDATE
--   RETURNING pattern as the preferred concurrency-safe path for the first use
--   of a day.
-- - Idempotency is enforced at submission time using the submitted
--   p_idempotency_key. If the same key is used again, the function returns the
--   existing inquiry instead of creating a second one.
-- - The internal notification recipient is not taken from public form input.
--   The current artifact keeps the parameter, but it must be bound server-side to
--   a trusted configuration value before use. Do not expose this parameter as a
--   public client-controlled value.
-- - function_owner is the conceptual role that should own these SECURITY DEFINER
--   functions. Revoke PUBLIC EXECUTE. Grant EXECUTE only to the restricted
--   submission runtime role after the deployment identity model is finalized.

-- ----------------------------------------------------------------------------
-- 1. Atomic daily counter increment
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION inquiry_next_reference()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  tz_date        DATE;
  counter_row    inquiry_daily_reference_counters%ROWTYPE;
BEGIN
  tz_date := (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Dar_es_Salaam')::date;

  INSERT INTO inquiry_daily_reference_counters (counter_date, last_counter_value)
  VALUES (tz_date, 1)
  ON CONFLICT (counter_date) DO UPDATE
    SET last_counter_value = inquiry_daily_reference_counters.last_counter_value + 1
  RETURNING *
  INTO counter_row;

  IF counter_row.last_counter_value > 999999 THEN
    RAISE EXCEPTION 'daily reference counter exhausted for %', tz_date;
  END IF;

  RETURN 'SMR-' || to_char(tz_date, 'YYMMDD') || '-' || lpad(counter_row.last_counter_value::text, 6, '0');
END;
$$;

COMMENT ON FUNCTION inquiry_next_reference() IS
  'Internal helper used by create_inquiry() to allocate the next daily reference.
  This function is not a public counter API. It must not be granted to roles that do
  not need transactional inquiry creation. It is owned by the migration/function-owner
  role and expects a hardened search path.';

-- ----------------------------------------------------------------------------
-- 1b. Submission idempotency registry
-- Dedicated uniqueness guarantee for public contact submissions.
-- A repeat key returns the existing inquiry; a new key creates a new inquiry.
-- This is independent of the email outbox uniqueness key, which protects email
-- sending only.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS inquiry_submission_idempotency (
  idempotency_key TEXT NOT NULL,
  inquiry_id      UUID NOT NULL REFERENCES inquiries(id) ON DELETE RESTRICT,

  PRIMARY KEY (idempotency_key)
);

COMMENT ON TABLE inquiry_submission_idempotency IS
  'Dedicated submission deduplication registry. A public submission key maps to
  exactly one inquiry. It is separate from the email outbox idempotency key,
  which exists to protect email sending only.';

COMMENT ON COLUMN inquiry_submission_idempotency.idempotency_key IS
  'Public submission idempotency key. Reuse of the same key must return the
  existing inquiry id, reference, and status.';

COMMENT ON COLUMN inquiry_submission_idempotency.inquiry_id IS
  'Inquiry created by, or already associated with, the submission key.';

-- ----------------------------------------------------------------------------
-- 2. Restricted inquiry creation function
-- This is the approved entry point for contact form submissions.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION create_inquiry(
  p_name                            TEXT,
  p_email                           TEXT,
  p_phone                           TEXT,
  p_company                         TEXT,
  p_service                         TEXT,
  p_budget                          TEXT,
  p_message                         TEXT,
  p_preferred_contact               TEXT,
  p_idempotency_key                 TEXT,
  p_internal_notification_recipient TEXT
)
RETURNS TABLE (
  inquiry_id   UUID,
  reference    TEXT,
  status       TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_inquiry_id   UUID;
  v_reference    TEXT;
  v_status       TEXT := 'new';
  v_existing     inquiries%ROWTYPE;
BEGIN
  -- Validate required text fields before any write.
  IF p_name IS NULL OR trim(p_name) = '' THEN
    RAISE EXCEPTION 'name is required';
  END IF;

  IF p_email IS NULL OR trim(p_email) = '' THEN
    RAISE EXCEPTION 'email is required';
  END IF;

  IF p_service IS NULL OR trim(p_service) = '' THEN
    RAISE EXCEPTION 'service is required';
  END IF;

  IF p_message IS NULL OR trim(p_message) = '' THEN
    RAISE EXCEPTION 'message is required';
  END IF;

  IF p_preferred_contact IS NULL OR trim(p_preferred_contact) = '' THEN
    RAISE EXCEPTION 'preferred contact method is required';
  END IF;

  IF p_idempotency_key IS NULL OR trim(p_idempotency_key) = '' THEN
    RAISE EXCEPTION 'idempotency key is required';
  END IF;

  -- Normalize inputs where appropriate.
  -- Email is normalized to a trimmed value. Do not enforce an aggressive email
  -- format regex here; the server action and future provider layer remain
  -- responsible for delivery-specific validation as needed.
  p_email := trim(p_email);

  -- Validate preferred_contact against the supported values.
  IF p_preferred_contact NOT IN ('email', 'phone', 'email_and_phone') THEN
    RAISE EXCEPTION 'unsupported preferred_contact: %', p_preferred_contact;
  END IF;

  -- Apply sensible maximum lengths. These are defensive limits, not the only
  -- validation boundary.
  IF length(p_name) > 255 THEN
    RAISE EXCEPTION 'name is too long';
  END IF;

  IF length(p_email) > 320 THEN
    RAISE EXCEPTION 'email is too long';
  END IF;

  IF p_phone IS NOT NULL AND length(p_phone) > 60 THEN
    RAISE EXCEPTION 'phone is too long';
  END IF;

  IF p_company IS NOT NULL AND length(p_company) > 255 THEN
    RAISE EXCEPTION 'company is too long';
  END IF;

  IF p_service IS NOT NULL AND length(p_service) > 255 THEN
    RAISE EXCEPTION 'service is too long';
  END IF;

  IF length(p_message) > 10000 THEN
    RAISE EXCEPTION 'message is too long';
  END IF;

  IF p_budget IS NOT NULL AND length(p_budget) > 255 THEN
    RAISE EXCEPTION 'budget is too long';
  END IF;

  -- Submission idempotency:
-- If a submission already used this idempotency key, return the existing inquiry
-- instead of creating a second inquiry. This protects legitimate retries and
-- prevents duplicate inquiries, duplicate status/activity history, and duplicate
-- outbox rows from a repeated submission.
--
-- The email outbox uniqueness key is a separate email-sending safeguard. It is
-- not the sole submission deduplication mechanism.
  SELECT i.id, i.reference, i.status
    INTO v_existing.id, v_existing.reference, v_existing.status
    FROM inquiry_submission_idempotency s
    JOIN inquiries i ON i.id = s.inquiry_id
    WHERE s.idempotency_key = p_idempotency_key;

  IF FOUND THEN
    RETURN QUERY
      SELECT v_existing.id, v_existing.reference, v_existing.status;
    RETURN;
  END IF;

  -- Force initial status here so the caller cannot influence workflow state.
  v_status := 'new';

  -- Generate the reference inside this transaction.
  v_reference := inquiry_next_reference();

  -- Create the inquiry.
  INSERT INTO inquiries (
    reference,
    name,
    email,
    phone,
    company,
    service,
    budget,
    message,
    preferred_contact,
    status,
    created_at,
    updated_at
  ) VALUES (
    v_reference,
    p_name,
    p_email,
    p_phone,
    p_company,
    p_service,
    p_budget,
    p_message,
    p_preferred_contact,
    v_status,
    now(),
    now()
  )
  RETURNING id INTO v_inquiry_id;

  -- Record initial status history in the same transaction.
  INSERT INTO inquiry_status_history (
    inquiry_id,
    previous_status,
    new_status,
    changed_by_admin_id,
    note,
    created_at
  ) VALUES (
    v_inquiry_id,
    NULL,
    v_status,
    NULL,
    'inquiry created',
    now()
  );

  -- Record reference finalization activity in the same transaction.
  INSERT INTO inquiry_activity_history (
    inquiry_id,
    activity_type,
    previous_value,
    new_value,
    actor_admin_id,
    note,
    metadata,
    created_at
  ) VALUES (
    v_inquiry_id,
    'reference_finalized',
    NULL,
    v_reference,
    NULL,
    'reference created atomically with inquiry',
    jsonb_build_object(
      'reference', v_reference,
      'created_at', now()
    ),
    now()
  );

  -- Record the dedicated submission idempotency mapping in the same
  -- transaction. This is the source of truth for submission deduplication.
  INSERT INTO inquiry_submission_idempotency (
    idempotency_key,
    inquiry_id
  ) VALUES (
    p_idempotency_key,
    v_inquiry_id
  );

  -- Schedule email outbox entries in the same transaction.
  -- The internal notification recipient must be bound server-side to a trusted
  -- value. The artifact keeps the parameter only because the function signature is
  -- part of the schema contract; callers are expected to supply it from server-side
  -- configuration, never from the public form payload.
  INSERT INTO email_delivery_tracking (
    inquiry_id,
    email_type,
    recipient,
    subject,
    status,
    idempotency_key,
    attempt_count,
    max_retries,
    next_retry_at,
    locked_at,
    locked_by,
    last_attempt_at,
    last_error,
    created_at,
    updated_at
  ) VALUES
    (
      v_inquiry_id,
      'customer_confirmation',
      p_email,
      'Contact enquiry received',
      'pending',
      p_idempotency_key || ':customer_confirmation',
      0,
      5,
      NULL,
      NULL,
      NULL,
      NULL,
      NULL,
      now(),
      now()
    ),
    (
      v_inquiry_id,
      'internal_notification',
      p_internal_notification_recipient,
      'New contact enquiry',
      'pending',
      p_idempotency_key || ':internal_notification',
      0,
      5,
      NULL,
      NULL,
      NULL,
      NULL,
      NULL,
      now(),
      now()
    );

  RETURN QUERY
    SELECT v_inquiry_id, v_reference, v_status;
END;
$$;

COMMENT ON FUNCTION create_inquiry(
    p_name TEXT,
    p_email TEXT,
    p_phone TEXT,
    p_company TEXT,
    p_service TEXT,
    p_budget TEXT,
    p_message TEXT,
    p_preferred_contact TEXT,
    p_idempotency_key TEXT,
    p_internal_notification_recipient TEXT
  ) IS
  'Approved transactional inquiry creation entry point. Generates the reference,
  inserts the inquiry, records initial status history and reference finalization
  activity, and schedules customer confirmation and internal notification outbox
  rows. All of this happens in one transaction. Submission idempotency is enforced
  through the dedicated inquiry_submission_idempotency registry: a repeated key
  returns the existing inquiry id, reference, and status instead of creating a
  second inquiry.'
  || E'\n\n'
  || 'Security notes:\n'
  || '- Revoke PUBLIC EXECUTE on this function. Grant EXECUTE only to the restricted\n'
  || '  submission runtime role after the deployment identity model is finalized.\n'
  || '- This function is SECURITY DEFINER and owned by the migration/function-owner\n'
  || '  role. Do not let untrusted roles own it or create objects in schemas trusted\n'
  || '  by it.\n'
  || '- The internal notification recipient is a server-side configuration concern.\n'
  || '  It must not be supplied directly from public form input.\n'
  || '- SET search_path = public is a baseline. Schema-qualify objects where\n'
  || '  appropriate and review ownership/granting before deployment.';

COMMENT ON COLUMN email_delivery_tracking.max_retries IS
  'Maximum total send attempts allowed for the row. During submissions, a default
  of 5 is used in create_inquiry(). The worker retry logic uses each row''s own
  max_retries, not a hard-coded constant, and both sides must agree that
  attempt_count means total send attempts, including the initial attempt.';
