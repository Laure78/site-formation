/**
 * Démonstrateurs IA métiers — exemples fictifs, résultats prédéfinis.
 * Aucun appel à un modèle. Aucune donnée personnelle.
 * Architecture extensible : ajouter un objet dans DEMONSTRATEURS_IA_BTP.
 */
import { LINKS } from '@/lib/internal-links';

export const DEMONSTRATEUR_MENTION =
  'Démonstration pédagogique sur un exemple fictif. Résultat prédéfini.' as const;

export type DemonstrateurBloc = {
  titre: string;
  lignes: readonly string[];
};

export type DemonstrateurIaBtp = {
  id: string;
  label: string;
  formationHref: string;
  formationLabel: string;
  sourceTitre: string;
  sourceTexte: string;
  resultats: readonly DemonstrateurBloc[];
  pointsAVerifier: readonly string[];
};

export const DEMONSTRATEURS_IA_BTP: readonly DemonstrateurIaBtp[] = [
  {
    id: 'dce',
    label: 'Analyse DCE',
    formationHref: LINKS.iaAnalyseDce,
    formationLabel: 'Analyse de DCE avec l’IA',
    sourceTitre: 'Extrait fictif de règlement de consultation',
    sourceTexte: `Consultation n° 2027-014 — Réhabilitation de 8 logements, commune de Melun.
Date limite de remise des offres : 12 mars 2027 à 12 h 00.
Visite obligatoire : 2 mars 2027 à 9 h 30, hall de la mairie. Une attestation de visite sera remise.
Critères de notation : prix 60 %, valeur technique 40 %.
Pièces à remettre : DC1, DC2, attestation de régularité fiscale, mémoire technique, DPGF complétée.
Délai de validité des offres : 120 jours.`,
    resultats: [
      {
        titre: 'Obligations',
        lignes: [
          'Remettre DC1, DC2, attestation de régularité fiscale, mémoire technique et DPGF complétée.',
          'Participer à la visite obligatoire du 2 mars 2027 à 9 h 30.',
        ],
      },
      {
        titre: 'Échéances',
        lignes: [
          'Visite : 2 mars 2027 à 9 h 30.',
          'Remise des offres : 12 mars 2027 à 12 h 00.',
          'Validité des offres : 120 jours.',
        ],
      },
      {
        titre: 'Pièces',
        lignes: ['DC1', 'DC2', 'Attestation de régularité fiscale', 'Mémoire technique', 'DPGF complétée'],
      },
      {
        titre: 'Points de vigilance',
        lignes: [
          'La visite est obligatoire ; une attestation est remise.',
          'Notation : prix 60 %, valeur technique 40 %.',
        ],
      },
      {
        titre: 'Références aux extraits sources',
        lignes: [
          'Date limite et visite : paragraphes « Date limite » et « Visite obligatoire ».',
          'Critères et pièces : paragraphes « Critères de notation » et « Pièces à remettre ».',
        ],
      },
      {
        titre: 'Informations à confirmer',
        lignes: [
          'Le règlement cité ne précise pas le lieu de dépôt électronique.',
          'Le contenu attendu du mémoire technique n’est pas détaillé dans cet extrait.',
        ],
      },
    ],
    pointsAVerifier: [
      'Confirmer l’heure limite de dépôt sur la plateforme indiquée dans l’avis officiel.',
      'Vérifier que l’attestation de visite figure bien parmi les pièces exigées au dossier complet.',
    ],
  },
  {
    id: 'cctp',
    label: 'Analyse CCTP',
    formationHref: LINKS.iaRedactionCctp,
    formationLabel: 'Rédaction de CCTP avec l’IA',
    sourceTitre: 'Extrait fictif de CCTP — lot étanchéité',
    sourceTexte: `Lot 04 — Étanchéité des toitures-terrasses.
Les relevés seront réalisés en membrane bitumineuse SBS, avec protection gravillons.
L’entreprise fournira les fiches techniques des produits et le plan de calepinage avant démarrage.
Les traversées de toiture du lot CVC devront être reprises par le présent lot.
Le support béton devra être réceptionné contradictoirement avec le lot gros œuvre.
Aucune indication n’est donnée sur la classe de compressibilité de l’isolant.`,
    resultats: [
      {
        titre: 'Prescriptions techniques',
        lignes: [
          'Relevés en membrane bitumineuse SBS.',
          'Protection par gravillons.',
        ],
      },
      {
        titre: 'Contraintes d’exécution',
        lignes: [
          'Réception contradictoire du support béton avec le lot gros œuvre.',
          'Reprise des traversées de toiture du lot CVC par le lot étanchéité.',
        ],
      },
      {
        titre: 'Documents à fournir',
        lignes: ['Fiches techniques des produits', 'Plan de calepinage avant démarrage'],
      },
      {
        titre: 'Interfaces entre lots',
        lignes: ['Gros œuvre : support béton.', 'CVC : traversées de toiture.'],
      },
      {
        titre: 'Informations manquantes',
        lignes: ['Classe de compressibilité de l’isolant non indiquée.'],
      },
      {
        titre: 'Points nécessitant une validation technique',
        lignes: [
          'Compatibilité SBS / support après réception contradictoire.',
          'Traitement des traversées CVC selon les détails d’exécution du marché.',
        ],
      },
    ],
    pointsAVerifier: [
      'Faire valider la prescription isolant manquante par le maître d’œuvre.',
      'Ne pas extrapoler une marque ou une épaisseur absente de l’extrait.',
    ],
  },
  {
    id: 'cr',
    label: 'Compte rendu de chantier',
    formationHref: LINKS.iaCompteRenduChantier,
    formationLabel: 'Compte rendu de chantier avec l’IA',
    sourceTitre: 'Notes brutes fictives de réunion',
    sourceTexte: `Opération : Résidence Les Jardins — bâtiment B.
R+2 : plaquiste en retard de 5 jours. Renfort de deux compagnons annoncé pour mercredi, à confirmer.
Électricien bloqué dans trois logements. Cloisons non terminées.
Menuisier : plans de pose à transmettre jeudi avant midi. Livraison des portes non confirmée.
Infiltration toiture-terrasse. Étancheur attendu mardi matin. Origine inconnue.
Peintre prévu lundi prochain, uniquement si les cloisons sont terminées.
La maîtrise d’ouvrage demande un planning actualisé pour vendredi. Responsable non désigné.`,
    resultats: [
      {
        titre: 'Compte rendu structuré',
        lignes: [
          'Avancement R+2 : cloisons non terminées, électricien bloqué dans trois logements.',
          'Second œuvre : menuiseries en attente de plans et de confirmation de livraison.',
          'Toiture : infiltration constatée, diagnostic étancheur prévu mardi matin.',
        ],
      },
      {
        titre: 'Actions, responsables, échéances',
        lignes: [
          'Plaquiste — confirmer le renfort de deux compagnons — mercredi (date exacte à confirmer).',
          'Menuisier — transmettre les plans de pose — jeudi avant midi.',
          'Étancheur — diagnostic toiture — mardi matin.',
          'Planning actualisé demandé par la MOA — vendredi — responsable non désigné.',
        ],
      },
      {
        titre: 'Alertes',
        lignes: [
          'Retard plaquiste de 5 jours.',
          'Peintre lundi prochain conditionné à la fin des cloisons.',
        ],
      },
      {
        titre: 'Points restant à confirmer',
        lignes: [
          'Renfort plaquiste annoncé, non confirmé.',
          'Livraison des portes non confirmée.',
          'Origine de l’infiltration inconnue.',
          'Responsable du planning actualisé non désigné.',
        ],
      },
    ],
    pointsAVerifier: [
      'Ne pas attribuer le planning à une entreprise non nommée dans les notes.',
      'Conserver l’origine inconnue de l’infiltration jusqu’au diagnostic.',
    ],
  },
  {
    id: 'ccap',
    label: 'Analyse CCAP',
    formationHref: LINKS.blogAnalyserCcapIaBtp,
    formationLabel: 'Analyser un CCAP avec l’IA',
    sourceTitre: 'Extraits fictifs de clauses contractuelles',
    sourceTexte: `Article 5 — Délai d’exécution : 8 mois à compter de l’ordre de service de démarrage.
Article 8 — Paiement : les acomptes sont réglés dans un délai de 30 jours à compter de la réception de la demande de paiement.
Article 9 — Pénalités de retard : 1/1 000 du montant HT du marché par jour calendaire, plafonnées à 5 % du montant HT.
Article 11 — Retenue de garantie : 5 % du montant HT, substituable par une garantie à première demande.
Le CCAP ne précise pas le point de départ du délai de paiement en cas de dossier incomplet.`,
    resultats: [
      {
        titre: 'Obligations',
        lignes: [
          'Exécuter les travaux dans un délai de 8 mois à compter de l’OS de démarrage.',
          'Retenue de garantie de 5 % du montant HT, substituable par une garantie à première demande.',
        ],
      },
      {
        titre: 'Délais',
        lignes: ['Délai d’exécution : 8 mois.', 'Délai de paiement des acomptes : 30 jours.'],
      },
      {
        titre: 'Conditions de paiement',
        lignes: [
          'Acomptes réglés dans les 30 jours à compter de la réception de la demande de paiement.',
        ],
      },
      {
        titre: 'Pénalités contractuelles',
        lignes: [
          '1/1 000 du montant HT par jour calendaire de retard.',
          'Plafond : 5 % du montant HT.',
        ],
      },
      {
        titre: 'Risques',
        lignes: [
          'Pénalités applicables en cas de dépassement du délai de 8 mois.',
          'Retenue de 5 % tant qu’elle n’est pas substituée.',
        ],
      },
      {
        titre: 'Clauses à faire vérifier',
        lignes: [
          'Point de départ du délai de paiement si le dossier est incomplet : non précisé.',
          'Faire relire les articles 8, 9 et 11 par la personne habilitée avant engagement.',
        ],
      },
    ],
    pointsAVerifier: [
      'Le CCAP fictif ne décrit pas la procédure de dossier incomplet.',
      'Toute interprétation juridique reste soumise à validation humaine.',
    ],
  },
  {
    id: 'doe',
    label: 'DOE et réception',
    formationHref: LINKS.tutoDoeDossierOuvragesExecutes,
    formationLabel: 'Tutoriel DOE — dossier des ouvrages exécutés',
    sourceTitre: 'Liste fictive de documents de fin de chantier',
    sourceTexte: `Opération fictive — 12 logements.
Reçus : plans de récolement GO, notices VMC, PV d’essais électriques.
Manquants signalés par le MOEX : DOE étanchéité, fiches techniques menuiseries, attestation CONSUEL.
Réserve ouverte : reprise de peinture cage d’escalier, entreprise Durand, échéance 18 avril 2027.
Réunion de levée prévue le 20 avril 2027.
Les DOE CVC ne sont pas mentionnés dans la liste transmise.`,
    resultats: [
      {
        titre: 'Checklist DOE',
        lignes: [
          'Plans de récolement GO — reçus.',
          'Notices VMC — reçues.',
          'PV d’essais électriques — reçus.',
          'DOE étanchéité — manquant.',
          'Fiches techniques menuiseries — manquantes.',
          'Attestation CONSUEL — manquante.',
        ],
      },
      {
        titre: 'Documents reçus / manquants',
        lignes: [
          'Reçus : plans de récolement GO, notices VMC, PV d’essais électriques.',
          'Manquants : DOE étanchéité, fiches techniques menuiseries, CONSUEL.',
        ],
      },
      {
        titre: 'Responsables et réserves',
        lignes: [
          'Réserve peinture cage d’escalier — entreprise Durand — échéance 18 avril 2027.',
          'Réunion de levée : 20 avril 2027.',
        ],
      },
      {
        titre: 'Échéances',
        lignes: ['18 avril 2027 : échéance de la réserve peinture.', '20 avril 2027 : réunion de levée.'],
      },
      {
        titre: 'Informations à confirmer',
        lignes: ['Les DOE CVC ne sont pas mentionnés dans la liste transmise.'],
      },
    ],
    pointsAVerifier: [
      'Ne pas considérer les DOE CVC comme reçus : ils sont absents de la liste.',
      'La levée de réserve reste soumise à constat contradictoire.',
    ],
  },
  {
    id: 'heures',
    label: 'Relevés d’heures chantier',
    formationHref: LINKS.formationDeveloppementWebIaSansCoder,
    formationLabel: 'Créer une application métier BTP avec l’IA',
    sourceTitre: 'Exemple fictif de relevé d’heures d’une équipe',
    sourceTexte: `Semaine 12 — chantier fictif « Halle Nord ».
Martin : lundi 8 h, mardi 8 h, mercredi 8 h, jeudi 8 h, vendredi 4 h.
Leroy : lundi 8 h, mardi 8 h, mercredi 10 h, jeudi 8 h, vendredi 8 h.
Benali : lundi 8 h, mardi 8 h, mercredi 8 h. Jeudi et vendredi non renseignés.
Total manuscrit indiqué en bas de feuille : 78 h.
Aucune mention d’heures de nuit, ni de panier, ni de logiciel de paie.`,
    resultats: [
      {
        titre: 'Tableau par salarié',
        lignes: [
          'Martin — 36 h (8+8+8+8+4).',
          'Leroy — 42 h (8+8+10+8+8).',
          'Benali — 24 h renseignées (8+8+8) ; jeudi et vendredi absents.',
        ],
      },
      {
        titre: 'Contrôle des incohérences',
        lignes: [
          'Somme des heures renseignées : 36 + 42 + 24 = 102 h.',
          'Total manuscrit indiqué : 78 h. Écart de 24 h.',
          'Jours manquants pour Benali : jeudi et vendredi.',
        ],
      },
      {
        titre: 'Total des heures',
        lignes: [
          'Total calculé à partir des lignes renseignées : 102 h.',
          'Le total manuscrit de 78 h ne correspond pas à cette somme.',
        ],
      },
      {
        titre: 'Données à vérifier avant transmission',
        lignes: [
          'Compléter ou justifier jeudi et vendredi pour Benali.',
          'Corriger le total manuscrit ou les lignes avant envoi à la paie.',
          'Aucune intégration à un logiciel de paie n’est réalisée dans cette démonstration.',
        ],
      },
    ],
    pointsAVerifier: [
      'Ne pas transmettre le total manuscrit de 78 h sans rapprochement.',
      'Cette démonstration ne se connecte à aucun logiciel de paie.',
    ],
  },
];

export function getDemonstrateurIaBtp(id: string): DemonstrateurIaBtp | undefined {
  return DEMONSTRATEURS_IA_BTP.find((item) => item.id === id);
}
