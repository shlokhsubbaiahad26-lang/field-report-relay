ALTER TABLE public.field_reports DROP CONSTRAINT field_reports_incident_type;
ALTER TABLE public.field_reports ADD CONSTRAINT field_reports_incident_type
  CHECK (incident_type IN ('Medical', 'Rescue', 'Flood', 'Fire', 'Building Collapse', 'Road Accident', 'Water/Food', 'Shelter', 'Other'));

CREATE OR REPLACE FUNCTION public.sync_field_report(
  p_client_uuid text,
  p_reporter_name text,
  p_location text,
  p_incident_type text,
  p_urgency int,
  p_people_affected int,
  p_notes text,
  p_created_at_device timestamptz
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_client_uuid text := btrim(coalesce(p_client_uuid, ''));
  v_name text := btrim(coalesce(p_reporter_name, ''));
  v_location text := regexp_replace(btrim(coalesce(p_location, '')), '\s+', ' ', 'g');
  v_notes text := btrim(coalesce(p_notes, ''));
  v_key text;
  v_existing public.field_reports%ROWTYPE;
  v_row public.field_reports%ROWTYPE;
BEGIN
  IF v_client_uuid = '' OR length(v_client_uuid) > 100 THEN
    RAISE EXCEPTION 'invalid client_uuid' USING ERRCODE = '22023';
  END IF;
  IF v_name = '' OR length(v_name) > 100 THEN
    RAISE EXCEPTION 'reporter_name is required (max 100 characters)' USING ERRCODE = '22023';
  END IF;
  IF v_location = '' OR length(v_location) > 120 THEN
    RAISE EXCEPTION 'location is required (max 120 characters)' USING ERRCODE = '22023';
  END IF;
  IF p_incident_type IS NULL OR p_incident_type NOT IN ('Medical', 'Rescue', 'Flood', 'Fire', 'Building Collapse', 'Road Accident', 'Water/Food', 'Shelter', 'Other') THEN
    RAISE EXCEPTION 'invalid incident_type' USING ERRCODE = '22023';
  END IF;
  IF p_urgency IS NULL OR p_urgency < 1 OR p_urgency > 5 THEN
    RAISE EXCEPTION 'urgency must be between 1 and 5' USING ERRCODE = '22023';
  END IF;
  IF p_people_affected IS NULL OR p_people_affected < 1 OR p_people_affected > 1000000 THEN
    RAISE EXCEPTION 'people_affected must be at least 1' USING ERRCODE = '22023';
  END IF;
  IF length(v_notes) > 500 THEN
    RAISE EXCEPTION 'notes too long (max 500 characters)' USING ERRCODE = '22023';
  END IF;
  IF p_created_at_device IS NULL THEN
    RAISE EXCEPTION 'created_at_device is required' USING ERRCODE = '22023';
  END IF;

  v_key := public.field_report_dedup_key(v_location, p_incident_type);

  -- One sync at a time, so two copies arriving together cannot both be inserted.
  PERFORM pg_advisory_xact_lock(hashtext('field_reports_sync'));

  SELECT * INTO v_existing
  FROM public.field_reports fr
  WHERE fr.client_uuid = v_client_uuid
     OR (fr.dedup_key = v_key AND fr.synced_at_server >= now() - interval '15 minutes')
  ORDER BY (fr.client_uuid = v_client_uuid) DESC, fr.synced_at_server DESC
  LIMIT 1
  FOR UPDATE;

  IF FOUND THEN
    UPDATE public.field_reports fr
    SET duplicate_count = fr.duplicate_count + 1,
        last_updated_at = now(),
        priority_score = public.compute_priority_score(fr.urgency, fr.people_affected, fr.created_at_device)
    WHERE fr.id = v_existing.id
    RETURNING * INTO v_row;

    RETURN jsonb_build_object(
      'outcome', 'merged',
      'id', v_row.id,
      'duplicate_count', v_row.duplicate_count,
      'priority_score', v_row.priority_score,
      'synced_at_server', v_row.synced_at_server
    );
  END IF;

  INSERT INTO public.field_reports (
    client_uuid, dedup_key, reporter_name, location, incident_type,
    urgency, people_affected, notes, priority_score, created_at_device
  ) VALUES (
    v_client_uuid, v_key, v_name, v_location, p_incident_type,
    p_urgency, p_people_affected, v_notes,
    public.compute_priority_score(p_urgency, p_people_affected, p_created_at_device),
    p_created_at_device
  )
  RETURNING * INTO v_row;

  RETURN jsonb_build_object(
    'outcome', 'inserted',
    'id', v_row.id,
    'duplicate_count', v_row.duplicate_count,
    'priority_score', v_row.priority_score,
    'synced_at_server', v_row.synced_at_server
  );
END;
$$;