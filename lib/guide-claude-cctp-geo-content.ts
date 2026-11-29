/**
 * Contenu GEO — « Comment utiliser Claude pour analyser un CCTP ? »
 * Rendu HTML sur `/ressources/guide-claude-btp` (section dédiée).
 */
import { LINKS } from '@/lib/internal-links';

export const GUIDE_CLAUDE_CCTP_SECTION_ID = 'methode-analyse-cctp-claude' as const;

export const GUIDE_CLAUDE_CCTP_H2 =
  'Comment analyser un CCTP avec Claude — méthode pas à pas' as const;

export const GUIDE_CLAUDE_CCTP_INTRO =
  'Exemple pédagogique sur un marché fictif de réfection d’étanchéité en toiture-terrasse (lot étanchéité). Les pièces contractuelles restent votre référence ; Claude aide à structurer une synthèse — sans remplacer la lecture du CCTP ni l’engagement de l’entreprise.' as const;

export const GUIDE_CLAUDE_CCTP_ETAPES = [
  {
    step: '1. Cadrer le lot et l’objectif',
    detail:
      'Indiquer le lot, le type de marché (public ou privé) et demander une synthèse en tableau avec citation d’article pour chaque exigence (format § x.x du CCTP).',
  },
  {
    step: '2. Joindre le CCTP (ou extraits)',
    detail:
      'Dans un Projet Claude dédié au dossier, joindre le CCTP et le CCAP si les pénalités ou interfaces y sont précisées. En intra, n’utiliser que des extraits anonymisés si le marché est confidentiel.',
  },
  {
    step: '3. Extraire les exigences techniques',
    detail:
      'Lister systèmes, performances, normes référencées, essais, points d’arrêt, documents à remettre et interfaces avec les autres lots.',
  },
  {
    step: '4. Repérer les pièges chantier',
    detail:
      'Signaler ambiguïtés, renvois contradictoires, prestations implicites ou essais oubliés dans le devis — à valider avec la MOE.',
  },
  {
    step: '5. Croiser avec la DPGF (si disponible)',
    detail:
      'Comparer postes DPGF et exigences CCTP : postes absents, unités incohérentes, quantités à confirmer avant chiffrage.',
  },
  {
    step: '6. Contrôler avant exploitation',
    detail:
      'Recouper chaque ligne du tableau avec le PDF source ; aucune offre ou mémoire ne part sans relecture d’un professionnel habilité.',
  },
] as const;

export const GUIDE_CLAUDE_CCTP_PROMPT = `Contexte : je suis conducteur de travaux / chargé d’affaires sur un lot [étanchéité / GO / CVC — préciser].
Rôle : tu es assistant documentaire BTP, pas juriste ni bureau d’études.
Action : à partir du CCTP joint (et du CCAP si fourni), produis un tableau des exigences techniques avec les colonnes : § CCTP | Exigence | Lot / interface | Essai ou point d’arrêt | Document à remettre | Risque si oubli.
Format : tableau Markdown, une ligne par exigence significative ; cite le numéro de paragraphe du CCTP pour chaque ligne.
Ton : factuel, sans promesse de conformité. Si une information manque, écris « Non précisé dans les pièces fournies ».
Contraintes : n’invente aucune norme ni aucun délai ; ne reformule pas les montants contractuels.` as const;

export const GUIDE_CLAUDE_CCTP_EXEMPLE_FICTIF = {
  marche:
    'Marché fictif — réfection d’étanchéité toiture-terrasse, lot étanchéité, groupe scolaire (données inventées à des fins pédagogiques).',
  extrait:
    'Claude peut produire par exemple : « § 2.3.1 — Complexe multicouche avec garantie décennale — fourniture et mise en œuvre — Essai d’étanchéité avant remblai » avec renvoi à contrôler sur le CCAP pour les délais de levée des réserves.',
} as const;

export type GuideClaudeCctpExigenceRow = {
  paragraphe: string;
  exigence: string;
  essaiPointArret: string;
  controleHumain: string;
};

/** Exemple fictif — ne remplace pas une analyse sur dossier réel. */
export const GUIDE_CLAUDE_CCTP_EXEMPLE_TABLE: readonly GuideClaudeCctpExigenceRow[] = [
  {
    paragraphe: '§ 2.1',
    exigence: 'Dépose de l’étanchéité existante avec tri des déchets selon filière imposée',
    essaiPointArret: 'PV de dépose et photos avant reprise',
    controleHumain: 'Confirmer accès, phasage et coût de traitement des déchets',
  },
  {
    paragraphe: '§ 2.3.1',
    exigence: 'Complexe d’étanchéité multicouche, garantie décennale',
    essaiPointArret: 'Essai d’étanchéité avant remblai / finition',
    controleHumain: 'Valider système, DTU et attestations fabricant',
  },
  {
    paragraphe: '§ 4.2',
    exigence: 'Évacuations EP conformes au plan lot GO — interfaces à coordonner',
    essaiPointArret: 'Contrôle de pente et relevés à la réception',
    controleHumain: 'Coordination MOE / lot GO, pas de diamètres inventés par l’IA',
  },
  {
    paragraphe: '§ 6.1',
    exigence: 'DOE : plans de récolement, notices, attestations, PV d’essais',
    essaiPointArret: 'Remise avant OPR — liste pièces à cocher avec le MOE',
    controleHumain: 'Vérifier liste contractuelle réelle du marché',
  },
] as const;

export const GUIDE_CLAUDE_CCTP_CONTROLES = [
  'Chaque § cité existe dans le PDF et n’a pas été fusionné avec un autre article.',
  'Les normes (NF, DTU, Avis technique) sont recoupées sur la fiche technique du produit retenu.',
  'Les essais et points d’arrêt sont planifiés dans le phasage réel du chantier.',
  'Aucun engagement de délai, pénalité ou prix n’est repris sans lecture du CCAP et validation du signataire.',
  'Les données nominatives du marché ne sont pas déposées hors cadre entreprise (compte pro, charte IA).',
] as const;

export const GUIDE_CLAUDE_CCTP_LIMITES = [
  'Claude ne réalise pas le métré ni le chiffrage définitif.',
  'Il ne garantit pas la conformité juridique ou technique de l’offre.',
  'Il peut omettre une exigence répartie sur plusieurs paragraphes — la relecture intégrale du CCTP reste obligatoire.',
  'Les pièces lourdes (plans, BPU volumineux) se traitent par extraits ciblés ou outil métier adapté.',
] as const;

export const GUIDE_CLAUDE_CCTP_LINKS = [
  {
    href: LINKS.formationAO,
    label: 'Formation IA appels d’offres BTP — analyse DCE et mémoire technique (7 h, présentiel Île-de-France)',
  },
  {
    href: LINKS.formationMaitriserClaudeAiBtp,
    label: 'Formation Maîtriser Claude AI pour le BTP (Projets, Skills, connecteurs)',
  },
  {
    href: LINKS.formationConduiteTravauxSuiviChantier,
    label: 'Formation IA conduite de travaux — CCTP, CR, DOE (7 h)',
  },
  {
    href: LINKS.iaAnalyseDceBtp,
    label: 'Page analyse DCE avec l’IA',
  },
  {
    href: LINKS.guideChatgptBtpConducteur,
    label: 'Guide ChatGPT BTP — prompt synthèse CCTP (P04)',
  },
  {
    href: LINKS.tutoDoeDossierOuvragesExecutes,
    label: 'Modèle DOE gratuit + prompt IA (tutoriel)',
  },
] as const;