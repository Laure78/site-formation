-- ============================================================
-- Audit sécurité 2026-12-21 : durcissement additif
--
-- ⚠️ NE PAS APPLIQUER EN PRODUCTION sans validation Laure.
-- Appliquer d’abord sur une base de staging, APRÈS 084 et 085.
-- Rollback : supabase/migrations/087_security_hardening.rollback.sql
-- ============================================================

-- Helpers messagerie : search_path figé (SECURITY DEFINER)
ALTER FUNCTION public.is_conversation_participant(uuid, uuid) SET search_path = public;
ALTER FUNCTION public.can_access_course_conversation(uuid, uuid) SET search_path = public;
ALTER FUNCTION public.can_access_course(uuid, uuid) SET search_path = public;

-- handle_new_user : search_path (idempotent si 084 déjà appliquée)
ALTER FUNCTION public.handle_new_user() SET search_path = public;

-- is_staff : pas d’EXECUTE anon (idempotent si 084 déjà appliquée)
REVOKE EXECUTE ON FUNCTION public.is_staff(uuid) FROM anon;

-- Réponses de quiz : aucun accès client (scoring via service role)
DO $$
BEGIN
  IF to_regclass('public.quiz_questions') IS NOT NULL THEN
    REVOKE ALL ON TABLE public.quiz_questions FROM anon, authenticated;
  END IF;
END $$;

-- Journal extranet : lecture / insert seulement (pas d’UPDATE ni DELETE client)
DO $$
BEGIN
  IF to_regclass('public.extranet_audit_log') IS NOT NULL THEN
    DROP POLICY IF EXISTS "Extranet audit: no update" ON public.extranet_audit_log;
    DROP POLICY IF EXISTS "Extranet audit: no delete" ON public.extranet_audit_log;
    -- Aucune policy UPDATE/DELETE : RLS refuse par défaut.
    REVOKE UPDATE, DELETE ON TABLE public.extranet_audit_log FROM anon, authenticated;
  END IF;
END $$;

-- Invitations : l’ancienne RPC jeton en clair reste inerte (033) ; retirer l’EXECUTE anon
REVOKE EXECUTE ON FUNCTION public.get_invitation_by_token(text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.get_invitation_by_token(text) FROM authenticated;
