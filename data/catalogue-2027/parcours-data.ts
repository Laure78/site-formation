/** Données brutes des 7 parcours — sans dépendance modules (évite cycles d’import). */
import type { CatalogueParcours } from './types';

export const PARCOURS_CATALOGUE_2027: readonly CatalogueParcours[] = [
  {
    id: 'dirigeant-pme-btp',
    slug: 'dirigeant-pme-btp',
    metierId: 'dirigeant',
    titre: 'Dirigeant de PME BTP',
    benefice: 'Piloter prix, marges, trésorerie et équipes, puis définir les usages IA prioritaires.',
    objectif:
      'Piloter les prix, les marges, la trésorerie et les équipes, puis définir les usages IA prioritaires.',
    publicCible: 'Dirigeants, associés, futurs repreneurs.',
    prerequis: 'Responsabilité de direction ou projet de reprise d’entreprise BTP.',
    competencesVisees: [
      'Calculer et fixer ses prix',
      'Piloter les marges chantier par chantier',
      'Organiser la trésorerie',
      'Préparer négociations et relances',
      'Manager une équipe de chantier',
      'Piloter l’IA : organisation de chantier et prévention documentaire comme cas d’usage (règles et validation)',
      'Préparer règles d’usage et plan de déploiement IA',
    ],
    etapes: [
      {
        moduleCode: 'DIR-01',
        competence: 'Calculer ses prix de revient et fixer ses prix de vente',
        exercice:
          'Calcul de prix de revient + contrôle assisté par IA (tableur) avec validation humaine des montants',
        livrable: 'Grille prix de revient / prix de vente + grille de contrôle',
      },
      {
        moduleCode: 'DIR-02',
        competence: 'Piloter ses marges chantier par chantier',
        exercice:
          'Analyse de marge fil rouge + synthèse de pilotage assistée (écarts, hypothèses, actions)',
        livrable: 'Tableau de pilotage des marges + note d’aide à la décision',
      },
      {
        moduleCode: 'DIR-03',
        competence: 'Organiser sa trésorerie et anticiper ses besoins',
        exercice:
          'Prévisionnel de trésorerie + modèles de relance assistés (grille avant envoi)',
        livrable: 'Outil de suivi + checklist + modèles de courrier',
      },
      {
        moduleCode: 'COM-02',
        competence: 'Préparer ses négociations et organiser ses relances',
        exercice: 'Plan de relance et simulation',
        livrable: 'Grille de préparation à la négociation',
      },
      {
        moduleCode: 'MAN-02',
        competence: 'Manager une équipe de chantier',
        exercice: 'Cas de management d’équipe',
        livrable: 'Plan de management d’équipe',
      },
      {
        moduleCode: 'DIR-05',
        competence: 'Piloter l’IA : règles d’usage et plan de déploiement',
        exercice:
          'Cartographie usages / données autorisées + règles d’usage et feuille de route 90 jours',
        livrable: 'Plan de déploiement IA + matrice de confidentialité',
      },
    ],
  },
  {
    id: 'charge-affaires-btp',
    slug: 'charge-affaires-btp',
    metierId: 'charge-affaires',
    titre: 'Chargé d’affaires BTP',
    benefice: 'Structurer le chiffrage, la réponse commerciale et le suivi de l’affaire.',
    objectif: 'Structurer le chiffrage, la réponse commerciale et le suivi de l’affaire.',
    publicCible: 'Chargés d’affaires, économistes et commerciaux.',
    prerequis: 'Pratique du chiffrage ou de la réponse aux consultations.',
    competencesVisees: [
      'Construire des devis clairs et rentables',
      'Négocier et relancer',
      'Répondre aux marchés publics',
      'Rédiger un mémoire technique',
      'Suivre avenants et réclamations',
      'Piloter les marges par chantier',
    ],
    etapes: [
      {
        moduleCode: 'COM-01',
        competence: 'Construire des devis clairs et rentables',
        exercice: 'Restructuration d’un devis',
        livrable: 'Trame de devis rentable',
      },
      {
        moduleCode: 'COM-02',
        competence: 'Préparer négociations et relances',
        exercice: 'Plan de relance',
        livrable: 'Grille de négociation',
      },
      {
        moduleCode: 'COM-03',
        competence: 'Répondre aux marchés publics',
        exercice: 'Analyse DCE',
        livrable: 'Checklist candidature',
      },
      {
        moduleCode: 'COM-04',
        competence: 'Rédiger un mémoire technique',
        exercice: 'Section de mémoire technique',
        livrable: 'Plan et section rédigée',
      },
      {
        moduleCode: 'COM-05',
        competence: 'Suivre avenants, TS et réclamations',
        exercice: 'Dossier d’avenant',
        livrable: 'Trame de suivi avenants',
      },
      {
        moduleCode: 'DIR-02',
        competence: 'Piloter les marges chantier',
        exercice: 'Analyse de marge',
        livrable: 'Tableau de marges',
      },
    ],
  },
  {
    id: 'conducteur-de-travaux',
    slug: 'conducteur-de-travaux',
    metierId: 'conducteur-travaux',
    titre: 'Conducteur de travaux',
    benefice: 'Préparer, suivre et coordonner une opération jusqu’à la réception.',
    objectif: 'Préparer, suivre et coordonner une opération jusqu’à la réception.',
    publicCible: 'Conducteurs, aides-conducteurs et chefs de chantier en évolution.',
    prerequis: 'Expérience chantier ou accompagnement d’un conducteur.',
    competencesVisees: [
      'Préparer un chantier de la passation à l’ouverture',
      'Organiser la préparation de chantier avec l’IA (documents, checklist, planning)',
      'Planifier et actualiser les délais avec l’IA',
      'Suivre les coûts et les écarts',
      'Utiliser l’IA dans le suivi documentaire et les tableaux d’actions',
      'Contribuer à la préparation documentaire de la prévention',
      'Préparer la réception',
      'Manager une équipe de chantier',
    ],
    etapes: [
      {
        moduleCode: 'TRA-01',
        competence: 'Préparer et organiser un chantier (passation → ouverture)',
        exercice: 'Dossier de passation / ouverture + checklist IA contrôlée',
        livrable: 'Checklist de préparation et ressources à vérifier',
      },
      {
        moduleCode: 'TRA-02',
        competence: 'Planifier les travaux et coordonner avec l’IA',
        exercice: 'Planning, scénarios d’actualisation face à un aléa',
        livrable: 'Planning prévisionnel et plan d’actions',
      },
      {
        moduleCode: 'TRA-03',
        competence: 'Suivre les coûts',
        exercice: 'Analyse d’écarts',
        livrable: 'Tableau de suivi des coûts',
      },
      {
        moduleCode: 'NUM-07',
        competence: 'IA : suivi documentaire, organisation et actions',
        exercice: 'CCTP → CR → tableau d’actions ; assistant métier cadré',
        livrable: 'Méthode IA de suivi + plan d’actions',
      },
      {
        moduleCode: 'TRA-05',
        competence: 'Préparer la réception',
        exercice: 'Plan de réception',
        livrable: 'Checklist réception / DOE',
      },
      {
        moduleCode: 'MAN-02',
        competence: 'Manager une équipe de chantier',
        exercice: 'Cas de management',
        livrable: 'Plan de management',
      },
    ],
  },
  {
    id: 'assistant-de-gestion-btp',
    slug: 'assistant-travaux',
    metierId: 'assistant-gestion',
    titre: 'Assistant de gestion BTP',
    benefice: 'Organiser l’administratif, la facturation et les outils de gestion.',
    objectif: 'Organiser l’administratif, la facturation et les outils de gestion.',
    publicCible: 'Assistants, secrétaires techniques et gestionnaires.',
    prerequis: 'Pratique de l’administratif BTP ou projet d’évolution vers ces missions.',
    competencesVisees: [
      'Bases de l’IA pour les documents professionnels',
      'Gérer l’administratif chantier',
      'Préparer la facturation électronique',
      'Calculer les prix de revient',
      'Organiser recrutement et intégration',
      'Utiliser Excel pour le suivi',
    ],
    etapes: [
      {
        moduleCode: 'NUM-01',
        competence: 'Les bases de l’IA',
        exercice: 'Cas documents BTP',
        livrable: 'Méthode de formulation',
      },
      {
        moduleCode: 'ADM-01',
        competence: 'Administratif chantier',
        exercice: 'Dossier d’affaire',
        livrable: 'Trame situations / pièces',
      },
      {
        moduleCode: 'ADM-02',
        competence: 'Facturation électronique',
        exercice: 'Cartographie du circuit',
        livrable: 'Plan de préparation',
      },
      {
        moduleCode: 'DIR-01',
        competence: 'Prix de revient',
        exercice: 'Calcul de prix',
        livrable: 'Grille de prix',
      },
      {
        moduleCode: 'ADM-03',
        competence: 'Recrutement et intégration',
        exercice: 'Annonce + trame d’entretien',
        livrable: 'Kit recrutement',
      },
      {
        moduleCode: 'NUM-05',
        competence: 'Excel suivi et gestion',
        exercice: 'Classeur de suivi',
        livrable: 'Modèle Excel',
      },
    ],
    varianteOptionnelle: {
      label: 'Après positionnement, retrait possible des bases de l’IA',
      modulesRetires: ['NUM-01'],
    },
  },
  {
    id: 'referent-ia-btp',
    slug: 'referent-ia-btp',
    metierId: 'referent-ia',
    titre: 'Référent IA BTP',
    benefice:
      'Structurer les usages de l’IA, créer un outil métier et préparer son déploiement.',
    objectif:
      'Structurer les usages de l’IA, créer un outil métier et préparer son déploiement.',
    publicCible: 'Référents IA, dirigeants et profils métier chargés du déploiement.',
    prerequis: 'Les bases de l’IA ou niveau équivalent.',
    competencesVisees: [
      'IA et appels d’offres',
      'Maîtriser Claude pour le BTP',
      'Créer une application métier (variante 14 h)',
      'Cas pratiques : assistants organisation de chantier et prévention documentaire',
      'Préparer règles d’usage et plan de déploiement',
    ],
    etapes: [
      {
        moduleCode: 'NUM-02',
        competence: 'IA et appels d’offres',
        exercice: 'Dossier DCE fil rouge',
        livrable: 'Méthode IA AO',
      },
      {
        moduleCode: 'NUM-03',
        competence: 'Maîtriser Claude AI',
        exercice: 'Project et skill métier',
        livrable: 'Bibliothèque de trames Claude',
      },
      {
        moduleCode: 'NUM-04',
        competence: 'Créer une application métier (niveau 3 · 14 h)',
        exercice: 'Prototype approfondi, tests et documentation',
        livrable: 'Prototype testé documenté',
      },
      {
        moduleCode: 'DIR-05',
        competence: 'Piloter l’IA dans l’entreprise',
        exercice: 'Règles d’usage et plan',
        livrable: 'Plan de déploiement',
      },
    ],
    initiationComplementaire: {
      label: 'Initiation complémentaire éventuelle (Les bases de l’IA)',
      moduleAjoute: 'NUM-01',
    },
  },
  {
    id: 'maitre-oeuvre',
    slug: 'maitre-oeuvre',
    metierId: 'maitre-oeuvre',
    titre: 'Maître d’œuvre · MOE',
    benefice:
      'Consolidez les bases IA, maîtrisez les usages documentaires MOE, puis prototype d’application métier pour centraliser vos suivis — sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.',
    objectif:
      'Progresser sur trois modules complémentaires : initiation IA, usages documentaires MOE (fiche maîtrise d’œuvre) et prototype d’application métier — toujours avec validation humaine.',
    publicCible:
      'Maîtres d’œuvre de conception et d’exécution, MOE, bureaux d’études, économistes de la construction, pilotes OPC, conducteurs de travaux MOE et assistants travaux.',
    prerequis:
      'Utilisation courante des outils numériques ; exposition aux dossiers et processus MOE. Le module d’initiation IA ou un positionnement équivalent précède les usages documentaires.',
    competencesVisees: [
      'Formuler des prompts et une charte d’usage IA adaptés au cabinet MOE',
      'Analyser dossiers de consultation, structurer CCTP et DPGF, comparer les offres',
      'Rédiger comptes rendus, ordres de service, suivre visas, réserves et DOE',
      'Développer une première version testable d’application métier sans coder manuellement',
    ],
    etapes: [
      {
        moduleCode: 'NUM-01',
        competence: 'Les bases de l’IA pour le BTP',
        exercice: 'Cas documents MOE anonymisés — formulation et contrôle',
        livrable: 'Méthode CRAFT et charte d’usage courte',
      },
      {
        moduleCode: 'NUM-08',
        competence: 'IA et maîtrise d’œuvre',
        exercice: 'Fil rouge CR, réserves et pièces administratives',
        livrable: 'Trames IA pour la maîtrise d’œuvre',
      },
      {
        moduleCode: 'NUM-04',
        competence: 'Créer des applications métier BTP avec l’IA',
        exercice: 'Prototype de suivi des réserves ou visas',
        livrable: 'Première version testable d’une application métier',
      },
    ],
  },
  {
    id: 'amo-btp',
    slug: 'amo-btp',
    metierId: 'amo-btp',
    titre: 'AMO BTP',
    benefice:
      'De l’initiation IA à l’assistance à maîtrise d’ouvrage et à l’analyse d’appels d’offres — parcours modulaire IDF.',
    objectif:
      'Renforcer les missions AMO/MOA : synthèse documentaire, suivi de dossiers et réponse aux consultations avec l’IA, toujours validée par le métier.',
    publicCible: 'AMO, MOA, chargés de mission maîtrise d’ouvrage et profils pilotage opération.',
    prerequis: 'Mission ou exposition aux dossiers de consultation / suivi MOA ; Les bases de l’IA en entrée conseillées.',
    competencesVisees: [
      'Bases IA pour documents professionnels',
      'Synthèses et suivi AMO assistés',
      'Analyse de DCE et structuration de réponse',
    ],
    etapes: [
      {
        moduleCode: 'NUM-01',
        competence: 'Les bases de l’IA pour le BTP',
        exercice: 'Cas documents MOA anonymisés',
        livrable: 'Méthode de formulation et contrôle',
      },
      {
        moduleCode: 'NUM-10',
        competence: 'IA et assistance à maîtrise d’ouvrage',
        exercice: 'Dossier AMO fil rouge (synthèses, CR, tableaux)',
        livrable: 'Trames IA pour missions AMO',
      },
      {
        moduleCode: 'NUM-02',
        competence: 'IA et appels d’offres',
        exercice: 'Analyse DCE et structuration de réponse',
        livrable: 'Méthode IA pour appels d’offres',
      },
    ],
  },
] as const;
