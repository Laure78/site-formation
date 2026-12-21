-- Retour arrière 087_security_hardening.sql
-- Ne restaure pas un état moins sûr sans décision explicite.
-- Les search_path restent public (plus sûr). On rétablit seulement les GRANT d’avant 087
-- s’ils existaient dans les migrations antérieures documentées.

GRANT EXECUTE ON FUNCTION public.get_invitation_by_token(text) TO anon;
GRANT EXECUTE ON FUNCTION public.get_invitation_by_token(text) TO authenticated;

DO $$
BEGIN
  IF to_regclass('public.extranet_audit_log') IS NOT NULL THEN
    GRANT UPDATE, DELETE ON TABLE public.extranet_audit_log TO authenticated;
  END IF;
END $$;

-- quiz_questions : 084 avait déjà REVOKE ; ne pas ré-ouvrir ici.
-- is_staff : 084 avait déjà REVOKE anon ; ne pas ré-accorder ici.
