-- ============================================================
-- Rollback lot 1 — restaure les policies 057 / 071 / 072 / 074 / 075 / 058
-- et les helpers is_org_admin / is_staff / is_training_admin d’origine.
-- ⚠️ Staging uniquement. Ne pas exécuter en production sans validation.
-- ============================================================

CREATE OR REPLACE FUNCTION public.is_org_admin(uid uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = uid AND p.role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_staff(uid uuid)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = uid
      AND p.role IN ('admin', 'formateur', 'moderator')
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.is_extranet_trainer(uid uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.extranet_trainers t
    WHERE t.user_id = uid
      AND t.status IN ('invited', 'onboarding', 'active')
  );
$$;

DO $$
BEGIN
  IF to_regclass('public.training_sessions') IS NULL THEN
    RETURN;
  END IF;
  EXECUTE $fn$
    CREATE OR REPLACE FUNCTION public.is_training_admin(uid uuid)
    RETURNS boolean
    LANGUAGE sql
    STABLE
    SECURITY DEFINER
    SET search_path = public
    AS $body$
      SELECT EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = uid AND p.role = 'admin'
      );
    $body$;
  $fn$;
  EXECUTE $fn$
    CREATE OR REPLACE FUNCTION public.is_training_session_trainer(uid uuid, sid uuid)
    RETURNS boolean
    LANGUAGE sql
    STABLE
    SECURITY DEFINER
    SET search_path = public
    AS $body$
      SELECT EXISTS (
        SELECT 1 FROM public.training_sessions s
        WHERE s.id = sid AND s.primary_trainer_id = uid
      ) OR EXISTS (
        SELECT 1 FROM public.training_session_trainers t
        WHERE t.session_id = sid AND t.trainer_id = uid
      );
    $body$;
  $fn$;
END $$;

DROP POLICY IF EXISTS "Profiles : lecture staff" ON public.profiles;
CREATE POLICY "Profiles : lecture staff" ON public.profiles
  FOR SELECT
  USING (public.is_staff((SELECT auth.uid())));

DROP POLICY IF EXISTS "Profiles : lecture apprenants de mes sessions" ON public.profiles;

DROP POLICY IF EXISTS "Invitations: admin all" ON public.invitations;
CREATE POLICY "Invitations: admin all" ON public.invitations
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('admin', 'formateur')
    )
  );

DROP POLICY IF EXISTS "Enrollments: lecture propre ou admin" ON public.enrollments;
DROP POLICY IF EXISTS "Enrollments: admin écrit" ON public.enrollments;
DROP POLICY IF EXISTS "Enrollments: propre user" ON public.enrollments;
CREATE POLICY "Enrollments: propre user" ON public.enrollments
  FOR ALL USING (
    auth.uid() = user_id
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('admin', 'formateur')
    )
  );

DROP POLICY IF EXISTS "Admin gère les cours" ON public.courses;
CREATE POLICY "Creators ou staff gèrent les cours" ON public.courses
  FOR ALL
  USING (auth.uid() = creator_id OR public.is_staff(auth.uid()))
  WITH CHECK (auth.uid() = creator_id OR public.is_staff(auth.uid()));

DROP POLICY IF EXISTS "Courses publics en lecture si publiés" ON public.courses;
CREATE POLICY "Courses publics en lecture si publiés" ON public.courses
  FOR SELECT
  USING (
    published = true
    OR auth.uid() = creator_id
    OR public.is_staff(auth.uid())
  );

DROP POLICY IF EXISTS "Admin gère les modules" ON public.modules;
CREATE POLICY "Modules: creators ou staff gèrent" ON public.modules
  FOR ALL
  USING (
    public.is_staff(auth.uid())
    OR EXISTS (
      SELECT 1 FROM public.courses c
      WHERE c.id = modules.course_id AND c.creator_id = auth.uid()
    )
  )
  WITH CHECK (
    public.is_staff(auth.uid())
    OR EXISTS (
      SELECT 1 FROM public.courses c
      WHERE c.id = modules.course_id AND c.creator_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Admin gère les lessons" ON public.lessons;
CREATE POLICY "Lessons: creators ou staff gèrent" ON public.lessons
  FOR ALL
  USING (
    public.is_staff(auth.uid())
    OR EXISTS (
      SELECT 1
      FROM public.modules m
      JOIN public.courses c ON c.id = m.course_id
      WHERE m.id = lessons.module_id AND c.creator_id = auth.uid()
    )
  )
  WITH CHECK (
    public.is_staff(auth.uid())
    OR EXISTS (
      SELECT 1
      FROM public.modules m
      JOIN public.courses c ON c.id = m.course_id
      WHERE m.id = lessons.module_id AND c.creator_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Extranet trainers: select own or admin" ON public.extranet_trainers;
CREATE POLICY "Extranet trainers: select own or admin" ON public.extranet_trainers
  FOR SELECT USING (
    public.is_org_admin(auth.uid())
    OR public.is_staff(auth.uid())
    OR user_id = auth.uid()
  );

DROP POLICY IF EXISTS "Extranet trainers: admin manage" ON public.extranet_trainers;
CREATE POLICY "Extranet trainers: admin manage" ON public.extranet_trainers
  FOR ALL USING (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()))
  WITH CHECK (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()));

DROP POLICY IF EXISTS "Extranet docs: trainer read own" ON public.extranet_trainer_documents;
CREATE POLICY "Extranet docs: trainer read own" ON public.extranet_trainer_documents
  FOR SELECT USING (
    public.is_org_admin(auth.uid())
    OR public.is_staff(auth.uid())
    OR trainer_id = public.extranet_trainer_id(auth.uid())
  );

DROP POLICY IF EXISTS "Extranet docs: admin update" ON public.extranet_trainer_documents;
CREATE POLICY "Extranet docs: admin update" ON public.extranet_trainer_documents
  FOR UPDATE USING (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()));

DROP POLICY IF EXISTS "Extranet docs: admin delete" ON public.extranet_trainer_documents;
CREATE POLICY "Extranet docs: admin delete" ON public.extranet_trainer_documents
  FOR DELETE USING (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()));

DROP POLICY IF EXISTS "Extranet doc events: read" ON public.extranet_document_events;
CREATE POLICY "Extranet doc events: read" ON public.extranet_document_events
  FOR SELECT USING (
    public.is_org_admin(auth.uid())
    OR public.is_staff(auth.uid())
    OR trainer_id = public.extranet_trainer_id(auth.uid())
  );

DROP POLICY IF EXISTS "Extranet doc events: insert staff or trainer" ON public.extranet_document_events;
CREATE POLICY "Extranet doc events: insert staff or trainer" ON public.extranet_document_events
  FOR INSERT WITH CHECK (
    public.is_org_admin(auth.uid())
    OR public.is_staff(auth.uid())
    OR trainer_id = public.extranet_trainer_id(auth.uid())
  );

DROP POLICY IF EXISTS "Extranet charter: read" ON public.extranet_charter_versions;
CREATE POLICY "Extranet charter: read" ON public.extranet_charter_versions
  FOR SELECT USING (
    public.is_org_admin(auth.uid())
    OR public.is_staff(auth.uid())
    OR public.is_extranet_trainer(auth.uid())
  );

DROP POLICY IF EXISTS "Extranet charter: admin write" ON public.extranet_charter_versions;
CREATE POLICY "Extranet charter: admin write" ON public.extranet_charter_versions
  FOR ALL USING (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()))
  WITH CHECK (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()));

DROP POLICY IF EXISTS "Extranet charter accept: read" ON public.extranet_charter_acceptances;
CREATE POLICY "Extranet charter accept: read" ON public.extranet_charter_acceptances
  FOR SELECT USING (
    public.is_org_admin(auth.uid())
    OR public.is_staff(auth.uid())
    OR trainer_id = public.extranet_trainer_id(auth.uid())
  );

DROP POLICY IF EXISTS "Extranet audit: staff" ON public.extranet_audit_log;
CREATE POLICY "Extranet audit: staff" ON public.extranet_audit_log
  FOR SELECT USING (
    public.is_org_admin(auth.uid())
    OR public.is_staff(auth.uid())
    OR trainer_id = public.extranet_trainer_id(auth.uid())
  );

DROP POLICY IF EXISTS "Extranet audit: insert staff" ON public.extranet_audit_log;
CREATE POLICY "Extranet audit: insert staff" ON public.extranet_audit_log
  FOR INSERT WITH CHECK (
    public.is_org_admin(auth.uid())
    OR public.is_staff(auth.uid())
    OR actor_id = auth.uid()
  );

DROP POLICY IF EXISTS "Extranet invites: admin" ON public.extranet_trainer_invitations;
CREATE POLICY "Extranet invites: admin" ON public.extranet_trainer_invitations
  FOR ALL USING (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()))
  WITH CHECK (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()));

DROP POLICY IF EXISTS "Extranet storage: select own or staff" ON storage.objects;
CREATE POLICY "Extranet storage: select own or staff" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'extranet-formateurs'
    AND (
      public.is_org_admin(auth.uid())
      OR public.is_staff(auth.uid())
      OR (storage.foldername(name))[1] = public.extranet_trainer_id(auth.uid())::text
    )
  );

DO $$
DECLARE
  rec record;
BEGIN
  FOR rec IN
    SELECT * FROM (VALUES
      ('extranet_programs', 'Extranet programs: staff all'),
      ('extranet_program_versions', 'Extranet program versions: staff all'),
      ('extranet_trainer_resources', 'Extranet resources: staff all'),
      ('extranet_trainer_program_grants', 'Extranet program grants: staff'),
      ('extranet_trainer_resource_grants', 'Extranet resource grants: staff'),
      ('extranet_missions', 'Extranet missions: staff all'),
      ('extranet_mission_documents', 'Extranet mission docs: staff all'),
      ('extranet_competency_evaluations', 'Extranet comp eval: staff'),
      ('extranet_subcontractor_controls', 'Extranet subcontract: staff'),
      ('extranet_mission_feedbacks', 'Extranet mission fb: staff'),
      ('extranet_quality_actions', 'Extranet quality actions: staff'),
      ('extranet_audit_export_log', 'Extranet audit export log: staff')
    ) AS t(table_name, policy_name)
  LOOP
    IF to_regclass('public.' || rec.table_name) IS NULL THEN
      CONTINUE;
    END IF;
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', rec.policy_name, rec.table_name);
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR ALL USING (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid())) WITH CHECK (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()))',
      rec.policy_name,
      rec.table_name
    );
  END LOOP;
END $$;

DROP POLICY IF EXISTS "Extranet storage: staff write resources" ON storage.objects;
CREATE POLICY "Extranet storage: staff write resources" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'extranet-formateurs'
    AND (public.is_org_admin(auth.uid()) OR public.is_staff(auth.uid()))
    AND (
      (storage.foldername(name))[1] = 'resources'
      OR (storage.foldername(name))[1] = 'mission-orders'
    )
  );

DROP POLICY IF EXISTS "Extranet storage: read resources staff" ON storage.objects;
CREATE POLICY "Extranet storage: read resources staff" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'extranet-formateurs'
    AND (
      public.is_org_admin(auth.uid())
      OR public.is_staff(auth.uid())
      OR (storage.foldername(name))[1] = public.extranet_trainer_id(auth.uid())::text
    )
  );

DO $$
DECLARE
  rec record;
BEGIN
  FOR rec IN
    SELECT * FROM (VALUES
      ('recruitment_candidats', 'Recruitment candidats staff'),
      ('recruitment_candidat_notes', 'Recruitment notes staff'),
      ('recruitment_evaluations', 'Recruitment evaluations staff'),
      ('prospecting_companies', 'prospecting_companies_staff'),
      ('prospecting_emails', 'prospecting_emails_staff'),
      ('prospecting_actions', 'prospecting_actions_staff'),
      ('prospecting_templates', 'prospecting_templates_staff'),
      ('prospecting_campaigns', 'prospecting_campaigns_staff'),
      ('prospecting_campaign_contacts', 'prospecting_campaign_contacts_staff'),
      ('prospecting_directories', 'prospecting_directories_staff'),
      ('prospecting_directory_companies', 'prospecting_directory_companies_staff'),
      ('prospecting_segments', 'prospecting_segments_staff')
    ) AS t(table_name, policy_name)
  LOOP
    IF to_regclass('public.' || rec.table_name) IS NULL THEN
      CONTINUE;
    END IF;
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', rec.policy_name, rec.table_name);
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR ALL USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()))',
      rec.policy_name,
      rec.table_name
    );
  END LOOP;
END $$;

DROP POLICY IF EXISTS "Prospects: delete staff" ON public.prospects;
CREATE POLICY "Prospects: delete staff" ON public.prospects
  FOR DELETE USING (public.is_staff(auth.uid()));

DO $$
BEGIN
  IF to_regclass('public.training_people') IS NOT NULL THEN
    EXECUTE 'DROP POLICY IF EXISTS "training_people_trainer_select" ON public.training_people';
  END IF;
END $$;

DROP POLICY IF EXISTS "Quiz questions: admin" ON public.quiz_questions;
DROP POLICY IF EXISTS "Chat conversations: admin read" ON public.chat_conversations;
DROP POLICY IF EXISTS "Chat messages: admin read" ON public.chat_messages;

DROP FUNCTION IF EXISTS public.is_account_enabled(uuid);
