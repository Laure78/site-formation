/**
 * Cas d’application commercial — relevés d’heures chantier (fiche NIV-10).
 * Données de maquette : fictives, exemple pédagogique uniquement.
 */

export const NIV10_RELEVES_HEURES_CAS = {
  eyebrow: 'Cas d’application',
  title: 'Digitaliser les relevés d’heures des équipes de chantier',
  accroche:
    'Du chantier au logiciel de paie : simplifiez la remontée des heures travaillées et limitez les doubles saisies.',
  intro: [
    'Vos chefs de chantier transmettent encore leurs relevés d’heures papier par WhatsApp ? Votre service administratif doit ensuite récupérer les photos, vérifier les informations, relancer les équipes et ressaisir les données ?',
    'Découvrez comment concevoir, avec l’intelligence artificielle et sans savoir programmer, une première application métier adaptée à votre entreprise pour centraliser les heures travaillées, organiser leur validation et préparer leur transmission à la paie.',
  ],
  pedagogicalLead:
    'Exemple de projet pouvant être étudié pendant la formation : une application de relevé d’heures BTP, conçue comme application métier BTP sans coder. Chaque participant part de son propre processus. Les écrans ci-dessous sont une illustration, pas un outil en service.',
  avant: {
    title: 'Avant — Un processus manuel',
    items: [
      'Relevés d’heures papier.',
      'Photographies envoyées sur WhatsApp.',
      'Informations incomplètes ou dispersées.',
      'Relances des équipes chantier.',
      'Ressaisie administrative dans Excel ou le logiciel de paie.',
    ],
  },
  apres: {
    title: 'Après — Un processus digitalisé',
    items: [
      'Saisie des heures sur smartphone.',
      'Centralisation par salarié, équipe et chantier.',
      'Validation par le conducteur de travaux.',
      'Contrôle administratif.',
      'Préparation de la transmission à la paie.',
    ],
  },
  mockupCaption:
    'Exemple pédagogique — données fictives. Cette maquette illustre une application de suivi des heures des équipes de chantier. Elle n’est pas reliée à un logiciel de paie.',
  featuresTitle: 'Fonctionnalités possibles de cette première application',
  featuresLead:
    'Trois blocs pour la digitalisation des feuilles d’heures chantier. L’outil prépare les informations ; il ne calcule pas les salaires.',
  features: [
    {
      id: 'saisir',
      title: 'Saisir les heures sur chantier',
      items: [
        'Sélection des salariés et du chantier.',
        'Saisie des dates, heures travaillées et pauses.',
        'Ventilation entre plusieurs chantiers.',
        'Commentaires et anomalies.',
      ],
    },
    {
      id: 'valider',
      title: 'Contrôler et valider',
      items: [
        'Identification des relevés manquants.',
        'Validation des heures par les responsables.',
        'Demandes de correction.',
        'Historique des modifications.',
        'Synthèse par salarié, équipe et chantier.',
      ],
    },
    {
      id: 'paie',
      title: 'Préparer la paie',
      items: [
        'Consolidation des heures validées.',
        'Informations sur les absences.',
        'Signalement des heures supplémentaires à contrôler.',
        'Remontée des paniers, déplacements et indemnités selon les règles applicables dans l’entreprise.',
        'Export des éléments variables de paie.',
        'Préparation de leur transmission au gestionnaire de paie.',
      ],
    },
  ],
  processTitle: 'Du chantier vers la paie',
  processSteps: [
    { id: 'chef', label: 'Chef de chantier' },
    { id: 'saisie', label: 'Saisie des heures sur smartphone' },
    { id: 'cdt', label: 'Validation par le conducteur de travaux' },
    { id: 'admin', label: 'Contrôle par le service administratif' },
    { id: 'paie', label: 'Transmission au gestionnaire de paie' },
  ],
  processNote:
    'Logiciels de paie comme Silae, selon les possibilités d’importation et d’intégration disponibles.',
  silaeTitle: 'Préparer les données de paie, sans connexion déjà en place',
  silaeLead:
    'Préparez les heures et les éléments variables de paie pour leur transmission à votre gestionnaire de paie ou leur intégration dans un logiciel comme Silae, sous réserve de compatibilité et de paramétrage.',
  silaeModesTitle: 'Selon le projet, la formation distingue notamment',
  silaeModes: [
    'Export Excel ou CSV.',
    'Fichier d’import compatible avec le logiciel cible, si celui-ci accepte ce format.',
    'Connexion API, si les accès, autorisations et fonctionnalités nécessaires sont disponibles.',
  ],
  silaeCaveat:
    'Aucune connexion Silae n’est présentée comme déjà opérationnelle. La préparation des données de paie pour Silae dépend du paramétrage retenu. Des ressaisies peuvent rester nécessaires. L’outil s’adapte aux processus spécifiques du BTP, en complément des outils de gestion déjà utilisés dans l’entreprise.',
  benefitsTitle: 'Bénéfices attendus pour l’entreprise',
  benefits: [
    'Limiter les ressaisies administratives.',
    'Réduire les risques d’oubli.',
    'Faciliter les échanges entre chantier et bureau.',
    'Améliorer la traçabilité.',
    'Faciliter le suivi des coûts de main-d’œuvre.',
    'Simplifier la préparation des éléments de paie.',
  ],
  benefitsNote:
    'Ces bénéfices dépendent du processus réel de l’entreprise, de la qualité des saisies et de la relecture humaine. Aucun gain de temps chiffré n’est annoncé ici.',
  productionNote:
    'La mise en production d’un tel outil nécessite des tests, un paramétrage adapté, une gestion des droits d’accès, la protection des données des salariés et une validation par les professionnels concernés. L’automatisation administrative BTP visée ici porte sur la collecte, le contrôle et la préparation des éléments — pas sur le calcul automatique des salaires.',
  ctaTitle: 'Créez une application métier adaptée à votre entreprise du BTP.',
  ctaText:
    'Apprenez à transformer vos processus manuels en une première application métier testable, grâce à l’IA et sans compétence préalable en programmation.',
  ctaSrc: 'formation-niv10-dev-web-heures',
} as const;

export const NIV10_RELEVES_HEURES_MAQUETTE = {
  chantier: 'Halle Nord — réhabilitation (exemple)',
  periode: 'Semaine 49 · données fictives',
  equipes: [
    { nom: 'Équipe gros œuvre A', heures: '31 h 30', statut: 'Validé', tone: 'ok' as const },
    { nom: 'Équipe électricité C', heures: '22 h 00', statut: 'Soumis', tone: 'wait' as const },
    { nom: 'Équipe second œuvre B', heures: '36 h 15', statut: 'À corriger', tone: 'fix' as const },
  ],
  exportPreview: {
    title: 'Préparation de l’export paie',
    lignes: [
      { label: 'Heures validées', value: '53 h 30' },
      { label: 'Paniers (exemple)', value: '12' },
      { label: 'Heures supp. à contrôler', value: '2 h 00' },
      { label: 'Fichier illustratif', value: 'export-heures-exemple.csv' },
    ],
  },
} as const;
