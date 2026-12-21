-- ============================================================
-- Lot 2 : traçabilité d’envoi des invitations
-- Date préparation : 2026-12-21
--
-- ⚠️ NE PAS APPLIQUER EN PRODUCTION sans validation Laure.
-- Le code lot 2 fonctionne avec le schéma actuel (071 + 033/066).
-- Cette migration prépare les colonnes de suivi ; elle n’est pas requise
-- pour inviter / activer.
-- Rollback : 086_invitations_envoi_trace.rollback.sql
-- ============================================================

ALTER TABLE public.invitations
  ADD COLUMN IF NOT EXISTS delivery_status text NOT NULL DEFAULT 'prepared',
  ADD COLUMN IF NOT EXISTS last_send_error text,
  ADD COLUMN IF NOT EXISTS is_express boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS session_id uuid;

ALTER TABLE public.extranet_trainer_invitations
  ADD COLUMN IF NOT EXISTS sent_count integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS last_sent_at timestamptz,
  ADD COLUMN IF NOT EXISTS delivery_status text NOT NULL DEFAULT 'prepared',
  ADD COLUMN IF NOT EXISTS last_send_error text;

CREATE TABLE IF NOT EXISTS public.org_email_sends (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_kind text NOT NULL CHECK (invitation_kind IN ('apprenant', 'formateur')),
  invitation_id uuid NOT NULL,
  recipient_email_masked text NOT NULL,
  mode text NOT NULL CHECK (mode IN ('simulate', 'live')),
  provider_accepted boolean NOT NULL DEFAULT false,
  provider_id text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_org_email_sends_invitation
  ON public.org_email_sends (invitation_kind, invitation_id, created_at DESC);

ALTER TABLE public.org_email_sends ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Org email sends: admin" ON public.org_email_sends;
CREATE POLICY "Org email sends: admin" ON public.org_email_sends
  FOR ALL USING (public.is_org_admin(auth.uid()))
  WITH CHECK (public.is_org_admin(auth.uid()));

CREATE INDEX IF NOT EXISTS idx_invitations_created_at
  ON public.invitations (created_at DESC);
