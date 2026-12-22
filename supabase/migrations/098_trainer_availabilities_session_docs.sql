-- Disponibilités formateurs + bucket privé des documents de session.
-- Additive. Aucune donnée existante n’est supprimée.
-- Rollback : 098_trainer_availabilities_session_docs.rollback.sql

CREATE TABLE IF NOT EXISTS public.extranet_trainer_availabilities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trainer_id uuid NOT NULL REFERENCES public.extranet_trainers(id) ON DELETE CASCADE,
  weekday smallint NOT NULL CHECK (weekday BETWEEN 0 AND 6),
  start_time time NOT NULL,
  end_time time NOT NULL,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (end_time > start_time)
);

CREATE INDEX IF NOT EXISTS idx_extranet_trainer_availabilities_trainer
  ON public.extranet_trainer_availabilities (trainer_id, weekday);

ALTER TABLE public.extranet_trainer_availabilities ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Trainer availabilities: self" ON public.extranet_trainer_availabilities;
CREATE POLICY "Trainer availabilities: self"
  ON public.extranet_trainer_availabilities
  FOR ALL
  TO authenticated
  USING (
    trainer_id IN (SELECT id FROM public.extranet_trainers WHERE user_id = auth.uid())
  )
  WITH CHECK (
    trainer_id IN (SELECT id FROM public.extranet_trainers WHERE user_id = auth.uid())
  );

DROP POLICY IF EXISTS "Trainer availabilities: admin" ON public.extranet_trainer_availabilities;
CREATE POLICY "Trainer availabilities: admin"
  ON public.extranet_trainer_availabilities
  FOR ALL
  TO authenticated
  USING (public.is_org_admin(auth.uid()))
  WITH CHECK (public.is_org_admin(auth.uid()));

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'session-documents',
  'session-documents',
  false,
  15728640,
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/jpeg',
    'image/png',
    'image/webp'
  ]::text[]
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Transmission formateur distincte de la validation administrative.
ALTER TABLE public.training_trainer_reports
  DROP CONSTRAINT IF EXISTS training_trainer_reports_status_check;

ALTER TABLE public.training_trainer_reports
  ADD CONSTRAINT training_trainer_reports_status_check
  CHECK (status IN ('brouillon', 'transmis', 'valide'));
