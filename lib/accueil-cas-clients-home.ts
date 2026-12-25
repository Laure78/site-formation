/**
 * Sélection d’accueil — cas clients réellement documentés, anonymisés.
 * Les usages après formation ne sont pas tous mesurés : le titre d’accueil
 * s’aligne sur les cas travaillés en formation, sans gain de temps présenté
 * comme résultat mesuré.
 */
import { casClientPath, getCasClientBySlug, type CasClientFiche } from '@/lib/cas-clients';
import { PHOTOS } from '@/lib/photos';

export const ACCUEIL_CAS_CLIENTS_TITLE =
  'Des cas concrets travaillés avec les professionnels du BTP' as const;

export const ACCUEIL_CAS_CLIENTS_LEAD =
  'Découvrez les applications métiers abordées lors de nos interventions auprès des entreprises du bâtiment, des travaux publics et de la maîtrise d’œuvre.' as const;

export type AccueilCasClientCarte = {
  slug: string;
  href: string;
  secteur: string;
  zone: string;
  problematique: string;
  applications: readonly string[];
  livrables: readonly string[];
  photo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

const SELECTION: readonly {
  slug: string;
  secteur: string;
  zone: string;
  applications: readonly string[];
}[] = [
  {
    slug: 'ia-fonctions-support-etancheite',
    secteur: 'Entreprise d’étanchéité',
    zone: 'Seine-et-Marne (77)',
    applications: [
      'Relances clients et courriers administratifs',
      'Suivi des visas de la maîtrise d’œuvre',
      'Charte de confidentialité et assistants par poste',
    ],
  },
  {
    slug: 'ia-maitrise-oeuvre-tce-agencement',
    secteur: 'Maîtrise d’œuvre TCE et agencement',
    zone: 'Paris (75)',
    applications: [
      'Préparation des CCTP par lot',
      'Mise en forme des comptes rendus de chantier',
      'Suivi DOE et OPR',
    ],
  },
  {
    slug: 'ia-entreprise-maconnerie-essonne',
    secteur: 'Gros œuvre, maçonnerie et ravalement',
    zone: 'Essonne (91)',
    applications: [
      'Harmonisation des écrits clients et MOA',
      'Analyse des pièces écrites d’un dossier de consultation',
      'Trames PPSPS, DOE et fiches qualité',
    ],
  },
  {
    slug: 'ia-administratif-chantier-essonne',
    secteur: 'Conduite de travaux et administratif de chantier',
    zone: 'Essonne (91)',
    applications: [
      'Comptes rendus, courriers et PV de réception',
      'Prompts par profil (direction, chantier, études)',
      'Assistant IA configuré avec les modèles de l’entreprise',
    ],
  },
];

function firstProblematique(fiche: CasClientFiche): string {
  const enjeux = fiche.premium?.enjeux[0];
  if (enjeux) return enjeux;
  const section = fiche.sections.find((item) => item.title === 'Problématique');
  return section?.bullets?.[0] ?? section?.paragraphs?.[0] ?? fiche.hub.besoinPrincipal;
}

function livrablesCourts(fiche: CasClientFiche): readonly string[] {
  const fromCards = fiche.premium?.livrableCards?.map((card) => card.title) ?? [];
  const source = fromCards.length > 0 ? fromCards : fiche.livrables;
  return source.slice(0, 3).map((item) => item.replace(/\*\*/g, ''));
}

function photoFor(fiche: CasClientFiche): AccueilCasClientCarte['photo'] {
  const key = fiche.premium?.heroPhotoKey ?? 'casClientsHubHero2026';
  const photo = PHOTOS[key];
  return {
    src: photo.src,
    alt: photo.alt,
    width: photo.width,
    height: photo.height,
  };
}

export function getAccueilCasClientsCartes(): readonly AccueilCasClientCarte[] {
  return SELECTION.flatMap((item) => {
    const fiche = getCasClientBySlug(item.slug);
    if (!fiche) return [];
    return [
      {
        slug: fiche.slug,
        href: casClientPath(fiche.slug),
        secteur: item.secteur,
        zone: item.zone,
        problematique: firstProblematique(fiche),
        applications: item.applications,
        livrables: livrablesCourts(fiche),
        photo: photoFor(fiche),
      },
    ];
  });
}
