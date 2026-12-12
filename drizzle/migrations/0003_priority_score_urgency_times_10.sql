-- priority_score = min(100, round(urgency*10 + min(people*0.5, 25) + min(age_in_minutes*0.5, 15)))
CREATE OR REPLACE FUNCTION public.compute_priority_score(p_urgency int, p_people int, p_created_at_device timestamptz)
RETURNS numeric
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT LEAST(
    100,
    ROUND(
      (p_urgency * 10)
      + LEAST(p_people * 0.5, 25)
      + LEAST(GREATEST(EXTRACT(EPOCH FROM (now() - p_created_at_device)) / 60.0, 0) * 0.5, 15)
    )
  )::numeric;
$$;