-- Additive : nature d'avis, département acheteur distinct, journal de sync.
-- Aucune destruction de données. Appliquer via scripts/apply-veille-ao-migration.mjs.

ALTER TABLE veille_ao.avis
  ADD COLUMN IF NOT EXISTS nature_avis text,
  ADD COLUMN IF NOT EXISTS departement_acheteur text;

COMMENT ON COLUMN veille_ao.avis.nature_avis IS
  'Nature estimée OFC : consultation | attribution | preinformation | rectificatif | annulation | modification | autre. Pas une taxonomie officielle.';
COMMENT ON COLUMN veille_ao.avis.departement_acheteur IS
  'Département du siège acheteur lorsqu''il diffère du lieu d''exécution ; NULL si inconnu.';

-- Contrainte souple (pas de CHECK strict pour tolérer imports anciens).
CREATE INDEX IF NOT EXISTS idx_veille_ao_avis_nature ON veille_ao.avis (nature_avis);
CREATE INDEX IF NOT EXISTS idx_veille_ao_avis_dept_acheteur ON veille_ao.avis (departement_acheteur);

CREATE TABLE IF NOT EXISTS veille_ao.sync_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source text NOT NULL CHECK (source IN ('boamp', 'ted', 'decp', 'all')),
  started_at timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz,
  status text NOT NULL CHECK (status IN ('running', 'success', 'partial', 'failed')),
  fetched integer,
  kept integer,
  errors integer,
  detail text,
  UNIQUE (id)
);

CREATE INDEX IF NOT EXISTS idx_veille_ao_sync_runs_source_started
  ON veille_ao.sync_runs (source, started_at DESC);

COMMENT ON TABLE veille_ao.sync_runs IS
  'Journal des imports AO. Un run partial ne doit pas être présenté comme succès complet.';

GRANT SELECT, INSERT, UPDATE, DELETE ON veille_ao.sync_runs TO service_role;
