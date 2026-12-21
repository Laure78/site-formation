-- Retour arrière 093 : retire hash et expiration. Les jetons en clair restent.

DROP INDEX IF EXISTS public.idx_tps_access_token_hash;

DO $$
BEGIN
  IF to_regclass('public.training_participant_satisfaction') IS NULL THEN
    RETURN;
  END IF;

  ALTER TABLE public.training_participant_satisfaction
    DROP COLUMN IF EXISTS access_token_hash,
    DROP COLUMN IF EXISTS access_token_expires_at;
END $$;
