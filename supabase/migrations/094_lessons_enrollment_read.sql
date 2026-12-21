-- ============================================================
-- SEC-M11 : le contenu des leçons n’est plus lisible hors inscription
--
-- ⚠️ NE PAS APPLIQUER EN PRODUCTION sans validation Laure.
-- Appliquer d’abord sur une base de staging.
-- Rollback : supabase/migrations/094_lessons_enrollment_read.rollback.sql
--
-- Le catalogue public lit `lessons_catalogue` (titres seulement).
-- ============================================================

CREATE OR REPLACE VIEW public.lessons_catalogue
WITH (security_invoker = false) AS
SELECT
  l.id,
  l.module_id,
  l.title,
  l.type,
  l.order_index,
  l.duration_minutes
FROM public.lessons l
JOIN public.modules m ON m.id = l.module_id
JOIN public.courses c ON c.id = m.course_id
WHERE c.published = true;

REVOKE ALL ON public.lessons_catalogue FROM PUBLIC;
GRANT SELECT ON public.lessons_catalogue TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "Lessons visibles si cours publié" ON public.lessons;
DROP POLICY IF EXISTS "Lessons visibles si cours publié ou staff" ON public.lessons;
DROP POLICY IF EXISTS "Lessons: lecture inscrit ou staff" ON public.lessons;

CREATE POLICY "Lessons: lecture inscrit ou staff" ON public.lessons
  FOR SELECT
  USING (
    public.is_staff((SELECT auth.uid()))
    OR EXISTS (
      SELECT 1
      FROM public.modules m
      JOIN public.enrollments e ON e.course_id = m.course_id
      WHERE m.id = lessons.module_id
        AND e.user_id = (SELECT auth.uid())
    )
  );
