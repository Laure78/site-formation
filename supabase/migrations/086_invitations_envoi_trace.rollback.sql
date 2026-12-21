-- Retour arrière 086 — ne pas exécuter en production sans validation.

DROP POLICY IF EXISTS "Org email sends: admin" ON public.org_email_sends;
DROP TABLE IF EXISTS public.org_email_sends;

ALTER TABLE public.extranet_trainer_invitations
  DROP COLUMN IF EXISTS sent_count,
  DROP COLUMN IF EXISTS last_sent_at,
  DROP COLUMN IF EXISTS delivery_status,
  DROP COLUMN IF EXISTS last_send_error;

ALTER TABLE public.invitations
  DROP COLUMN IF EXISTS delivery_status,
  DROP COLUMN IF EXISTS last_send_error,
  DROP COLUMN IF EXISTS is_express,
  DROP COLUMN IF EXISTS session_id;

DROP INDEX IF EXISTS public.idx_invitations_created_at;
