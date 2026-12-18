import { LINKS } from '@/lib/internal-links';
import type { DepartementPageData } from '@/lib/departement-pages/types';
import { buildDeptMetaDescription } from '@/lib/meta-description';
import { buildIdfDeptPageTitle } from '@/lib/seo-geo-keywords';
import { siteAdresseLigne, siteSiegeCourt } from '@/lib/site-config';

export const DEPARTEMENT_YVELINES_78: DepartementPageData = {
  code: '78',
  nom: 'Yvelines',
  article: 'les',
  prepositionLocative: 'dans les',
  path: '/formation-ia-btp-yvelines-78',
  slug: 'yvelines-78',
  accroche:
    "Laure Olivié (organisme de formation Laure Olivié, siège à Paris 75012) intervient dans les Yvelines (78) en présentiel — intra dans vos locaux ou en session collective en Île-de-France — sur vos devis, CCTP et comptes rendus réels : Versailles, Saint-Quentin-en-Yvelines (Montigny, Trappes, Élancourt…), Mantes et périphérie Poissy.",
  villes: [
    'Versailles',
    'Saint-Quentin-en-Yvelines',
    'Montigny-le-Bretonneux',
    'Trappes',
    'Trappes',
    'Élancourt',
    'Maurepas',
    'Mantes-la-Jolie',
    'Poissy',
    'Saint-Germain-en-Laye',
    'Rambouillet',
  ],
  tempsTrajetDepuisSiege: `Sessions collectives en Île-de-France (lieu communiqué à l’inscription). Les intra dans les Yvelines (Versailles, SQY, Vélizy, Poissy, Mantes, Rambouillet) se planifient au devis — déplacements depuis le siège (${siteAdresseLigne()}), temps indicatifs selon trafic.`,
  tissuLocal:
    "Les Yvelines combinent un tissu dense de PME du bâtiment et du second œuvre, des sièges et des zones d'activité importantes (Saint-Quentin-en-Yvelines), avec des bassins plus périurbains vers Rambouillet ou Mantes. Versailles, Poissy et Saint-Germain-en-Laye concentrent aussi des opérations de rénovation et de second œuvre sous forte exigence documentaire. Beaucoup de structures cumulent chantier et bureau avec peu de bande passante administrative. Les marchés y sont exigeants sur la documentation (mémoires, CR, AO) et les délais. Objectif terrain : un gain mesurable sur l'admin en 4 h, pas une transformation de trois ans — méthode courte, présentiel, documents réels.",
  casUsageLocaux: [
    "Industrialiser l'administratif récurrent (devis, relances, courriers) pour les PME qui n'ont pas de fonction support dédiée.",
    "Préparer et suivre un chantier avec l'IA, de l'analyse du CCTP au suivi des réserves — prompts CR et grilles de relecture partagés en équipe.",
  ],
  faqLocale: [
    {
      q: 'Où se déroulent les sessions collectives dans les Yvelines ?',
      a: 'Les sessions collectives se déroulent en présentiel en Île-de-France (lieu précisé à l’inscription). Les sessions intra s’organisent dans vos locaux dans tout le département — délais souvent courts sans nuitée.',
    },
    {
      q: 'Peut-on faire une session intra à Versailles ou à Saint-Quentin-en-Yvelines ?',
      a: 'Oui, directement en intra (dans vos locaux) ou en session collective, sur une demi-journée de 4 h, sur vos documents réels. Poissy, Mantes et Rambouillet se planifient de la même façon.',
    },
    {
      q: 'Intervenez-vous dans toute la communauté d’agglomération de Saint-Quentin-en-Yvelines ?',
      a: `Oui. Montigny-le-Bretonneux, Trappes, Élancourt, Maurepas, La Verrière, Coignières, Magny-les-Hameaux et communes voisines : sessions en présentiel en intra dans vos locaux ou en session collective en Île-de-France (lieu communiqué à l’inscription). Siège OFC à ${siteSiegeCourt()}.`,
    },
    {
      q: 'Sous quel délai peut-on organiser une session ?',
      a: `Agendas intra souvent calés sous 3 à 6 semaines dans les Yvelines. Date urgente ? Indiquez-le lors de l'échange découverte Calendly — on regarde les créneaux disponibles au plus près de ${siteSiegeCourt()}.`,
    },
  ],
  metierPertinent: {
    href: LINKS.formationConducteurTravaux,
    label: 'Formation IA conducteur de travaux',
    description: 'CR, CCTP et suivi chantier — cœur de métier des équipes yvelinoises.',
  },
  metaTitle: buildIdfDeptPageTitle('Yvelines', '78'),
  metaDescription: buildDeptMetaDescription('Yvelines', '78', 'Versailles, SQY, Trappes'),
  keywords: [
    'formation IA appliquée au bâtiment Yvelines',
    'formation ChatGPT 78',
    'formation IA Versailles',
    'formation IA présentiel Île-de-France',
  ],
};
