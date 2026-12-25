/**
 * Cas d’application commercial — relevés d’heures chantier (fiche application métier BTP).
 * Données de maquette : fictives, exemple pédagogique uniquement.
 */

export const NIV10_RELEVES_HEURES_CAS = {
  eyebrow: 'Cas pratique principal',
  title: 'Du relevé d’heures papier à une application accessible sur smartphone',
  accroche:
    'Exemple de projet pouvant être étudié pendant la formation. Chaque participant part de son propre processus. Les écrans ci-dessous illustrent une application fictive.',
  intro: [
    'Vos chefs de chantier transmettent encore leurs relevés d’heures papier par WhatsApp ? Votre service administratif doit ensuite récupérer les photos, vérifier les informations, relancer les équipes et ressaisir les données ?',
    'La formation montre comment cadrer, construire et préparer la mise en ligne d’une application adaptée à votre organisation, sans savoir programmer.',
  ],
  pedagogicalLead:
    'Exemple d’application — données fictives. Cette maquette n’est pas un outil en service et n’est reliée à aucun logiciel de paie.',
  avant: {
    title: 'Aujourd’hui',
    items: [
      'Feuilles d’heures papier.',
      'Photographies envoyées sur WhatsApp.',
      'Ressaisies administratives.',
      'Informations manquantes.',
      'Relances auprès des équipes.',
      'Difficultés de consolidation.',
    ],
  },
  apres: {
    title: 'Avec une application métier',
    items: [
      'Saisie depuis le chantier.',
      'Sélection du salarié et du chantier.',
      'Contrôles de cohérence.',
      'Validation par le responsable.',
      'Centralisation des informations.',
      'Préparation des exports pour la paie.',
    ],
  },
  mockupCaption:
    'Exemple d’application — données fictives. Maquette illustrative d’un relevé d’heures chantier. Elle n’est pas reliée à un logiciel de paie.',
  featuresTitle: 'Fonctionnalités possibles de cette application',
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
      ],
    },
    {
      id: 'paie',
      title: 'Préparer la paie',
      items: [
        'Consolidation des heures validées.',
        'Signalement des heures supplémentaires à contrôler.',
        'Export des éléments variables de paie.',
        'Préparation de leur transmission au gestionnaire de paie.',
      ],
    },
  ],
  processTitle: 'Fonctionnement en six étapes',
  processSteps: [
    { id: 'salarie', role: 'Salarié', label: 'Saisie des heures' },
    { id: 'chef', role: 'Chef de chantier', label: 'Vérification' },
    { id: 'cdt', role: 'Conducteur de travaux', label: 'Validation' },
    { id: 'assistante', role: 'Assistante', label: 'Consolidation' },
    { id: 'paie', role: 'Gestionnaire de paie', label: 'Export' },
    { id: 'direction', role: 'Direction', label: 'Suivi des indicateurs' },
  ],
  processNote:
    'Les utilisateurs terrain accèdent à l’application sur téléphone, sans compte IA. Chaque étape reste sous le contrôle d’un professionnel.',
  silaeTitle: 'Préparer les données de paie, sans connexion déjà en place',
  silaeLead:
    'Préparez les heures et les éléments variables de paie pour leur transmission à votre gestionnaire de paie ou leur intégration dans un logiciel comme Silae, sous réserve de compatibilité et de paramétrage.',
  silaeModesTitle: 'Selon le projet, la formation distingue notamment',
  silaeModes: [
    'Export Excel ou CSV.',
    'Fichier d’import compatible avec le logiciel cible, si celui-ci accepte ce format.',
    'Connexion API éventuelle, si les accès, autorisations et fonctionnalités nécessaires sont disponibles.',
    'Calcul effectif des salaires : hors périmètre de l’application.',
  ],
  silaeCaveat:
    'Aucune connexion Silae n’est présentée comme déjà opérationnelle. La préparation des données de paie pour Silae dépend du paramétrage retenu. Des ressaisies peuvent rester nécessaires.',
  productionNote:
    'La mise en service d’un tel outil nécessite des tests, un paramétrage adapté, une gestion des droits d’accès, la protection des données des salariés et une validation par les professionnels concernés. L’automatisation visée porte sur la collecte, le contrôle et la préparation des éléments — pas sur le calcul automatique des salaires.',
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
