-- ============================================================
-- Plateforme privée « Mes outils IA » — catalogue propriétaire
-- RLS activée, aucune policy anon/authenticated : accès service role uniquement.
-- ============================================================

create table if not exists public.mes_outils_ia (
  id text primary key,
  name text not null,
  category text not null default '',
  description text not null default '',
  url text not null,
  image_src text not null default '',
  image_alt text not null default '',
  icon text not null default 'layout-grid',
  features jsonb not null default '[]'::jsonb,
  secondary_links jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  cta_label text not null default 'Ouvrir',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_mes_outils_ia_sort
  on public.mes_outils_ia (is_active, sort_order, name);

alter table public.mes_outils_ia enable row level security;

revoke all on table public.mes_outils_ia from anon, authenticated;
grant all on table public.mes_outils_ia to service_role;

insert into public.mes_outils_ia (
  id, name, category, description, url, image_src, image_alt, icon,
  features, secondary_links, sort_order, is_active, cta_label
) values
(
  'appels-offres-btp',
  'Moteur de recherche AO BTP',
  'Marchés publics',
  'Identifiez les marchés publics de travaux et de maîtrise d’œuvre adaptés à votre activité.',
  'https://www.laureolivie.fr/appels-offres',
  '/images/mes-outils-ia/apercu-appels-offres.webp',
  'Moteur de recherche des appels d’offres BTP, filtres et consultations ouvertes',
  'search',
  '["Recherche par mots-clés","Filtres géographiques","Consultations ouvertes","Sources BOAMP, TED et DECP"]'::jsonb,
  '[]'::jsonb,
  10,
  true,
  'Explorer les marchés'
),
(
  'plateforme-formation',
  'Plateforme de formation IA BTP',
  'Formation professionnelle',
  'Centralisez les parcours pédagogiques, les supports et les exercices pratiques.',
  'https://www.laureolivie.fr/auth/connexion?portal=apprenant&next=%2Fespace-apprenant',
  '/images/mes-outils-ia/apercu-plateforme-formation.webp',
  'Connexion à la plateforme de formation IA BTP, espace apprenant',
  'graduation-cap',
  '["Espace apprenant","Espace formateur","Supports pédagogiques","Exercices pratiques","Suivi des formations"]'::jsonb,
  '[{"label":"Connexion formateur","href":"https://www.laureolivie.fr/espace-formateurs/connexion"},{"label":"Connexion administrateur","href":"https://www.laureolivie.fr/acces-admin"}]'::jsonb,
  20,
  true,
  'Accéder à la plateforme'
),
(
  'applications-metier-btp',
  'Applications de gestion BTP',
  'Applications développées avec l’IA',
  'Découvrez des applications métier adaptées aux besoins quotidiens des entreprises du bâtiment.',
  'https://app.laureolivie.fr/',
  '/images/mes-outils-ia/apercu-applications-btp.webp',
  'Applications de gestion BTP : relevé d’heures, planning, devis et documents',
  'layout-grid',
  '["Relevé d’heures","Planning de chantier","Création de devis","Analyse de documents"]'::jsonb,
  '[]'::jsonb,
  30,
  true,
  'Tester les applications'
)
on conflict (id) do nothing;
