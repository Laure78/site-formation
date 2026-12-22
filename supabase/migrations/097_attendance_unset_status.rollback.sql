-- Retour arrière 097 : rétablit les trois statuts d’origine.
-- Les lignes encore « a_renseigner » passent à « absent » pour respecter l’ancien CHECK
-- (choix conservateur : ne pas inventer une présence).

UPDATE public.training_attendance_rows
SET status = 'absent'
WHERE status = 'a_renseigner';

ALTER TABLE public.training_attendance_rows
  DROP CONSTRAINT IF EXISTS training_attendance_rows_status_check;

ALTER TABLE public.training_attendance_rows
  ADD CONSTRAINT training_attendance_rows_status_check
  CHECK (status IN ('present', 'absent', 'partiel'));

ALTER TABLE public.training_attendance_rows
  ALTER COLUMN status SET DEFAULT 'present';
