-- Préserve les avis d'attribution BOAMP/TED (et DECP).
-- Avant : recalculer_statuts() réécrivait tout en en_cours/cloture sauf source=decp,
-- ce qui vidait le filtre « Avis d'attribution » après chaque import.
CREATE OR REPLACE FUNCTION veille_ao.recalculer_statuts()
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = veille_ao, public
AS $$
DECLARE
  updated_count integer;
BEGIN
  UPDATE veille_ao.avis
  SET
    statut = CASE
      WHEN source = 'decp' THEN 'attribue'
      -- Ne jamais rétrograder une attribution déjà reconnue (import BOAMP/TED).
      WHEN statut = 'attribue' THEN 'attribue'
      WHEN titulaire IS NOT NULL AND length(trim(titulaire)) > 0 THEN 'attribue'
      WHEN resume IS NOT NULL AND (
        resume ILIKE '%marché attribué%'
        OR resume ILIKE '%marche attribue%'
      ) THEN 'attribue'
      WHEN date_limite IS NOT NULL AND date_limite < now() THEN 'cloture'
      WHEN date_limite IS NULL
        AND date_publication IS NOT NULL
        AND date_publication < (CURRENT_DATE - INTERVAL '90 days') THEN 'cloture'
      ELSE 'en_cours'
    END,
    -- Même logique que la colonne statut (ne pas référencer la nouvelle valeur).
    indexable = COALESCE(
      (
        CASE
          WHEN source = 'decp' THEN 'attribue'
          WHEN statut = 'attribue' THEN 'attribue'
          WHEN titulaire IS NOT NULL AND length(trim(titulaire)) > 0 THEN 'attribue'
          WHEN resume IS NOT NULL AND (
            resume ILIKE '%marché attribué%'
            OR resume ILIKE '%marche attribue%'
          ) THEN 'attribue'
          WHEN date_limite IS NOT NULL AND date_limite < now() THEN 'cloture'
          WHEN date_limite IS NULL
            AND date_publication IS NOT NULL
            AND date_publication < (CURRENT_DATE - INTERVAL '90 days') THEN 'cloture'
          ELSE 'en_cours'
        END
      ) = 'en_cours'
      AND departement IS NOT NULL
      AND departement IN ('75', '77', '78', '91', '92', '93', '94', '95')
      AND resume IS NOT NULL
      AND length(trim(resume)) > 0,
      false
    ),
    maj_le = now()
  WHERE id IS NOT NULL;

  GET DIAGNOSTICS updated_count = ROW_COUNT;
  RETURN updated_count;
END;
$$;

REVOKE ALL ON FUNCTION veille_ao.recalculer_statuts() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION veille_ao.recalculer_statuts() TO service_role;
