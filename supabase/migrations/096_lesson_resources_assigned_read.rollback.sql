-- Retour arrière 096 : ressources lisibles par inscrit ou staff (055).
-- Restaure aussi la lecture des cours 085 (publié, créateur ou staff).

DROP POLICY IF EXISTS "Courses publics en lecture si publiés" ON public.courses;
CREATE POLICY "Courses publics en lecture si publiés" ON public.courses
  FOR SELECT
  USING (
    published = true
    OR auth.uid() = creator_id
    OR public.is_staff(auth.uid())
  );

DROP POLICY IF EXISTS "Resources: lecture inscrit, admin ou session confiée" ON public.lesson_resources;
DROP POLICY IF EXISTS "Resources: admin ou créateur gèrent" ON public.lesson_resources;

CREATE POLICY "Resources: visible inscrit ou staff" ON public.lesson_resources
  FOR SELECT
  USING (
    public.is_staff(auth.uid())
    OR EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.modules m ON m.id = l.module_id
      JOIN public.enrollments e ON e.course_id = m.course_id AND e.user_id = auth.uid()
      WHERE l.id = lesson_resources.lesson_id
    )
  );

CREATE POLICY "Resources: creators ou staff gèrent" ON public.lesson_resources
  FOR ALL
  USING (
    public.is_staff(auth.uid())
    OR EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.modules m ON m.id = l.module_id
      JOIN public.courses c ON c.id = m.course_id
      WHERE l.id = lesson_resources.lesson_id AND c.creator_id = auth.uid()
    )
  )
  WITH CHECK (
    public.is_staff(auth.uid())
    OR EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.modules m ON m.id = l.module_id
      JOIN public.courses c ON c.id = m.course_id
      WHERE l.id = lesson_resources.lesson_id AND c.creator_id = auth.uid()
    )
  );
