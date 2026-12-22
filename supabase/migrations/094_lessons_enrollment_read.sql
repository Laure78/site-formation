-- ============================================================
-- SEC-M11 : le contenu des leçons n’est plus lisible hors inscription
-- Décision Laure 22/12/2026 : un formateur ne lit que les cours de
-- ses sessions confiées. Sans session, aucun cours.
--
-- Appliquer après 085. Rollback :
-- supabase/migrations/094_lessons_enrollment_read.rollback.sql
--
-- Le catalogue public lit `lessons_catalogue` (titres seulement).
-- Correspondance programme → cours : slug, code catalogue, ou NIV-xx
-- aligné sur data/formations.ts.
-- ============================================================

CREATE OR REPLACE FUNCTION public.trainer_can_read_course(uid uuid, cid uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles pr
    WHERE pr.id = uid
      AND pr.role = 'formateur'
      AND COALESCE(pr.account_status, 'active') = 'active'
  )
  AND EXISTS (
    SELECT 1
    FROM public.extranet_trainers t
    JOIN public.extranet_missions m ON m.trainer_id = t.id
    JOIN public.extranet_program_versions v ON v.id = m.program_version_id
    JOIN public.extranet_programs p ON p.id = v.program_id
    JOIN public.courses c ON c.id = cid
    WHERE t.user_id = uid
      AND t.status NOT IN ('suspended', 'archived')
      AND m.status IN ('assigned', 'confirmed', 'in_progress', 'completed')
      AND (
        c.slug = p.slug
        OR (p.catalogue_code IS NOT NULL AND c.slug = p.catalogue_code)
        OR EXISTS (
          SELECT 1
          FROM (
            VALUES
              ('NIV-01', 'ia-batiment-travaux-publics'),
              ('NIV-13', 'agents-ia-autonomes-btp'),
              ('NIV-02', 'ia-appels-offre-btp'),
              ('NIV-03', 'ia-conduite-travaux-suivi-chantier'),
              ('NIV-04', 'maitriser-claude-ai-btp'),
              ('NIV-05', 'ia-maitrise-oeuvre'),
              ('NIV-11', 'ia-assistance-maitrise-ouvrage'),
              ('NIV-12', 'ia-maitrise-oeuvre-cctp-dpgf'),
              ('NIV-06', 'application-metier-btp-niveau-1'),
              ('NIV-07', 'application-metier-btp-niveau-2'),
              ('NIV-08', 'application-metier-btp-niveau-3'),
              ('NIV-09', 'assistants-ia-personnalises-btp'),
              ('NIV-10', 'developpement-web-ia-sans-coder'),
              ('NIV-14', 'automatiser-ses-taches-ia-btp')
          ) AS map(code, slug)
          WHERE map.code = p.catalogue_code
            AND map.slug = c.slug
        )
      )
  );
$$;

REVOKE ALL ON FUNCTION public.trainer_can_read_course(uuid, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.trainer_can_read_course(uuid, uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.trainer_can_read_course(uuid, uuid) TO service_role;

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
DROP POLICY IF EXISTS "Lessons: lecture inscrit, admin ou session confiée" ON public.lessons;

CREATE POLICY "Lessons: lecture inscrit, admin ou session confiée" ON public.lessons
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
      FROM public.modules m
      JOIN public.enrollments e ON e.course_id = m.course_id
      WHERE m.id = lessons.module_id
        AND e.user_id = (SELECT auth.uid())
        AND COALESCE(e.status, 'active') <> 'cancelled'
    )
    OR EXISTS (
      SELECT 1
      FROM public.modules m
      WHERE m.id = lessons.module_id
        AND public.trainer_can_read_course((SELECT auth.uid()), m.course_id)
    )
  );
