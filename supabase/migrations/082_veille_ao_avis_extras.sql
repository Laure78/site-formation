-- Champs optionnels fiche avis (affichés seulement s'ils sont renseignés).
ALTER TABLE veille_ao.avis
  ADD COLUMN IF NOT EXISTS type_procedure text,
  ADD COLUMN IF NOT EXISTS nombre_lots integer,
  ADD COLUMN IF NOT EXISTS lieu_execution text;

COMMENT ON COLUMN veille_ao.avis.type_procedure IS
  'Type de procédure (libellé FR) issu de la source ; NULL si non fourni.';
COMMENT ON COLUMN veille_ao.avis.nombre_lots IS
  'Nombre de lots ; NULL si non fourni.';
COMMENT ON COLUMN veille_ao.avis.lieu_execution IS
  'Lieu d''exécution textuel (ville / libellé source) ; NULL si non fourni.';
