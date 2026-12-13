-- Débloque recalculer_statuts : WHERE obligatoire + indexable jamais NULL.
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
      WHEN date_limite IS NOT NULL AND date_limite < now() THEN 'cloture'
      WHEN date_limite IS NULL
        AND date_publication IS NOT NULL
        AND date_publication < (CURRENT_DATE - INTERVAL '90 days') THEN 'cloture'
      ELSE 'en_cours'
    END,
    indexable = COALESCE(
      (
        CASE
          WHEN source = 'decp' THEN 'attribue'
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
