/**
 * Fil d'Ariane automatique à partir du chemin URL (libellés en français).
 * Libellés catégories en local : ce module est importé côté client, sans `lib/blog.ts`.
 */
export type AutoBreadcrumbCrumb = { name: string; path: string };

const BLOG_CATEGORY_CRUMB_LABELS: Record<string, string> = {
  'devis-chiffrage': 'Devis & chiffrage',
  'appels-offres': "Appels d'offres",
  'financement-opco': 'Financement OPCO',
  'chatgpt-bonnes-pratiques': 'ChatGPT & bonnes pratiques',
  'ia-par-metier': 'IA par métier',
  'rh-recrutement': 'RH & recrutement',
  'productivite-emails': 'Productivité & emails',
  'ia-et-management': 'IA et management',
};

const EXACT: Record<string, string> = {
  '/formations': 'Formations',
  '/contact': 'Contact',
  '/blog': 'Blog',
  '/a-propos': 'À propos',
  '/prendre-rdv': 'Prendre RDV',
  '/claude-ai-btp': 'Claude AI BTP',
  '/financement-constructys-formation-ia-btp': 'Financement Constructys',
  '/outils-ia-btp': 'Outils IA BTP',
  '/diagnostic-ia-btp': 'Diagnostic IA BTP',
  '/checklist-ia-btp': 'Checklist IA BTP',
  '/skills-claude-btp': 'Skills Claude pour le BTP',
  '/skills-chatgpt-btp': 'Skills ChatGPT pour le BTP',
  '/ressources/creer-skill-chatgpt-claude-btp': 'Créer un skill ChatGPT et Claude (BTP)',
  '/formation-ia-intra-entreprise-btp': 'Guide intra-entreprise IA BTP',
  '/formation-ia-rh-responsable-formation-btp': 'Formation IA RH et responsable formation BTP',
  '/simulateur-cout-formation-ia-btp': 'Simulateur de tarif',
  '/simulateur-roi-formation-ia-btp': 'Simulateur ROI',
  '/parcours-metiers': 'Parcours métiers',
  '/communaute-formateurs': 'Communauté formateurs',
  '/ressources/ia-btp': 'Ressources IA BTP',
};

function humanizeSegment(seg: string): string {
  const s = seg.replace(/-/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Retourne les niveaux [Accueil, …] sauf sur la home.
 */
export function autoBreadcrumbFromPathname(pathname: string): AutoBreadcrumbCrumb[] {
  if (!pathname || pathname === '/') return [];

  const items: AutoBreadcrumbCrumb[] = [{ name: 'Accueil', path: '/' }];
  if (pathname === '/diagnostic-ia-btp') {
    items.push({ name: 'Ressources', path: '/ressources' });
    items.push({ name: 'Diagnostic IA BTP', path: '/diagnostic-ia-btp' });
    return items;
  }
  const parts = pathname.split('/').filter(Boolean);

  let acc = '';
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i];

    if (seg === 'page' && parts[i + 1] && /^\d+$/.test(parts[i + 1])) {
      acc += `/page/${parts[i + 1]}`;
      items.push({ name: `Page ${parts[i + 1]}`, path: acc });
      i += 1;
      continue;
    }

    if (seg === 'categorie' && parts[i + 1]) {
      acc += `/categorie/${parts[i + 1]}`;
      const categoryLabel =
        BLOG_CATEGORY_CRUMB_LABELS[parts[i + 1]] ?? humanizeSegment(parts[i + 1]);
      items.push({ name: `Catégorie : ${categoryLabel}`, path: acc });
      i += 1;
      continue;
    }

    acc += `/${seg}`;

    if (EXACT[acc]) {
      items.push({ name: EXACT[acc], path: acc });
      continue;
    }

    if (parts[0] === 'blog' && i >= 1 && !['page', 'categorie'].includes(parts[1] ?? '')) {
      items.push({ name: 'Article', path: acc });
      continue;
    }

    items.push({ name: humanizeSegment(seg), path: acc });
  }

  return items;
}
