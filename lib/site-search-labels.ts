export type SiteSearchKind =
  | 'tuto'
  | 'guide'
  | 'formation'
  | 'article'
  | 'page'
  | 'parcours'
  | 'evenement'
  | 'formateur'
  | 'cas-client'
  | 'financement'
  | 'outil'
  | 'demo';

export type SiteSearchScope = 'all' | 'ressources';

const KIND_LABEL: Record<SiteSearchKind, string> = {
  tuto: 'Ressource',
  guide: 'Ressource',
  formation: 'Formation',
  article: 'Article',
  page: 'Page',
  parcours: 'Page métier',
  evenement: 'Événement',
  formateur: 'Formateur',
  'cas-client': 'Cas client',
  financement: 'Financement',
  outil: 'Outil',
  demo: 'Démo interactive',
};

export function siteSearchKindLabel(kind: SiteSearchKind): string {
  return KIND_LABEL[kind];
}
