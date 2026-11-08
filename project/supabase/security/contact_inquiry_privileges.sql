
-- 4. Record transient failure
CREATE OR REPLACE FUNCTION record_email_transient_failure(
  p_id UUID,
  p_error_message TEXT,
  p_claim_token UUID,
  p_jitter_seconds FLOAT DEFAULT 0.25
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
    status = 'temporary_failure',
    last_error = p_error_message,
    last_attempt_at = now(),
    updated_at = now(),
    next_retry_at = now() + interval '1 second' * (
      least(
        max_retries - attempt_count,
        1
      )::float * (1 + p_jitter_seconds * (random() - 0.5) * 2)
    )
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

-- 5. Record permanent failure
CREATE OR REPLACE FUNCTION record_email_permanent_failure(
  p_id UUID,
  p_error_message TEXT,
  p_failure_kind TEXT,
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

  IF p_failure_kind IS NULL OR trim(p_failure_kind) = '' THEN
    RAISE EXCEPTION 'failure_kind is required';
  END IF;

  UPDATE public.email_delivery_tracking
  SET
    status = 'permanent_failure',
    last_error = p_error_message,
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

-- 6. Record delivered
CREATE OR REPLACE FUNCTION record_email_delivered(
  p_id UUID,
  p_provider_message_id TEXT,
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

  IF p_provider_message_id IS NULL OR trim(p_provider_message_id) = '' THEN
    RAISE EXCEPTION 'provider_message_id is required';
  END IF;

  IF p_claim_token IS NULL THEN
    RAISE EXCEPTION 'claim_token is required';
  END IF;

  UPDATE public.email_delivery_tracking
  SET
    provider_message_id = p_provider_message_id,
    status = 'delivered',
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

-- 7. Cancel email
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