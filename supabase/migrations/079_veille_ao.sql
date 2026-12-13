-- Schéma isolé : veille appels d'offres (ne touche pas au LMS / public existant).
-- Sources : BOAMP (DILA), TED (UE), DECP (data.gouv.fr).

CREATE SCHEMA IF NOT EXISTS veille_ao;

CREATE TABLE IF NOT EXISTS veille_ao.avis (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source text NOT NULL CHECK (source IN ('boamp', 'ted', 'decp')),
  id_source text NOT NULL,
  titre text NOT NULL,
  resume text,
  acheteur text,
  cpv_principal text,
  famille text CHECK (famille IS NULL OR famille IN ('travaux', 'archi_inge')),
  departement text,
  region text,
  date_publication date,
  date_limite timestamptz,
  statut text NOT NULL CHECK (statut IN ('en_cours', 'cloture', 'attribue')),
  titulaire text,
  montant_ht numeric,
  duree_mois integer,
  lien_officiel text,
  indexable boolean NOT NULL DEFAULT false,
  maj_le timestamptz NOT NULL DEFAULT now(),
  UNIQUE (source, id_source)
);

CREATE INDEX IF NOT EXISTS idx_veille_ao_avis_famille ON veille_ao.avis (famille);
CREATE INDEX IF NOT EXISTS idx_veille_ao_avis_departement ON veille_ao.avis (departement);
CREATE INDEX IF NOT EXISTS idx_veille_ao_avis_statut ON veille_ao.avis (statut);
CREATE INDEX IF NOT EXISTS idx_veille_ao_avis_date_limite ON veille_ao.avis (date_limite);
CREATE INDEX IF NOT EXISTS idx_veille_ao_avis_indexable ON veille_ao.avis (indexable) WHERE indexable = true;
CREATE INDEX IF NOT EXISTS idx_veille_ao_avis_publication ON veille_ao.avis (date_publication DESC);

COMMENT ON TABLE veille_ao.avis IS
  'Veille AO travaux (CPV 45) et architecture-ingénierie (CPV 71). Résumés courts uniquement — pas de copie intégrale des avis.';
COMMENT ON COLUMN veille_ao.avis.indexable IS
  'true seulement si statut=en_cours ET département IDF ET resume non vide.';
COMMENT ON COLUMN veille_ao.avis.titulaire IS
  'Nom du titulaire si personne morale uniquement ; personne physique → NULL.';

-- Lecture serveur (service role / rôles postgres). Pas d’accès anon public direct.
GRANT USAGE ON SCHEMA veille_ao TO postgres, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA veille_ao TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA veille_ao
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO service_role;

-- Recalcul quotidien du statut + indexable (à appeler depuis le job d’import).
-- WHERE id IS NOT NULL : requis par le garde-fou Supabase (pas d’UPDATE sans WHERE).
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
