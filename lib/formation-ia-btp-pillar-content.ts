import { LINKS } from '@/lib/internal-links';
import { FORMATION_IA_BTP_DEPT_LANDING_PATHS } from '@/lib/formation-ia-btp-departements-config';
import { SECONDARY_SERVICE_AREAS } from '@/lib/service-areas';

/** Page pilier SEO — `/formation-ia-btp` (formation IA pour le BTP / formation IA bâtiment). */
export const FORMATION_IA_BTP_PILLAR_PATH = '/formation-ia-btp' as const;

/** Title SEO ≤ 65 car. (format projet). Évite la juxtaposition « IA BTP » (nom d’entreprise). */
export const FORMATION_IA_BTP_PILLAR_TITLE =
  'Formation IA pour le BTP : IA bâtiment | Laure Olivié';

/** Meta description ~155–160 car. — contient « formation IA pour le BTP ». */
export const FORMATION_IA_BTP_PILLAR_DESCRIPTION =
  'Formation IA pour le BTP et formation IA bâtiment : Claude et ChatGPT sur devis, DCE et chantier. Présentiel IDF, Qualiopi. Financement OPCO selon éligibilité.';

export const FORMATION_IA_BTP_PILLAR_H1 =
  'Formation IA pour le BTP : maîtriser l’intelligence artificielle dans le bâtiment';

/** Bloc GEO « En bref » — 40–80 mots, citable sans le reste de la page. */
export const FORMATION_IA_BTP_PILLAR_EN_BREF =
  "Une formation IA pour le BTP apprend aux professionnels du bâtiment et de la construction à utiliser Claude ou ChatGPT sur leurs tâches métier : analyse de DCE, mémoires techniques, devis, comptes rendus et courriers. Laure Olivié, organisme de formation IA BTP certifié Qualiopi (OFC Création d'Entreprise), dispense ces sessions en présentiel en Île-de-France — validation humaine obligatoire.";

export const FORMATION_IA_BTP_DEFINITION =
  'Une formation IA pour le BTP (aussi appelée formation IA bâtiment) est une session professionnelle en présentiel, certifiée Qualiopi, où les équipes du bâtiment et des travaux publics apprennent à utiliser Claude AI (outil principal) et ChatGPT (usages administratifs et comparaison) sur leurs documents réels : devis, DCE, CCTP, CCAP, comptes rendus de chantier et courriers. L’objectif est un gain de temps mesurable sur l’administratif, avec relecture humaine et validation terrain — jamais une promesse de financement garanti.';

export const FORMATION_IA_BTP_A_RETENIR = [
  'Qui : Laure Olivié — organisme de formation IA pour le BTP (Qualiopi, OFC Création d’Entreprise) · fondatrice et formatrice principale.',
  'Quoi : formations pratiques Claude / ChatGPT sur documents métier du BTP.',
  'Pour qui : dirigeants de TPE et PME du bâtiment, conducteurs de travaux, chargés d’affaires, fonctions support.',
  'Où : présentiel — inter et intra en Île-de-France ; intra sur demande à Bordeaux, Lyon, Nantes et Rennes.',
  'Cas d’usage : devis, appels d’offres (DCE/CCTP/CCAP), mémoire technique, CR chantier.',
] as const;

export const FORMATION_IA_BTP_METIERS = [
  { href: LINKS.formationConducteurTravaux, label: 'Conducteur de travaux' },
  { href: LINKS.formationChargeAffairesBtp, label: "Chargé d'affaires" },
  { href: LINKS.formationIaDirigeantBtp, label: 'Dirigeant de PME BTP' },
  { href: LINKS.formationIaDirigeantPmeBtp, label: 'PME du bâtiment et des travaux publics' },
  { href: LINKS.formationIaAssistanteBtp, label: 'Assistant(e) administratif(ve)' },
] as const;

const DEPT_LABELS: Record<string, string> = {
  '/formation-ia-btp-paris': 'Paris (75)',
  '/formation-ia-btp-seine-et-marne-77': 'Seine-et-Marne (77)',
  '/formation-ia-btp-yvelines-78': 'Yvelines (78)',
  '/formation-ia-btp-essonne-91': 'Essonne (91)',
  '/formation-ia-btp-hauts-de-seine-92': 'Hauts-de-Seine (92)',
  '/formation-ia-btp-seine-saint-denis-93': 'Seine-Saint-Denis (93)',
  '/formation-ia-btp-val-de-marne-94': 'Val-de-Marne (94)',
  '/formation-ia-btp-val-doise-95': "Val-d'Oise (95)",
};

export const FORMATION_IA_BTP_GEO_LINKS = [
  {
    href: LINKS.formationIleDeFrance,
    label: 'Formation IA pour le BTP — Île-de-France (pilier géo)',
  },
  ...SECONDARY_SERVICE_AREAS.map((z) => ({
    href: z.path,
    label: `Formation IA BTP ${z.villePrincipale}`,
  })),
  ...FORMATION_IA_BTP_DEPT_LANDING_PATHS.map((path) => ({
    href: path === '/formation-ia-btp-paris' ? LINKS.formationIaParis : path,
    label: DEPT_LABELS[path] ?? path,
  })),
];
