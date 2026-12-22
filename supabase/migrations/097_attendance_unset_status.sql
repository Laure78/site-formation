-- Présence non renseignée à la création d’une feuille.
-- Une présence n’est pas une signature. Aucune ligne n’est créée comme « présent » par défaut.
-- Additive, compatible avec les lignes déjà saisies (present / absent / partiel).

ALTER TABLE public.training_attendance_rows
  DROP CONSTRAINT IF EXISTS training_attendance_rows_status_check;

ALTER TABLE public.training_attendance_rows
  ADD CONSTRAINT training_attendance_rows_status_check
  CHECK (status IN ('a_renseigner', 'present', 'absent', 'partiel'));

ALTER TABLE public.training_attendance_rows
  ALTER COLUMN status SET DEFAULT 'a_renseigner';

COMMENT ON COLUMN public.training_attendance_rows.status IS
  'a_renseigner = non saisi ; present/absent/partiel = saisie humaine. Ne vaut pas signature.';
