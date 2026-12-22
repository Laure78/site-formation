-- Dépôts de travaux apprenants. Additive, réversible.
-- Ne pas appliquer en production sans validation.

CREATE TABLE IF NOT EXISTS public.lms_assignment_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  block_id text NOT NULL,
  file_url text NOT NULL,
  file_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_lms_assignment_user_lesson
  ON public.lms_assignment_submissions (user_id, lesson_id);

ALTER TABLE public.lms_assignment_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Assignments: propre user lecture" ON public.lms_assignment_submissions;
CREATE POLICY "Assignments: propre user lecture"
  ON public.lms_assignment_submissions
  FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Assignments: admin lecture" ON public.lms_assignment_submissions;
CREATE POLICY "Assignments: admin lecture"
  ON public.lms_assignment_submissions
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );
