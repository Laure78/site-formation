-- ============================================================
-- SEC-M5 : hasher les jetons satisfaction + expiration
--
-- ⚠️ NE PAS APPLIQUER EN PRODUCTION sans validation Laure.
-- Appliquer d’abord sur une base de staging.
-- Rollback : supabase/migrations/093_satisfaction_token_hash.rollback.sql
--
-- Le jeton en clair est conservé pour les liens admin déjà copiés.
-- Le code applicatif cherche le hash d’abord, puis le clair.
-- ============================================================

DO $$
BEGIN
  IF to_regclass('public.training_participant_satisfaction') IS NULL THEN
    RETURN;
  END IF;

  ALTER TABLE public.training_participant_satisfaction
    ADD COLUMN IF NOT EXISTS access_token_hash text,
    ADD COLUMN IF NOT EXISTS access_token_expires_at timestamptz;

  UPDATE public.training_participant_satisfaction
  SET
    access_token_hash = encode(digest(access_token::text, 'sha256'), 'hex'),
    access_token_expires_at = COALESCE(
      access_token_expires_at,
      COALESCE(questionnaire_first_sent_at, created_at) + interval '90 days'
    )
  WHERE access_token_hash IS NULL;

  CREATE UNIQUE INDEX IF NOT EXISTS idx_tps_access_token_hash
    ON public.training_participant_satisfaction (access_token_hash)
    WHERE access_token_hash IS NOT NULL;
END $$;
