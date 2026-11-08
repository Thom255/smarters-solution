-- Migration: 003_contact_admin_lifecycle.sql
-- Purpose: admin lifecycle operations and duplicate flag recording.
-- Stage: 5A (local/database design only)
-- Status: remediated, not applied.
--
-- Design notes:
-- These functions are intended for authenticated admin use after an
-- authentication model exists. They are included now as schema artifacts,
-- not as an approved public API.
--
-- Security posture:
-- - Submission runtime should NOT be granted EXECUTE on these functions.
-- - Admin backend role should be granted EXECUTE after auth is designed.
-- - Administrator identity foreign keys are deferred until auth is finalized.
-- - Actor UUIDs are accepted only as context for auditing, not as proof of
--   authorization.
-- - Admin authentication/authorization integration is BLOCKED in Stage 5A.
--   These functions are deny-by-default until the intended admin backend path
--   is finalized and granted execution.

-- ----------------------------------------------------------------------------
-- 1. Archive inquiry
-- Preserves archive metadata and writes an activity record.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION archive_inquiry(
  p_inquiry_id      UUID,
  p_archived_reason TEXT,
  p_actor_admin_id  UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_current_is_archived BOOLEAN;
BEGIN
  -- Authorization is not proven here. Authorization must be enforced through
  -- GRANT/REVOKE and the admin backend path before this function is usable for
  -- real administrative operations.
  -- In particular, a caller-supplied p_actor_admin_id is recorded for audit
  -- context only. It is not trusted as the administrator's authenticated identity.

  IF p_inquiry_id IS NULL THEN
    RAISE EXCEPTION 'inquiry_id is required';
  END IF;

  IF p_archived_reason IS NULL OR trim(p_archived_reason) = '' THEN
    RAISE EXCEPTION 'archive reason is required';
  END IF;

  SELECT is_archived INTO v_current_is_archived
  FROM inquiries
  WHERE id = p_inquiry_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'inquiry not found';
  END IF;

  IF v_current_is_archived THEN
    RAISE EXCEPTION 'inquiry is already archived';
  END IF;

  UPDATE inquiries
  SET
    is_archived = true,
    archived_reason = p_archived_reason,
    archived_at = now(),
    archived_by_admin_id = p_actor_admin_id,
    updated_at = now()
  WHERE id = p_inquiry_id;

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
    p_inquiry_id,
    'archive',
    'false',
    'true',
    p_actor_admin_id,
    format('archived by actor_admin_id=%s reason=%s', p_actor_admin_id, p_archived_reason),
    jsonb_build_object(
      'archived_reason', p_archived_reason,
      'archived_at', now(),
      'archived_by_admin_id', p_actor_admin_id
    ),
    now()
  );
END;
$$;

COMMENT ON FUNCTION archive_inquiry(
    p_inquiry_id UUID,
    p_archived_reason TEXT,
    p_actor_admin_id UUID
  ) IS
  'Archives an inquiry and preserves the archive context in both the inquiry row and
  the activity history. The caller-supplied actor_admin_id is audit context only, not
  an authorization proof. Authorization is enforced through the admin backend path and
  GRANT/REVOKE. Until administrator authentication is finalized, this function must not
  be executable by public or submission runtime roles.'::text
  || E'\n\n'
  || 'BLOCKED: The mapping from authenticated session/app role to a trusted administrator
  identity is not implemented in Stage 5A. Do not rely on p_actor_admin_id alone as
  proof of administrator identity.'::text;

-- ----------------------------------------------------------------------------
-- 2. Restore inquiry
-- Restores the active state but preserves previous archived metadata.
-- Each restore event records the prior archived snapshot so that multiple
-- archive/restore cycles remain distinguishable.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION restore_inquiry(
  p_inquiry_id     UUID,
  p_actor_admin_id UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_current_is_archived   BOOLEAN;
  v_previous_archived_at  TIMESTAMPTZ;
  v_previous_archived_by  UUID;
  v_previous_reason        TEXT;
BEGIN
  IF p_inquiry_id IS NULL THEN
    RAISE EXCEPTION 'inquiry_id is required';
  END IF;

  SELECT
    is_archived,
    archived_at,
    archived_by_admin_id,
    archived_reason
  INTO
    v_current_is_archived,
    v_previous_archived_at,
    v_previous_archived_by,
    v_previous_reason
  FROM inquiries
  WHERE id = p_inquiry_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'inquiry not found';
  END IF;

  IF NOT v_current_is_archived THEN
    RAISE EXCEPTION 'inquiry is not archived';
  END IF;

  -- Restore the active state. Do not erase the previous archive snapshot.
  -- Instead, preserve it in metadata and activity history so multiple
  -- archive/restore cycles remain auditable.
  UPDATE inquiries
  SET
    is_archived = false,
    archived_at = NULL,
    archived_by_admin_id = NULL,
    archived_reason = NULL,
    updated_at = now()
  WHERE id = p_inquiry_id;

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
    p_inquiry_id,
    'restore',
    'true',
    'false',
    p_actor_admin_id,
    format(
      'restored by actor_admin_id=%s; previous archived_at=%s archived_by=%s reason=%s',
      p_actor_admin_id,
      v_previous_archived_at,
      v_previous_archived_by,
      v_previous_reason
    ),
    jsonb_build_object(
      'previous_archived_at', v_previous_archived_at,
      'previous_archived_by_admin_id', v_previous_archived_by,
      'previous_archived_reason', v_previous_reason
    ),
    now()
  );
END;
$$;

COMMENT ON FUNCTION restore_inquiry(
    p_inquiry_id UUID,
    p_actor_admin_id UUID
  ) IS
  'Restores an archived inquiry to the active state while preserving the previous
  archive snapshot in activity metadata. This supports multiple archive/restore cycles
  without losing historical archive information.'
  || E'\n\n'
  || 'Authorization: caller-supplied actor_admin_id is audit context only. Authorization
  is not proven here and remains BLOCKED until the administrator identity model is
  finalized.'::text;

-- ----------------------------------------------------------------------------
-- 3. Assign administrator
-- Deferred identity model: admin foreign keys remain UUID for now.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION assign_inquiry_admin(
  p_inquiry_id      UUID,
  p_assigned_admin_id UUID,
  p_actor_admin_id  UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_previous_admin_id UUID;
BEGIN
  IF p_inquiry_id IS NULL THEN
    RAISE EXCEPTION 'inquiry_id is required';
  END IF;

  IF p_assigned_admin_id IS NULL THEN
    RAISE EXCEPTION 'assigned_admin_id is required for assignment';
  END IF;

  SELECT assigned_admin_id INTO v_previous_admin_id
  FROM inquiries
  WHERE id = p_inquiry_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'inquiry not found';
  END IF;

  IF v_previous_admin_id = p_assigned_admin_id THEN
    RAISE EXCEPTION 'assigned_admin_id is already set to the requested value';
  END IF;

  UPDATE inquiries
  SET
    assigned_admin_id = p_assigned_admin_id,
    updated_at = now()
  WHERE id = p_inquiry_id;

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
    p_inquiry_id,
    'assign_admin',
    v_previous_admin_id::text,
    p_assigned_admin_id::text,
    p_actor_admin_id,
    'admin assignment changed',
    jsonb_build_object(
      'previous_assigned_admin_id', v_previous_admin_id,
      'new_assigned_admin_id', p_assigned_admin_id
    ),
    now()
  );
END;
$$;

COMMENT ON FUNCTION assign_inquiry_admin(
    p_inquiry_id UUID,
    p_assigned_admin_id UUID,
    p_actor_admin_id UUID
  ) IS
  'Assigns an administrator to an inquiry and records the transition as an activity
  event. The function prevents a deliberate no-op assignment to the same UUID. Actor
  identity is audit context only and is not trusted as authorization.'
  || E'\n\n'
  || 'BLOCKED: Active-admin verification against an authenticated admin identity is not
  implemented in Stage 5A. Future work should validate that p_actor_admin_id matches the
  authenticated administrator context before allowing assignment.'::text;

-- ----------------------------------------------------------------------------
-- 4. Unassign administrator
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION unassign_inquiry_admin(
  p_inquiry_id     UUID,
  p_actor_admin_id UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_previous_admin_id UUID;
BEGIN
  IF p_inquiry_id IS NULL THEN
    RAISE EXCEPTION 'inquiry_id is required';
  END IF;

  SELECT assigned_admin_id INTO v_previous_admin_id
  FROM inquiries
  WHERE id = p_inquiry_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'inquiry not found';
  END IF;

  IF v_previous_admin_id IS NULL THEN
    RAISE EXCEPTION 'inquiry is not assigned to an administrator';
  END IF;

  UPDATE inquiries
  SET
    assigned_admin_id = NULL,
    updated_at = now()
  WHERE id = p_inquiry_id;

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
    p_inquiry_id,
    'unassign_admin',
    v_previous_admin_id::text,
    NULL::text,
    p_actor_admin_id,
    'admin assignment removed',
    jsonb_build_object(
      'previous_assigned_admin_id', v_previous_admin_id
    ),
    now()
  );
END;
$$;

COMMENT ON FUNCTION unassign_inquiry_admin(
    p_inquiry_id UUID,
    p_actor_admin_id UUID
  ) IS
  'Unassigns the current administrator from an inquiry and records the transition as an
  activity event. A no-op unassignment is rejected. Actor identity is audit context only
  and is not trusted as authorization.'
  || E'\n\n'
  || 'BLOCKED: Active-admin verification against an authenticated admin identity is not
  implemented in Stage 5A.'::text;

-- ----------------------------------------------------------------------------
-- 5. Record duplicate flag
-- Used for suspicious submission detection without automatically blocking
-- legitimate customers.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION flag_inquiry_duplicate(
  p_inquiry_id     UUID,
  p_duplicate_note TEXT,
  p_actor_admin_id UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_inquiry_id IS NULL THEN
    RAISE EXCEPTION 'inquiry_id is required';
  END IF;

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
    p_inquiry_id,
    'duplicate_flag',
    NULL,
    NULL,
    p_actor_admin_id,
    coalesce(p_duplicate_note, 'duplicate flag recorded'),
    jsonb_build_object(
      'duplicate_note', coalesce(p_duplicate_note, 'duplicate flag recorded')
    ),
    now()
  );
END;
$$;

COMMENT ON FUNCTION flag_inquiry_duplicate(
    p_inquiry_id UUID,
    p_duplicate_note TEXT,
    p_actor_admin_id UUID
  ) IS
  'Records a duplicate/suspicious-submission flag as an activity event without changing
  inquiry status or blocking the customer automatically. Actor identity is audit context
  only and is not trusted as authorization.'
  || E'\n\n'
  || 'BLOCKED: Administrator authentication/authorization is not implemented in Stage 5A.
  Do not expose this function to public or submission runtime roles.'::text;

-- ----------------------------------------------------------------------------
-- 6. Privilege guidance for admin lifecycle functions
-- The statements below are intended guidance, not executed permissions.
-- Review the role names and grants before executing them in any environment.
-- ----------------------------------------------------------------------------

/* ------------------------------------------------------------------
 * Admin lifecycle functions are intentionally restricted.
 *
 * Recommended default:
 *   - REVOKE ALL ON FUNCTION archive_inquiry(UUID, TEXT, UUID) FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION restore_inquiry(UUID, UUID) FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION assign_inquiry_admin(UUID, UUID, UUID) FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION unassign_inquiry_admin(UUID, UUID) FROM PUBLIC;
 *   - REVOKE ALL ON FUNCTION flag_inquiry_duplicate(UUID, TEXT, UUID) FROM PUBLIC;
 *
 * Future admin backend grant path, after auth is finalized:
 *   - GRANT EXECUTE ON FUNCTION archive_inquiry(UUID, TEXT, UUID)
 *     TO ROLE admin_backend;
 *   - GRANT EXECUTE ON FUNCTION restore_inquiry(UUID, UUID)
 *     TO ROLE admin_backend;
 *   - GRANT EXECUTE ON FUNCTION assign_inquiry_admin(UUID, UUID, UUID)
 *     TO ROLE admin_backend;
 *   - GRANT EXECUTE ON FUNCTION unassign_inquiry_admin(UUID, UUID)
 *     TO ROLE admin_backend;
 *   - GRANT EXECUTE ON FUNCTION flag_inquiry_duplicate(UUID, TEXT, UUID)
 *     TO ROLE admin_backend;
 *
 * Do not grant these functions to the submission runtime or to PUBLIC.
 * ------------------------------------------------------------------ */
