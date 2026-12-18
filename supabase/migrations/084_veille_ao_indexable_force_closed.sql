-- Option A SEO : forcer indexable=false dès qu’un avis est clôturé ou attribué.
-- Aligne la fonction SQL sur lib/ao/normalize.ts (nature_avis + computeIndexable).
-- One-shot : corrige les lignes déjà en base avec indexable=true à tort.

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
      WHEN nature_avis = 'attribution' THEN 'attribue'
      -- Ne jamais rétrograder une attribution déjà reconnue (import BOAMP/TED).
      WHEN statut = 'attribue' THEN 'attribue'
      WHEN titulaire IS NOT NULL AND length(trim(titulaire)) > 0 THEN 'attribue'
      WHEN resume IS NOT NULL AND (
        resume ILIKE '%marché attribué%'
        OR resume ILIKE '%marche attribue%'
      ) THEN 'attribue'
      -- Natures non éligibles à une consultation ouverte.
      WHEN nature_avis IN ('annulation', 'preinformation') THEN 'cloture'
      WHEN date_limite IS NOT NULL AND date_limite < now() THEN 'cloture'
      WHEN date_limite IS NULL
        AND date_publication IS NOT NULL
        AND date_publication < (CURRENT_DATE - INTERVAL '90 days') THEN 'cloture'
      ELSE 'en_cours'
    END,
    -- Indexable UNIQUEMENT si statut calculé = en_cours + IDF + résumé.
    -- Clôturé / attribué → false explicite (pas de dépendance implicite).
    indexable = CASE
      WHEN (
        CASE
          WHEN source = 'decp' THEN 'attribue'
          WHEN nature_avis = 'attribution' THEN 'attribue'
          WHEN statut = 'attribue' THEN 'attribue'
          WHEN titulaire IS NOT NULL AND length(trim(titulaire)) > 0 THEN 'attribue'
          WHEN resume IS NOT NULL AND (
            resume ILIKE '%marché attribué%'
            OR resume ILIKE '%marche attribue%'
          ) THEN 'attribue'
          WHEN nature_avis IN ('annulation', 'preinformation') THEN 'cloture'
          WHEN date_limite IS NOT NULL AND date_limite < now() THEN 'cloture'
          WHEN date_limite IS NULL
            AND date_publication IS NOT NULL
            AND date_publication < (CURRENT_DATE - INTERVAL '90 days') THEN 'cloture'
          ELSE 'en_cours'
        END
      ) IN ('cloture', 'attribue') THEN false
      WHEN departement IS NULL THEN false
      WHEN departement NOT IN ('75', '77', '78', '91', '92', '93', '94', '95') THEN false
      WHEN resume IS NULL OR length(trim(resume)) = 0 THEN false
      ELSE true
    END,
    maj_le = now()
  WHERE id IS NOT NULL;

  GET DIAGNOSTICS updated_count = ROW_COUNT;
  RETURN updated_count;
END;
$$;

REVOKE ALL ON FUNCTION veille_ao.recalculer_statuts() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION veille_ao.recalculer_statuts() TO service_role;

-- Filet one-shot : lignes périmées encore marquées indexables.
UPDATE veille_ao.avis
SET
  indexable = false,
  maj_le = now()
WHERE indexable = true
  AND statut IN ('cloture', 'attribue');
