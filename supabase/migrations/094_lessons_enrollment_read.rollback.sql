-- Retour arrière 094 : lecture des leçons si cours publié (055).
-- Appliquer d’abord les retours 096 et 090 s’ils ont été passés.

DROP POLICY IF EXISTS "Lessons: lecture inscrit, admin ou session confiée" ON public.lessons;
DROP POLICY IF EXISTS "Lessons: lecture inscrit ou staff" ON public.lessons;

CREATE POLICY "Lessons visibles si cours publié ou staff" ON public.lessons
  FOR SELECT
  USING (
    public.is_staff(auth.uid())
    OR EXISTS (
      SELECT 1
      FROM public.modules m
      JOIN public.courses c ON c.id = m.course_id
      WHERE m.id = lessons.module_id AND c.published = true
    )
  );

DROP VIEW IF EXISTS public.lessons_catalogue;
DROP FUNCTION IF EXISTS public.trainer_can_read_course(uuid, uuid);
