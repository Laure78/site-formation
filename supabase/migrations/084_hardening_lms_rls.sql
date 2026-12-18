-- ============================================================
-- HARDENING LMS — RLS (enrollments, courses, chat, quiz, likes)
-- Date préparation : 2026-12-18
--
-- ⚠️ NE PAS APPLIQUER EN PRODUCTION sans validation Laure.
-- Prérequis applicatifs (déjà / à déployer AVANT ce SQL) :
--   - /api/enroll-free écrit via service role
--   - /api/quiz/submit lit quiz_questions + écrit attempts via service role
--   - /api/chat utilise déjà service role
--   - inscriptions payantes : webhook Stripe / admin uniquement
--
-- Environnement cible recommandé : staging Supabase d’abord.
-- Rollback : restaurer PITR / snapshot avant apply.
-- ============================================================

-- ---------- Helper : staff (déjà présent depuis 054/057) ----------
-- On s’assure que anon n’a pas besoin d’exécuter is_staff.
REVOKE EXECUTE ON FUNCTION public.is_staff(uuid) FROM anon;

-- ---------- P0 : enrollments — lecture seule côté apprenant ----------
DROP POLICY IF EXISTS "Enrollments: propre user" ON public.enrollments;

CREATE POLICY "Enrollments: lecture propre ou staff"
  ON public.enrollments
  FOR SELECT
  TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_staff((SELECT auth.uid()))
  );

CREATE POLICY "Enrollments: staff écrit"
  ON public.enrollments
  FOR ALL
  TO authenticated
  USING (public.is_staff((SELECT auth.uid())))
  WITH CHECK (public.is_staff((SELECT auth.uid())));

-- service_role bypass RLS (écritures serveur enroll-free / Stripe / quiz)

-- ---------- P0 : courses — écriture staff uniquement ----------
DROP POLICY IF EXISTS "Creators ou staff gèrent les cours" ON public.courses;
DROP POLICY IF EXISTS "Creators peuvent tout faire sur leurs cours" ON public.courses;

CREATE POLICY "Staff gère les cours"
  ON public.courses
  FOR ALL
  TO authenticated
  USING (public.is_staff((SELECT auth.uid())))
  WITH CHECK (public.is_staff((SELECT auth.uid())));

-- SELECT publié / staff / créateur (lecture) conservé si policy SELECT existe
-- (ne pas supprimer la policy SELECT « Courses publics… »)

-- ---------- P0/P1 : modules & lessons — écriture staff ----------
DROP POLICY IF EXISTS "Modules: creators ou staff gèrent" ON public.modules;
DROP POLICY IF EXISTS "Lessons: creators ou staff gèrent" ON public.lessons;
DROP POLICY IF EXISTS "Staff gère les modules" ON public.modules;
DROP POLICY IF EXISTS "Staff gère les lessons" ON public.lessons;

CREATE POLICY "Staff gère les modules"
  ON public.modules
  FOR ALL
  TO authenticated
  USING (public.is_staff((SELECT auth.uid())))
  WITH CHECK (public.is_staff((SELECT auth.uid())));

CREATE POLICY "Staff gère les lessons"
  ON public.lessons
  FOR ALL
  TO authenticated
  USING (public.is_staff((SELECT auth.uid())))
  WITH CHECK (public.is_staff((SELECT auth.uid())));

-- Note lecture lessons : policy SELECT existante (publié) peut rester
-- pour le catalogue ; le contenu sensible devrait idéalement passer
-- par contrôle d’inscription (phase 2 — vue lessons_public).

-- ---------- P1 : quiz_questions — pas d’accès client ----------
REVOKE ALL ON TABLE public.quiz_questions FROM anon, authenticated;
DROP POLICY IF EXISTS "Quiz questions: staff" ON public.quiz_questions;
CREATE POLICY "Quiz questions: staff"
  ON public.quiz_questions
  FOR ALL
  TO authenticated
  USING (public.is_staff((SELECT auth.uid())))
  WITH CHECK (public.is_staff((SELECT auth.uid())));
-- Lecture/scoring : /api/quiz/* en service role

-- ---------- P1 : quiz_attempts — lecture seule client ----------
DROP POLICY IF EXISTS "Quiz attempts: propre user" ON public.quiz_attempts;
CREATE POLICY "Quiz attempts: lecture propre ou staff"
  ON public.quiz_attempts
  FOR SELECT
  TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_staff((SELECT auth.uid()))
  );
-- INSERT via service role dans /api/quiz/submit

-- ---------- P1 : lesson_progress — écriture si inscrit ----------
DROP POLICY IF EXISTS "Lesson progress: propre user" ON public.lesson_progress;

CREATE POLICY "Lesson progress: lecture propre ou staff"
  ON public.lesson_progress
  FOR SELECT
  TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_staff((SELECT auth.uid()))
  );

CREATE POLICY "Lesson progress: écriture si inscrit"
  ON public.lesson_progress
  FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.modules m ON m.id = l.module_id
      JOIN public.enrollments e ON e.course_id = m.course_id
      WHERE l.id = lesson_id
        AND e.user_id = (SELECT auth.uid())
        AND COALESCE(e.status, 'active') = 'active'
    )
  );

CREATE POLICY "Lesson progress: update si inscrit"
  ON public.lesson_progress
  FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.modules m ON m.id = l.module_id
      JOIN public.enrollments e ON e.course_id = m.course_id
      WHERE l.id = lesson_id
        AND e.user_id = (SELECT auth.uid())
        AND COALESCE(e.status, 'active') = 'active'
    )
  );

-- ---------- P1 : chat agent — fermer lecture publique ----------
-- L’API /api/chat utilise service_role ; les clients ne doivent plus lire les transcripts.
DROP POLICY IF EXISTS "Select own conversation" ON public.chat_conversations;
DROP POLICY IF EXISTS "Update own conversation" ON public.chat_conversations;
DROP POLICY IF EXISTS "Insert conversations" ON public.chat_conversations;
DROP POLICY IF EXISTS "Insert messages" ON public.chat_messages;
DROP POLICY IF EXISTS "Select messages" ON public.chat_messages;

CREATE POLICY "Chat conversations: staff read"
  ON public.chat_conversations
  FOR SELECT
  TO authenticated
  USING (public.is_staff((SELECT auth.uid())));

CREATE POLICY "Chat messages: staff read"
  ON public.chat_messages
  FOR SELECT
  TO authenticated
  USING (public.is_staff((SELECT auth.uid())));

-- Pas d’INSERT/UPDATE client : uniquement service_role

DROP POLICY IF EXISTS "Insert prospects" ON public.chat_prospects;
-- prospects : insert via service role uniquement ; lecture staff déjà définie

-- ---------- P1 : community_likes ----------
DROP POLICY IF EXISTS "Likes: all" ON public.community_likes;
CREATE POLICY "Likes: lecture auth"
  ON public.community_likes
  FOR SELECT
  TO authenticated
  USING (true);
CREATE POLICY "Likes: écriture propre"
  ON public.community_likes
  FOR ALL
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- ---------- P1 : profiles.points (si colonne existe) ----------
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'profiles' AND column_name = 'points'
  ) THEN
    CREATE OR REPLACE FUNCTION public.prevent_profile_points_escalation()
    RETURNS trigger
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $fn$
    BEGIN
      IF TG_OP = 'UPDATE'
         AND NEW.points IS DISTINCT FROM OLD.points
         AND NOT public.is_staff(auth.uid())
         AND current_setting('role', true) IS DISTINCT FROM 'service_role'
      THEN
        RAISE EXCEPTION 'Modification des points interdite';
      END IF;
      RETURN NEW;
    END;
    $fn$;

    DROP TRIGGER IF EXISTS trg_prevent_profile_points ON public.profiles;
    CREATE TRIGGER trg_prevent_profile_points
      BEFORE UPDATE ON public.profiles
      FOR EACH ROW
      EXECUTE FUNCTION public.prevent_profile_points_escalation();
  END IF;
END $$;

ALTER FUNCTION public.handle_new_user() SET search_path = public;
