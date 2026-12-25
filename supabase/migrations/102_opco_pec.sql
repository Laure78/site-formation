-- Référentiel PEC OPCO : règles, historique, réglages, veille.
-- Accès public : aucun. Lecture/écriture via service_role côté serveur admin.

CREATE TABLE IF NOT EXISTS public.opco_pec_regles (
  id text PRIMARY KEY,
  payload jsonb NOT NULL,
  statut text NOT NULL CHECK (statut IN ('brouillon', 'a_confirmer', 'validee', 'expiree')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by text
);

CREATE TABLE IF NOT EXISTS public.opco_pec_historique (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  regle_id text NOT NULL,
  payload jsonb NOT NULL,
  statut text NOT NULL,
  action text NOT NULL,
  auteur text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_opco_pec_historique_regle
  ON public.opco_pec_historique (regle_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.opco_pec_reglages (
  id text PRIMARY KEY DEFAULT 'default',
  ofc_subrogation_fse boolean NOT NULL DEFAULT false,
  atlas_2026_valide boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by text
);

INSERT INTO public.opco_pec_reglages (id)
VALUES ('default')
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.opco_pec_veille_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_url text NOT NULL,
  content_hash text NOT NULL,
  checked_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_opco_pec_veille_url
  ON public.opco_pec_veille_snapshots (source_url, checked_at DESC);

CREATE TABLE IF NOT EXISTS public.opco_pec_alertes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_url text NOT NULL,
  message text NOT NULL,
  brouillon_regle_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  traitee boolean NOT NULL DEFAULT false
);

ALTER TABLE public.opco_pec_regles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opco_pec_historique ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opco_pec_reglages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opco_pec_veille_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opco_pec_alertes ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.opco_pec_regles FROM anon, authenticated;
REVOKE ALL ON public.opco_pec_historique FROM anon, authenticated;
REVOKE ALL ON public.opco_pec_reglages FROM anon, authenticated;
REVOKE ALL ON public.opco_pec_veille_snapshots FROM anon, authenticated;
REVOKE ALL ON public.opco_pec_alertes FROM anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.opco_pec_regles TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.opco_pec_historique TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.opco_pec_reglages TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.opco_pec_veille_snapshots TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.opco_pec_alertes TO service_role;
