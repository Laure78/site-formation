-- Ajoute le diagnostic IA BTP au catalogue « Mes outils IA ».
insert into public.mes_outils_ia (
  id, name, category, description, url, image_src, image_alt, icon,
  features, secondary_links, sort_order, is_active, cta_label
) values
(
  'diagnostic-ia-btp',
  'Diagnostic IA BTP',
  'Diagnostic',
  'Neuf questions pour identifier les tâches à fort potentiel : devis, DCE, chantier, administratif et appels d’offres.',
  'https://www.laureolivie.fr/diagnostic-ia-btp',
  '/images/mes-outils-ia/apercu-diagnostic-ia-btp.webp',
  'Diagnostic IA BTP : questionnaire pour identifier les tâches prioritaires',
  'scan-text',
  '["Neuf questions métier","Tâches prioritaires","Parcours de formation adapté","Gratuit, sans e-mail obligatoire"]'::jsonb,
  '[]'::jsonb,
  5,
  true,
  'Ouvrir le diagnostic'
)
on conflict (id) do nothing;
