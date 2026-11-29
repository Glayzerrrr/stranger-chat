-- ============================================================
-- Rolling 24-hour Auto-Ban Window (5 unique reporters in 24h)
-- ============================================================

-- Ensure is_admin column exists so admin protection check is always safe
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS is_admin boolean NOT NULL DEFAULT false;

-- Helpful index for fast 24h unique-reporter counting
CREATE INDEX IF NOT EXISTS idx_reports_reported_created
  ON public.reports (reported_id, created_at DESC);

CREATE OR REPLACE FUNCTION submit_report(
  p_reported_id uuid,
  p_room_id     text,
  p_chat_log    jsonb,
  p_reason      text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  recent_unique_reporters integer;
BEGIN
  IF auth.uid() = p_reported_id THEN
    RAISE EXCEPTION 'You cannot report yourself';
  END IF;

  -- Prevent duplicate reports for the same chat room
  IF EXISTS (
    SELECT 1 FROM public.reports
    WHERE reporter_id = auth.uid() AND room_id = p_room_id
  ) THEN
    RAISE EXCEPTION 'You have already reported this session';
  END IF;

  INSERT INTO public.reports (reporter_id, reported_id, room_id, chat_log, reason)
  VALUES (auth.uid(), p_reported_id, p_room_id, p_chat_log, p_reason);

  -- Keep cumulative count for moderation visibility
  UPDATE public.profiles
  SET report_count = report_count + 1
  WHERE id = p_reported_id;

  -- Auto-ban only at 5+ unique non-dismissed reporters in the last 24 hours
  SELECT COUNT(DISTINCT r.reporter_id)
  INTO recent_unique_reporters
  FROM public.reports r
  WHERE r.reported_id = p_reported_id
    AND r.status != 'dismissed'
    AND r.created_at >= now() - interval '24 hours';

  IF recent_unique_reporters >= 5 THEN
    UPDATE public.profiles
    SET is_banned  = true,
        ban_reason = 'Auto-banned: 5 unique reports within 24 hours'
    WHERE id = p_reported_id AND is_admin = false;
  END IF;
END;
$$;
