import type { LibraryResource, SkillLibraryCategoryId, SkillMetierId } from './types';
import { SKILLS_DOCS_VERIFIED_AT } from './verification';

const CLAUDE_FILE_NOTE =
  'Fichier .skill fourni pour Claude. Archive contrôlée dans le dépôt. Installation non testée sur un compte utilisateur.';
const CHATGPT_INSTRUCTIONS_NOTE =
  'Instructions adaptées à ChatGPT. Ce n’est pas une installation de compétence native. Fichier ChatGPT natif non fourni.';

type SkillSeed = {
  id: string;
  title: string;
  description: string;
  category: SkillLibraryCategoryId;
  metiers: SkillMetierId[];
  keywords: string[];
  documentsNeeded: string[];
  expectedResult: string;
  exampleUse: string;
  hasScripts?: boolean;
  clientReference?: string;
  chatgptStatus?: LibraryResource['chatgpt'] extends infer T ? (T extends { status: infer S } ? S : never) : never;
  chatgptRestrictions?: string[];
  claudeRestrictions?: string[];
};

function skillFiles(id: string) {
  return {
    skillUrl: `/ressources/skills/${id}/${id}.skill`,
    skillMdUrl: `/ressources/skills/${id}/SKILL.md`,
    chatgptUrl: `/ressources/skills/${id}/chatgpt-instructions.md`,
  };
}

function toResource(seed: SkillSeed): LibraryResource {
  const files = skillFiles(seed.id);
  return {
    id: seed.id,
    slug: seed.id,
    title: seed.title,
    description: seed.description,
    kind: 'skill',
    category: seed.category,
    metiers: seed.metiers,
    keywords: seed.keywords,
    documentsNeeded: seed.documentsNeeded,
    expectedResult: seed.expectedResult,
    exampleUse: seed.exampleUse,
    prerequisites: [
      'Compte Claude avec compétences et création de fichiers, selon l’offre.',
      'Documents de travail anonymisés pour les premiers tests.',
    ],
    limits: [
      'Brouillon à valider avant diffusion.',
      'Ne remplace pas un avis métier, juridique ou technique.',
      ...(seed.clientReference
        ? ['Les instructions ChatGPT de cette ressource sont anonymisées.']
        : []),
    ],
    hasScripts: Boolean(seed.hasScripts),
    version: '2026-12-23',
    verifiedAt: SKILLS_DOCS_VERIFIED_AT,
    clientReference: seed.clientReference,
    claude: {
      platform: 'claude',
      status: 'disponible',
      instructionsUrl: files.skillMdUrl,
      fileUrl: files.skillUrl,
      fileLabel: 'Télécharger le fichier Claude',
      formatNote: CLAUDE_FILE_NOTE,
      installationNote:
        'Installation Claude non testée dans le cadre de cette mise à jour. Vérifier Plugins ou Personnaliser selon l’interface du compte.',
      restrictions: seed.claudeRestrictions,
    },
    chatgpt: {
      platform: 'chatgpt',
      status: seed.chatgptStatus ?? 'instructions-uniquement',
      instructionsUrl: files.chatgptUrl,
      formatNote: CHATGPT_INSTRUCTIONS_NOTE,
      installationNote:
        'Copier les instructions dans une conversation, un projet ou un GPT si le compte le permet. Ne pas présenter cette copie comme un Skill natif.',
      restrictions: seed.chatgptRestrictions ?? [
        'Aucun fichier de compétence native ChatGPT n’est fourni pour cette ressource.',
      ],
    },
  };
}

const SEEDS: SkillSeed[] = [
  {
    id: 'compte-rendu-chantier',
    title: 'Compte rendu de réunion de chantier',
    description:
      'Transformez vos notes de réunion en compte rendu structuré avec les décisions, les entreprises concernées, les responsables, les échéances et les points de vigilance.',
    category: 'chantier',
    metiers: ['conducteur-de-travaux', 'maitre-oeuvre'],
    keywords: ['cr', 'compte rendu', 'chantier', 'réunion', 'visite', 'actions'],
    documentsNeeded: ['Notes de réunion', 'Retranscription', 'CR précédent si disponible'],
    expectedResult: 'Compte rendu structuré et tableau de suivi des actions',
    exampleUse: 'Après la réunion du lundi, coller les notes et demander le compte rendu.',
    hasScripts: true,
  },
  {
    id: 'assistant-travaux',
    title: 'Assistant — tâche administrative',
    description: 'Qualifie et traite une demande administrative non listée.',
    category: 'financier-admin',
    metiers: ['assistant-administratif', 'conducteur-de-travaux'],
    keywords: ['administratif', 'assistant', 'demande'],
    documentsNeeded: ['Demande ou e-mail', 'Pièces jointes utiles'],
    expectedResult: 'Reformulation, plan d’action et validations nécessaires',
    exampleUse: 'Qualifier une demande MOE non classée avant de répondre.',
  },
  {
    id: 'balas-analyser-dce-mh',
    title: 'Analyse DCE — Monument Historique',
    description: 'Synthèse DCE pour marchés Monument Historique et patrimoine.',
    category: 'specialise',
    metiers: ['charge-affaires', 'dirigeant'],
    keywords: ['dce', 'monument historique', 'patrimoine', 'ao'],
    documentsNeeded: ['RC', 'CCAP', 'CCTP', 'Règlement de consultation'],
    expectedResult: 'Fiche d’analyse spécialisée patrimoine',
    exampleUse: 'Lire un DCE de restauration avant de décider d’une visite.',
    clientReference: 'Groupe Balas',
  },
  {
    id: 'balas-gonogo-mh',
    title: 'Go / No Go — AO patrimoine',
    description: 'Grille Go / No Go pour décider de répondre à un AO patrimoine.',
    category: 'specialise',
    metiers: ['charge-affaires', 'dirigeant'],
    keywords: ['go no go', 'patrimoine', 'ao', 'décision'],
    documentsNeeded: ['DCE', 'Plan de charge', 'Références disponibles'],
    expectedResult: 'Score, recommandation et risques majeurs',
    exampleUse: 'Décider en 30 minutes si un AO patrimoine mérite une réponse.',
    clientReference: 'Groupe Balas',
  },
  {
    id: 'bework-essais-beton',
    title: 'Suivi des essais béton et Proctor',
    description: 'Suit les PV d’essais béton et Proctor : tableau, transmission et dossier interne.',
    category: 'financier-admin',
    metiers: ['conducteur-de-travaux', 'bureau-etudes'],
    keywords: ['béton', 'proctor', 'essais', 'pv'],
    documentsNeeded: ['PV d’essais', 'Exigences CCTP si disponibles'],
    expectedResult: 'Tableau de suivi et pièces manquantes',
    exampleUse: 'Préparer le dossier d’essais avant le passage du bureau de contrôle.',
    clientReference: 'BeWork',
  },
  {
    id: 'bework-memoire-technique-ao',
    title: 'Mémoire technique AO',
    description: 'Rédige ou structure un mémoire technique pour un marché public ou un bailleur.',
    category: 'financier-admin',
    metiers: ['charge-affaires', 'dirigeant'],
    keywords: ['mémoire technique', 'ao', 'mt'],
    documentsNeeded: ['RC', 'CCTP', 'Références et moyens de l’entreprise'],
    expectedResult: 'Trame de mémoire technique alignée sur les critères',
    exampleUse: 'Structurer un mémoire technique à partir du RC.',
    clientReference: 'BeWork',
  },
  {
    id: 'bework-reservations-reseaux',
    title: 'Réservations et récolement réseaux',
    description: 'Trace les réservations des lots techniques, les relances et le récolement.',
    category: 'financier-admin',
    metiers: ['conducteur-de-travaux'],
    keywords: ['réservations', 'réseaux', 'récolement', 'gros œuvre'],
    documentsNeeded: ['Plans de réservations', 'Liste des lots techniques'],
    expectedResult: 'Tableau de suivi et relances',
    exampleUse: 'Vérifier les réservations avant coulage.',
    clientReference: 'BeWork',
  },
  {
    id: 'controle-memoire-technique-btp',
    title: 'Contrôle mémoire technique',
    description: 'Relit un mémoire technique avec l’œil d’un évaluateur.',
    category: 'marches-publics',
    metiers: ['charge-affaires', 'dirigeant'],
    keywords: ['mémoire technique', 'évaluation', 'ao'],
    documentsNeeded: ['Mémoire technique', 'RC', 'CCTP'],
    expectedResult: 'Audit, faiblesses et améliorations prioritaires',
    exampleUse: 'Relire un mémoire avant dépôt.',
  },
  {
    id: 'dossier-intervention',
    title: 'Dossier d’intervention',
    description: 'Checklist DT/DICT et pièces avant intervention sur réseaux.',
    category: 'chantier',
    metiers: ['conducteur-de-travaux'],
    keywords: ['dict', 'dt', 'intervention', 'voirie'],
    documentsNeeded: ['Brief chantier', 'Plans réseaux si disponibles'],
    expectedResult: 'Checklist des pièces et démarches',
    exampleUse: 'Préparer un démarrage VRD.',
  },
  {
    id: 'moex-dc4-sous-traitance',
    title: 'Sous-traitance DC4',
    description: 'DC4, agrément MOA et contrôle des pièces sous-traitants.',
    category: 'financier-admin',
    metiers: ['maitre-oeuvre', 'assistant-administratif'],
    keywords: ['dc4', 'sous-traitance', 'agrément'],
    documentsNeeded: ['DC4', 'Pièces du sous-traitant'],
    expectedResult: 'Contrôle des pièces et points manquants',
    exampleUse: 'Vérifier un dossier de sous-traitance avant transmission.',
  },
  {
    id: 'moex-doe-livraison',
    title: 'Constitution DOE',
    description: 'Tableau de suivi DOE et relances pour pièces manquantes.',
    category: 'reception-gpa',
    metiers: ['maitre-oeuvre', 'conducteur-de-travaux'],
    keywords: ['doe', 'livraison', 'récolement'],
    documentsNeeded: ['Liste des lots', 'Pièces déjà reçues'],
    expectedResult: 'Tableau DOE et relances',
    exampleUse: 'Suivre les pièces DOE avant réception.',
  },
  {
    id: 'moex-pieces-dce',
    title: 'Pièces écrites DCE & DPGF',
    description: 'Mise en page CCTP, RC, CCAP et tableaux quantitatifs DPGF.',
    category: 'marches-publics',
    metiers: ['maitre-oeuvre', 'bureau-etudes'],
    keywords: ['cctp', 'ccap', 'dpgf', 'dce'],
    documentsNeeded: ['Pièces écrites', 'Quantitatifs'],
    expectedResult: 'Pièces mises en forme et points à contrôler',
    exampleUse: 'Préparer un DCE de consultation.',
  },
  {
    id: 'moex-suivi-levees-reserves',
    title: 'Suivi levées de réserves',
    description: 'Suivi des levées de réserves et relances entreprises.',
    category: 'reception-gpa',
    metiers: ['maitre-oeuvre', 'conducteur-de-travaux'],
    keywords: ['réserves', 'levée', 'réception'],
    documentsNeeded: ['Liste de réserves', 'Retours entreprises'],
    expectedResult: 'Tableau de suivi et relances',
    exampleUse: 'Suivre les levées après réception.',
  },
  {
    id: 'promotech-analyse-dce',
    title: 'Analyse DCE — MOE',
    description: 'Fiche d’analyse RC, CCAP, CCTP et DPGF en quelques minutes.',
    category: 'marches-publics',
    metiers: ['maitre-oeuvre', 'charge-affaires'],
    keywords: ['dce', 'rc', 'ccap', 'cctp', 'analyse'],
    documentsNeeded: ['RC', 'CCAP', 'CCTP', 'DPGF'],
    expectedResult: 'Fiche d’analyse structurée',
    exampleUse: 'Analyser un DCE avant la consultation des entreprises.',
    clientReference: 'PROMOTECH',
  },
  {
    id: 'promotech-comparatif-offres',
    title: 'Comparatif offres & RAO',
    description: 'Comparatif multi-critères et recommandation d’attribution.',
    category: 'marches-publics',
    metiers: ['maitre-oeuvre', 'charge-affaires'],
    keywords: ['offres', 'rao', 'comparatif', 'attribution'],
    documentsNeeded: ['Offres entreprises', 'Critères du RC'],
    expectedResult: 'Tableau comparatif et projet de recommandation',
    exampleUse: 'Comparer les offres d’un lot.',
    clientReference: 'PROMOTECH',
  },
  {
    id: 'promotech-conformite-offre',
    title: 'Conformité offre au CCTP',
    description: 'Vérifie une offre entreprise face au CCTP du marché.',
    category: 'marches-publics',
    metiers: ['maitre-oeuvre', 'bureau-etudes'],
    keywords: ['cctp', 'offre', 'conformité'],
    documentsNeeded: ['Offre entreprise', 'CCTP'],
    expectedResult: 'Écarts, variantes et postes manquants',
    exampleUse: 'Contrôler une offre avant mise au point.',
    clientReference: 'PROMOTECH',
  },
  {
    id: 'promotech-courrier-moe',
    title: 'Courriers MOA / relances entreprises',
    description: 'Relances, courriers MOA et notes de diffusion chantier.',
    category: 'chantier',
    metiers: ['maitre-oeuvre', 'conducteur-de-travaux'],
    keywords: ['courrier', 'relance', 'moa'],
    documentsNeeded: ['Faits', 'Dates', 'Historique des relances'],
    expectedResult: 'Projet de courrier à valider',
    exampleUse: 'Préparer une relance entreprise.',
    clientReference: 'PROMOTECH',
  },
  {
    id: 'promotech-cr-chantier',
    title: 'CR chantier — maîtrise d’œuvre logements',
    description: 'Compte rendu de chantier pour une opération de logements collectifs.',
    category: 'chantier',
    metiers: ['maitre-oeuvre'],
    keywords: ['cr', 'chantier', 'moe'],
    documentsNeeded: ['Notes de visite', 'CR précédent'],
    expectedResult: 'Compte rendu par corps d’état',
    exampleUse: 'Mettre en forme les notes de la réunion hebdomadaire.',
    clientReference: 'PROMOTECH',
  },
  {
    id: 'promotech-ordre-de-service',
    title: 'Ordre de service',
    description: 'OS de prolongation, arrêt ou reprise de travaux.',
    category: 'chantier',
    metiers: ['maitre-oeuvre'],
    keywords: ['os', 'ordre de service', 'délai'],
    documentsNeeded: ['Marché', 'Motif', 'Dates'],
    expectedResult: 'Projet d’ordre de service à valider',
    exampleUse: 'Préparer un OS de prolongation.',
    clientReference: 'PROMOTECH',
  },
  {
    id: 'promotech-pv-reserves',
    title: 'PV de réception & réserves',
    description: 'PV de réception et liste de réserves par lot.',
    category: 'reception-gpa',
    metiers: ['maitre-oeuvre'],
    keywords: ['pv', 'réception', 'réserves', 'opr'],
    documentsNeeded: ['Constats de réception', 'État précédent des réserves'],
    expectedResult: 'PV et liste de réserves',
    exampleUse: 'Préparer la réception d’un lot.',
    clientReference: 'PROMOTECH',
  },
  {
    id: 'promotech-suivi-acquereurs',
    title: 'Suivi acquéreurs & GPA',
    description: 'Réponses acquéreurs, GPA et réserves à la livraison.',
    category: 'reception-gpa',
    metiers: ['maitre-oeuvre', 'assistant-administratif'],
    keywords: ['acquéreur', 'gpa', 'livraison', 'vefa'],
    documentsNeeded: ['Réclamation', 'PV de livraison'],
    expectedResult: 'Réponse et suivi par logement',
    exampleUse: 'Qualifier une réserve acquéreur.',
    clientReference: 'PROMOTECH',
  },
  {
    id: 'promotech-suivi-observations',
    title: 'Suivi des observations',
    description: 'Tableau de suivi des points ouverts entre deux réunions.',
    category: 'chantier',
    metiers: ['maitre-oeuvre', 'conducteur-de-travaux'],
    keywords: ['observations', 'suivi', 'relance'],
    documentsNeeded: ['Comptes rendus précédents'],
    expectedResult: 'Tableau des points ouverts et ordre du jour',
    exampleUse: 'Préparer la réunion suivante.',
    clientReference: 'PROMOTECH',
  },
  {
    id: 'situation-travaux',
    title: 'Situation & attachements',
    description: 'Structure une situation de travaux et les pièces BPU/DPGF.',
    category: 'financier-admin',
    metiers: ['conducteur-de-travaux', 'assistant-administratif'],
    keywords: ['situation', 'attachement', 'bpu', 'dpgf'],
    documentsNeeded: ['Avancement', 'BPU ou DPGF', 'Justificatifs'],
    expectedResult: 'Situation structurée et pièces à joindre',
    exampleUse: 'Préparer une situation mensuelle.',
  },
  {
    id: 'verification-dtu-bework',
    title: 'Vérification DTU × devis',
    description: 'Compare un devis aux DTU et signale les écarts à corriger.',
    category: 'specialise',
    metiers: ['conducteur-de-travaux', 'bureau-etudes', 'charge-affaires'],
    keywords: ['dtu', 'devis', 'norme'],
    documentsNeeded: ['Devis ou DPGF'],
    expectedResult: 'Tableau de rapprochement et points à vérifier',
    exampleUse: 'Contrôler un devis avant signature.',
    clientReference: 'BeWork',
    claudeRestrictions: [
      'Le fichier Claude mentionne un rapport Word et une base DTU interne. Vérifier le contenu avant usage.',
    ],
    chatgptRestrictions: [
      'La version ChatGPT fournit une méthode de rapprochement. Elle ne reproduit pas le texte officiel des DTU.',
      'Aucun fichier de compétence native ChatGPT n’est fourni.',
    ],
  },
];

export const LIBRARY_SKILLS: LibraryResource[] = SEEDS.map(toResource);
