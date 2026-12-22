-- ============================================================
-- Lecture des ressources de leçon : inscrit, admin, ou formateur
-- d’une session confiée. Un formateur sans session ne lit rien.
--
-- Appliquer après 085 et 094 (fonction trainer_can_read_course).
-- Rollback : supabase/migrations/096_lesson_resources_assigned_read.rollback.sql
-- ============================================================

DROP POLICY IF EXISTS "Resources: visible inscrit ou staff" ON public.lesson_resources;
DROP POLICY IF EXISTS "Resources: visible si inscrit ou admin" ON public.lesson_resources;
DROP POLICY IF EXISTS "Resources: creators ou staff gèrent" ON public.lesson_resources;
DROP POLICY IF EXISTS "Resources: lecture inscrit, admin ou session confiée" ON public.lesson_resources;
DROP POLICY IF EXISTS "Resources: admin ou créateur gèrent" ON public.lesson_resources;

CREATE POLICY "Resources: lecture inscrit, admin ou session confiée"
  ON public.lesson_resources
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM public.profiles pr
      WHERE pr.id = (SELECT auth.uid())
        AND pr.role = 'admin'
        AND COALESCE(pr.account_status, 'active') = 'active'
    )
    OR EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.modules m ON m.id = l.module_id
      JOIN public.enrollments e ON e.course_id = m.course_id
      WHERE l.id = lesson_resources.lesson_id
        AND e.user_id = (SELECT auth.uid())
        AND COALESCE(e.status, 'active') <> 'cancelled'
    )
    OR EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.modules m ON m.id = l.module_id
      WHERE l.id = lesson_resources.lesson_id
        AND public.trainer_can_read_course((SELECT auth.uid()), m.course_id)
    )
  );

DROP POLICY IF EXISTS "Courses publics en lecture si publiés" ON public.courses;
CREATE POLICY "Courses publics en lecture si publiés" ON public.courses
  FOR SELECT
  USING (
    published = true
    OR auth.uid() = creator_id
    OR EXISTS (
      SELECT 1 FROM public.profiles pr
      WHERE pr.id = (SELECT auth.uid())
        AND pr.role = 'admin'
        AND COALESCE(pr.account_status, 'active') = 'active'
    )
    OR public.trainer_can_read_course((SELECT auth.uid()), id)
  );

CREATE POLICY "Resources: admin ou créateur gèrent"
  ON public.lesson_resources
  FOR ALL
  USING (
    EXISTS (
      SELECT 1
      FROM public.profiles pr
      WHERE pr.id = (SELECT auth.uid())
        AND pr.role = 'admin'
        AND COALESCE(pr.account_status, 'active') = 'active'
    )
    OR EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.modules m ON m.id = l.module_id
      JOIN public.courses c ON c.id = m.course_id
      WHERE l.id = lesson_resources.lesson_id
        AND c.creator_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.profiles pr
      WHERE pr.id = (SELECT auth.uid())
        AND pr.role = 'admin'
        AND COALESCE(pr.account_status, 'active') = 'active'
    )
    OR EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.modules m ON m.id = l.module_id
      JOIN public.courses c ON c.id = m.course_id
      WHERE l.id = lesson_resources.lesson_id
        AND c.creator_id = (SELECT auth.uid())
    )
  );
