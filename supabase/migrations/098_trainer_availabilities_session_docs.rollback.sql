-- Retour arrière 098. Ne supprime pas les fichiers déjà déposés dans le bucket
-- (à vider manuellement si besoin). La table de disponibilités est retirée.

DROP POLICY IF EXISTS "Trainer availabilities: self" ON public.extranet_trainer_availabilities;
DROP POLICY IF EXISTS "Trainer availabilities: admin" ON public.extranet_trainer_availabilities;
DROP TABLE IF EXISTS public.extranet_trainer_availabilities;

UPDATE public.training_trainer_reports
SET status = 'brouillon'
WHERE status = 'transmis';

ALTER TABLE public.training_trainer_reports
  DROP CONSTRAINT IF EXISTS training_trainer_reports_status_check;

ALTER TABLE public.training_trainer_reports
  ADD CONSTRAINT training_trainer_reports_status_check
  CHECK (status IN ('brouillon', 'valide'));
