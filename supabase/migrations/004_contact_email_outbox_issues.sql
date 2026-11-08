-- Migration: 004_contact_email_outbox_issues.sql
-- Purpose: support outbox locking, retry issuance, and failed-issue handling.
-- Stage: 5A (local/database design only)
-- Status: remediated, not applied.
--
-- Design notes:
-- - Email sending is not implemented in Stage 5A.
-- - These helpers support a background worker that claims pending rows,
--   sends email through a provider, and then records the outcome.
-- - Idempotency is handled through idempotency_key, not through the
--   assumption of exactly-once provider delivery.
-- - Retry policy: bounded exponential backoff for transient failures only.
--   attempt_count means total send attempts, including the initial attempt.
--   A fresh row starts at 0. max_retries is the maximum total attempts allowed.

-- ----------------------------------------------------------------------------
-- 1. Claim eligible email rows for retry or first processing
-- Workers claim both:
--   - initial pending rows, and
--   - eligible temporary_failure rows whose retry window has arrived.
--
-- The claim is a single atomic UPDATE with RETURNING, using FOR UPDATE
-- semantics through the standard UPDATE ... WHERE id IN (SELECT ... FOR UPDATE
-- SKIP LOCKED) pattern so that two concurrent workers do not claim the same
-- active job.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION claim_email_for_retry(
  p_worker_id UUID,
  p_limit     INT DEFAULT 50
)
RETURNS TABLE (
  id                UUID,
  inquiry_id        UUID,
  email_type        TEXT,
  recipient         TEXT,
  idempotency_key   TEXT,
  attempt_count     INT,
  max_retries       INT,
  next_retry_at     TIMESTAMPTZ,
  claim_token       UUID
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_limit INT NOT NULL := greatest(1, least(p_limit, 500));
BEGIN
  IF p_worker_id IS NULL THEN
    RAISE EXCEPTION 'worker_id is required';
  END IF;

  RETURN QUERY
  WITH candidates AS (
    SELECT id
    FROM public.email_delivery_tracking
    WHERE status IN ('pending', 'temporary_failure')
      AND attempt_count < max_retries
      AND (
        status = 'pending'
        OR (
          status = 'temporary_failure'
          AND next_retry_at IS NOT NULL
          AND next_retry_at <= now()
        )
      )
      AND status <> 'sending'
      AND (
        locked_at IS NULL
        OR locked_at < now() - interval '5 minutes'
      )
    ORDER BY
      CASE WHEN status = 'pending' THEN 0 ELSE 1 END,
      next_retry_at NULLS FIRST,
      created_at ASC
    LIMIT v_limit
    FOR UPDATE SKIP LOCKED
  )
  UPDATE public.email_delivery_tracking
  SET
    claim_token = gen_random_uuid(),
    locked_at = now(),
    locked_by = p_worker_id,
    last_error = coalesce(
      last_error,
      CASE WHEN status = 'pending' THEN 'claimed for first send' ELSE last_error END
    )
  WHERE id IN (SELECT id FROM candidates)
  RETURNING
    id,
    inquiry_id,
    email_type,
    recipient,
    idempotency_key,
    attempt_count,
    max_retries,
    next_retry_at,
    claim_token;
END;
$$;

COMMENT ON FUNCTION claim_email_for_retry(
  p_worker_id UUID,
  p_limit INT
) IS
  'Claims a batch of eligible email rows for sending or retry. A row is eligible if it
  is pending, or if it is a temporary_failure whose next_retry_at has arrived and is
  under the per-row retry limit. The claim is atomic and uses FOR UPDATE SKIP LOCKED so
  that concurrent workers do not claim the same row. Each claimed row receives a fresh
  claim_token that must be presented by later outcome functions.'
  || E'\n\n'
  || 'Required limits and guardrails:\n'
  || '- p_limit is clamped to the range 1..500.\n'
  || '- Pending rows are not ignored. Temporary failure retry eligibility is limited by
  next_retry_at and max_retries.\n'
  || '- Abandoned locks older than 5 minutes are recoverable.\n'
  || '- Claimed rows must be owned by the claiming worker before outcomes are recorded.'::text
  || E'\n\n'
  || 'Stale sending quarantine:\n'
  || '- This function intentionally does not claim rows whose current status is sending
  and whose lock is still fresh. If a worker dies after setting status to sending but
  before recording the outcome, that row is quarantined for reconciliation by a separate
  process instead of being silently reclaimed by the next claim sweep.'::text;

-- ----------------------------------------------------------------------------
-- 2. Mark a row as sending
-- Call this after a worker has successfully claimed a row and is about to
-- dispatch through the email provider. Ownership must be validated.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION mark_email_sending(
  p_id UUID,
  p_claim_token UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_id IS NULL THEN
    RAISE EXCEPTION 'id is required';
  END IF;

  IF p_claim_token IS NULL THEN
    RAISE EXCEPTION 'claim_token is required';
  END IF;

  UPDATE public.email_delivery_tracking
  SET
    status = 'sending',
    last_attempt_at = now(),
    updated_at = now()
  WHERE id = p_id
    AND claim_token = p_claim_token
    AND locked_by IS NOT NULL
    AND locked_at > now() - interval '5 minutes';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'email_delivery_tracking row not owned by the caller or already
moved out of a claimable state';
  END IF;
END;
$$;

COMMENT ON FUNCTION mark_email_sending(
  p_id UUID,
  p_claim_token UUID
) IS
  'Transitions a worker-claimed row to sending. Ownership is validated through the
  persisted claim_token, locked_by, and a valid five-minute claim window, not through
  row id alone. It does not overwrite terminal outcomes.'::text;

-- ----------------------------------------------------------------------------
-- 3. Record provider acceptance
-- Call this when the provider accepts the message, even if final delivery
-- is not yet confirmed.
-- Provider acceptance is not the same as final delivery.
-- Ownership/transition safety is verified before the update.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION record_email_provider_message(
  p_id              UUID,
  p_provider_message_id TEXT,
  p_claim_token     UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_id IS NULL THEN
    RAISE EXCEPTION 'id is required';
  END IF;

  IF p_provider_message_id IS NULL OR trim(p_provider_message_id) = '' THEN
    RAISE EXCEPTION 'provider_message_id is required';
  END IF;

  IF p_claim_token IS NULL THEN
    RAISE EXCEPTION 'claim_token is required';
  END IF;

  -- This worker function validates worker ownership through the persisted
  -- claim_token. It does NOT authenticate a provider webhook. The provider_message_id
  -- uniqueness constraint is documented below because some providers can reuse the
  -- same provider message id across different deliveries.
  UPDATE public.email_delivery_tracking
  SET
    provider_message_id = p_provider_message_id,
    status = 'sent',
    last_attempt_at = now(),
    updated_at = now(),
    locked_at = NULL,
    locked_by = NULL,
    claim_token = NULL
  WHERE id = p_id
    AND status = 'sending'
    AND claim_token = p_claim_token
    AND locked_by IS NOT NULL
    AND locked_at > now() - interval '5 minutes';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'claim is invalid, expired, or the row is no longer in the
sending state';
  END IF;
END;
$$;

COMMENT ON FUNCTION record_email_provider_message(
  p_id UUID,
  p_provider_message_id TEXT,
  p_claim_token UUID
) IS
  'Records provider acceptance for a worker-claimed row. Ownership is validated
  through the persisted claim_token, current sending status, locked_by, and a valid
  five-minute claim window. On success the row is moved to sent, the provider message
  id is recorded, and locked_at, locked_by, and claim_token are cleared consistently.'
  || E'\n\n'
  || 'Provider webhook separation:\n'
  || '- This is a worker-owned transition. It does not verify a provider webhook
  signature and it must not be exposed as a public provider callback endpoint.\n'
  || '- A future provider webhook endpoint must verify the provider''s signature first,
  then call a dedicated callback transition using the provider_message_id as the
  correlation key, not the worker claim token as the primary credential.'::text
  || E'\n\n'
  || 'Provider message id uniqueness:\n'
  || '- The schema includes a partial unique index on provider_message_id when it is
  present. If the selected provider can legitimately reuse the same provider message id
  across different deliveries, adjust or remove that index before deployment.'::text;

-- ----------------------------------------------------------------------------
-- 4. Record transient failure and schedule backoff retry
-- Uses bounded exponential backoff as the documented policy.
-- attempt_count is total attempts so far, including the initial send.
-- max_retries is the per-row maximum total attempts.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION record_email_transient_failure(
  p_id            UUID,
  p_error_message TEXT,
  p_claim_token   UUID,
  p_jitter_seconds FLOAT DEFAULT 0.25
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_attempt_count INT;
  v_max_retries   INT;
  v_base          INT;
  v_backoff       INTERVAL;
  v_jitter        INTERVAL;
  v_next_retry_at TIMESTAMPTZ;
BEGIN
  IF p_id IS NULL THEN
    RAISE EXCEPTION 'id is required';
  END IF;

  IF p_claim_token IS NULL THEN
    RAISE EXCEPTION 'claim_token is required';
  END IF;

  SELECT attempt_count, max_retries INTO v_attempt_count, v_max_retries
  FROM public.email_delivery_tracking
  WHERE id = p_id
    AND claim_token = p_claim_token
    AND locked_by IS NOT NULL
    AND locked_at > now() - interval '5 minutes'
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'claim is invalid, expired, or the row is no longer owned by the
caller';
  END IF;

  IF v_attempt_count >= v_max_retries THEN
    RAISE EXCEPTION 'max retries exceeded for email_delivery_tracking row; failed row
should be handled as a permanent failure path';
  END IF;

  -- attempt_count is total send attempts, including the initial attempt.
  -- The first real send attempt should be recorded at send initiation, not only
  -- on transient failure. If the worker records the first attempt in
  -- mark_email_sending(), this increment is the second and later attempts.
  v_attempt_count := v_attempt_count + 1;

  -- Exponential backoff with jitter is recommended in application code.
  -- This helper sets a conservative backend baseline based on attempt count.
  -- The database remains safe even if jitter is applied later by the worker:
  -- the only requirement is that next_retry_at is not set in the past.
  v_base := 1;

  v_backoff := (interval '1 second' * (power(2, v_attempt_count - 1)));
  -- Cap the backoff to a reasonable ceiling.
  v_backoff := LEAST(v_backoff, interval '15 minutes');

  IF p_jitter_seconds > 0 THEN
    v_jitter := (interval '1 second' * ((random() - 0.5) * 2 * p_jitter_seconds));
  ELSE
    v_jitter := interval '0 seconds';
  END IF;

  v_next_retry_at := now() + v_backoff + v_jitter;

  IF v_next_retry_at <= now() THEN
    v_next_retry_at := now() + interval '1 second';
  END IF;

  UPDATE public.email_delivery_tracking
  SET
    status = 'temporary_failure',
    attempt_count = v_attempt_count,
    next_retry_at = v_next_retry_at,
    last_error = left(coalesce(p_error_message, 'transient failure'), 1000),
    last_attempt_at = now(),
    updated_at = now()
  WHERE id = p_id
    AND claim_token = p_claim_token;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'claim is invalid or the row is no longer owned by the caller';
  END IF;
END;
$$;

COMMENT ON FUNCTION record_email_transient_failure() IS
  'Records a transient failure and schedules a bounded exponential backoff retry.
  attempt_count is total send attempts including the initial attempt. Retry eligibility
  is enforced using each row''s own max_retries, not a hard-coded constant. The next
  retry time is never set in the past. jitter is a small positive value; if the worker
  prefers to add jitter itself, set p_jitter_seconds to 0 and document where the worker
  applies it.';

-- ----------------------------------------------------------------------------
-- 5. Record permanent failure
-- Do not retry permanent failures, bounces, or complaints.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION record_email_permanent_failure(
  p_id            UUID,
  p_error_message TEXT,
  p_failure_kind  TEXT,
  p_claim_token   UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_id IS NULL THEN
    RAISE EXCEPTION 'id is required';
  END IF;

  IF p_failure_kind IS NULL OR trim(p_failure_kind) = '' THEN
    RAISE EXCEPTION 'failure_kind is required';
  END IF;

  IF p_claim_token IS NULL THEN
    RAISE EXCEPTION 'claim_token is required';
  END IF;

  IF p_failure_kind !~* '^(permanent_failure|bounce|complaint)$' THEN
    RAISE EXCEPTION 'unsupported permanent failure kind: %', p_failure_kind;
  END IF;

  -- Permanent outcomes are terminal. Do not allow a worker outcome to revive a
  -- cancelled or other terminal state without an explicitly approved policy.
  UPDATE public.email_delivery_tracking
  SET
    status = p_failure_kind,
    last_error = left(coalesce(p_error_message, p_failure_kind), 1000),
    last_attempt_at = now(),
    locked_at = NULL,
    locked_by = NULL,
    next_retry_at = NULL,
    claim_token = NULL,
    updated_at = now()
  WHERE id = p_id
    AND claim_token = p_claim_token
    AND status <> 'sent'
    AND status <> 'delivered'
    AND status <> 'cancelled';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'claim is invalid, expired, or the row is no longer in a
terminal-safe transient state';
  END IF;
END;
$$;

COMMENT ON FUNCTION record_email_permanent_failure(
  p_id UUID,
  p_error_message TEXT,
  p_failure_kind TEXT,
  p_claim_token UUID
) IS
  'Records a terminal failure outcome. Permanent failures, bounces, and complaints are not
retryable. This function clears lock, retry, and claim metadata because no further sending
should be attempted. Ownership is validated through the persisted claim_token.'::text;

-- ----------------------------------------------------------------------------
-- 6. Record delivered outcome
-- Use when a provider confirms final delivery.
-- Delivered is terminal and clears lock/retry metadata.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION record_email_delivered(
  p_id              UUID,
  p_provider_message_id TEXT,
  p_claim_token     UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_id IS NULL THEN
    RAISE EXCEPTION 'id is required';
  END IF;

  IF p_claim_token IS NULL THEN
    RAISE EXCEPTION 'claim_token is required';
  END IF;

  UPDATE public.email_delivery_tracking
  SET
    status = 'delivered',
    provider_message_id = coalesce(p_provider_message_id, provider_message_id),
    last_attempt_at = now(),
    locked_at = NULL,
    locked_by = NULL,
    next_retry_at = NULL,
    claim_token = NULL,
    updated_at = now()
  WHERE id = p_id
    AND claim_token = p_claim_token
    AND status IN ('sending', 'sent');

  IF NOT FOUND THEN
    RAISE EXCEPTION 'claim is invalid, expired, or the row is not in a sending or sent
state';
  END IF;
END;
$$;

COMMENT ON FUNCTION record_email_delivered(
  p_id UUID,
  p_provider_message_id TEXT,
  p_claim_token UUID
) IS
  'Records final delivery. Delivered is a terminal state. Lock, retry, and claim metadata
are cleared. Ownership is validated through the persisted claim_token. A delivery
callback cannot revive a cancelled message without an explicitly approved policy, and it
cannot overwrite a terminal failure.'::text;

-- ----------------------------------------------------------------------------
-- 7. Mark cancelled
-- Use when a queued message should no longer be sent.
-- Cancellation is terminal for sending, and it clears relevant retry and lock
-- metadata.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION cancel_email(
  p_id UUID,
  p_claim_token UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_id IS NULL THEN
    RAISE EXCEPTION 'id is required';
  END IF;

  IF p_claim_token IS NULL THEN
    RAISE EXCEPTION 'claim_token is required';
  END IF;

  UPDATE public.email_delivery_tracking
  SET
    status = 'cancelled',
    last_attempt_at = now(),
    locked_at = NULL,
    locked_by = NULL,
    next_retry_at = NULL,
    claim_token = NULL,
    updated_at = now()
  WHERE id = p_id
    AND claim_token = p_claim_token
    AND status IN ('pending', 'temporary_failure');

  IF NOT FOUND THEN
    RAISE EXCEPTION 'claim is invalid, expired, or the row is not in a cancellable
state';
  END IF;
END;
$$;

COMMENT ON FUNCTION cancel_email(
  p_id UUID,
  p_claim_token UUID
) IS
  'Cancels a pending or retry-eligible queued message. Ownership is validated through the
persisted claim_token. Cancellation is terminal for sending purposes and clears retry,
lock, and claim metadata.'::text;

-- ----------------------------------------------------------------------------
-- 8. Privilege guidance for email worker functions
-- The statements below are intended guidance, not executed permissions.
-- Review the role names and grants before executing them in any environment.
-- ----------------------------------------------------------------------------

/* ------------------------------------------------------------------
 * Email worker functions are intentionally restricted.
 *
 * Recommended default:
 *   - REVOKE ALL ON FUNCTION claim_email_for_retry(UUID, INT)
 *     FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION mark_email_sending(UUID, UUID)
 *     FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION record_email_provider_message(UUID, TEXT, UUID)
 *     FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION record_email_transient_failure(UUID, TEXT, UUID, FLOAT)
 *     FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION record_email_permanent_failure(UUID, TEXT, TEXT, UUID)
 *     FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION record_email_delivered(UUID, TEXT, UUID)
 *     FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION cancel_email(UUID, UUID)
 *     FROM PUBLIC;
 *
 * Future email worker grant path:
 *   - GRANT EXECUTE ON FUNCTION claim_email_for_retry(UUID, INT)
 *     TO ROLE email_worker;
 *   - GRANT EXECUTE ON FUNCTION mark_email_sending(UUID, UUID)
 *     TO ROLE email_worker;
 *   - GRANT EXECUTE ON FUNCTION record_email_provider_message(UUID, TEXT, UUID)
 *     TO ROLE email_worker;
 *   - GRANT EXECUTE ON FUNCTION record_email_transient_failure(UUID, TEXT, UUID, FLOAT)
 *     TO ROLE email_worker;
 *   - GRANT EXECUTE ON FUNCTION record_email_permanent_failure(UUID, TEXT, TEXT, UUID)
 *     TO ROLE email_worker;
 *   - GRANT EXECUTE ON FUNCTION record_email_delivered(UUID, TEXT, UUID)
 *     TO ROLE email_worker;
 *   - GRANT EXECUTE ON FUNCTION cancel_email(UUID, UUID)
 *     TO ROLE email_worker;
 *
 * Do not grant these functions to the public or the submission runtime.
 * Do not rely on row id alone for ownership. Require claim ownership or a scoped
 * provider callback authorization mechanism.
 * ------------------------------------------------------------------ */
