# Inventaire des fonctionnalités — plateforme OFC

Date : 22/12/2026. Routes constatées dans le dépôt. Légende : **OK** opérationnel, **PARTIEL**, **ABSENT**, **DÉCORATIF**.

## Espace administrateur

| Action / écran | Attendu | Réel | État |
|---|---|---|---|
| Connexion admin | Allowlist + rôle admin | `loginWithPassword` + garde layout | OK (code) |
| Tableau de bord `/admin` | Pilotage jour / semaine, KPI cliquables | Compteurs LMS + sessions, KPI cliquables vers listes génériques | PARTIEL |
| `/admin/mon-espace` | Organisation personnelle | Tâches, agenda, listes | OK (orga, hors LMS) |
| Menu | PILOTAGE / FORMATIONS / UTILISATEURS / QUALITÉ / PARAMÈTRES | Structure proche, libellés différents ; prospection et recrutement conservés | PARTIEL |
| Recherche globale | Apprenant, formateur, entreprise, formation, session, document | Absente | ABSENT |
| Actions à réaliser | File d’actions avec échéance | Bloc de liens sur `/admin` ; alertes sur tableau de bord sessions | PARTIEL |
| Liste sessions | Filtres, pagination | Oui | OK |
| Créer session | Formulaire | `/admin/sessions/nouvelle` | OK si tables `training_*` |
| Fiche session | 12 onglets CDC | 11 onglets, composition différente | PARTIEL |
| Dupliquer session | Sans invitations / présences / résultats | `duplicateTrainingSession` copie programme, optionnellement entreprise / formateur / supports | PARTIEL |
| Changer statut | Transitions métier | Select libre | PARTIEL |
| Affecter formateur | Onglet dédié | Select dans Planning (`primaryTrainerId`) | PARTIEL |
| Participants | Ajout, import, changement de session | Ajout unitaire, retrait | PARTIEL |
| Invitations session | Centre + relance | Boutons par participant / tous | PARTIEL |
| Présences | Saisie présent / absent | Création de feuille, toutes les lignes `present` | DÉCORATIF / dangereux |
| Évaluations session | Suivi avant / chaud / froid | Texte placeholder | ABSENT |
| Satisfaction session | Onglet dédié | Panneau dans Participants | PARTIEL |
| Documents session | Dépôt, statut, export | Liste titre / catégorie / statut | PARTIEL |
| Bilan | Consultation admin | Formulaire 9 champs | PARTIEL |
| Clôture | Contrôles + forçage | Oui | PARTIEL |
| Catalogue formations | CRUD | `/admin/formations` | OK |
| `/admin/cours/nouveau` | Création | Bouton sans action | DÉCORATIF |
| Éditeur de leçon | Blocs, brouillon, publication | `LessonBlockEditor` | PARTIEL (riche) |
| Dupliquer formation | Copie réelle | Implémenté (passe V4 précédente) | OK (code) |
| Médiathèque / prompts | Bibliothèque | Pages présentes | PARTIEL |
| Liste apprenants | Recherche, filtres, import, export, masse | Oui, filtre client | PARTIEL |
| Fiche apprenant | Inscriptions, suspension | Oui | PARTIEL |
| Liste formateurs | Recherche, pagination | Tableau, N+1 | PARTIEL |
| Fiche formateur | Onglets CDC | Sections empilées | PARTIEL |
| Inviter formateur | E-mail traçable | Action + simulation | OK (code, e-mail simulé) |
| Entreprises | Fiche complète | Création + liste | PARTIEL |
| Centre invitations | Statuts, relance, révocation | Oui ; entreprise/session vides | PARTIEL |
| Historique e-mails | Persistant | Mémoire processus | PARTIEL |
| Satisfaction | Liste, paramètres, modèles | Oui | PARTIEL |
| Qualité / émargement LMS | Export | `/admin/qualite`, `/admin/qualite/emargement` | PARTIEL |
| Disponibilités | Admin | `/admin/disponibilites` | OK (code) |
| MFA | Enrôlement | `/admin/mfa`, non obligatoire | PARTIEL |
| Prospection / recrutement | Conservés | Présents | OK |

## Espace formateur

| Action | Attendu | Réel | État |
|---|---|---|---|
| Connexion | `/espace-formateurs/connexion` | Oui | OK |
| Accueil « Bonjour » | Prochaine intervention, actions | Redirection vers interventions | ABSENT |
| Planning | Vue planning | `/agenda` redirige | ABSENT |
| Interventions | Liste + détail | Oui | PARTIEL |
| Participants autorisés | Liste nominative limitée | Non affichés dans l’extranet | ABSENT |
| Présences | Saisie | Dépôt de fichier feuille | PARTIEL |
| Supports | Affectés à la session | Compteur en liste ; page Supports / kits | PARTIEL |
| Mode animation / projection | Sans données perso | Absent | ABSENT |
| Disponibilités | Saisie formateur | Absent côté extranet | ABSENT |
| Documents | Dépôt | Oui | OK |
| Bilan | Brouillon / transmission | Compte rendu texte sur la mission | PARTIEL |
| Profil | Formulaire | Redirect documents ; `ProfilForm` orphelin | PARTIEL |
| Assistance | Page d’aide | Absente | ABSENT |

## Espace apprenant

| Action | Attendu | Réel | État |
|---|---|---|---|
| Accueil personnalisé | Prochaine formation, lieu, formateur | Cartes formations LMS, % | PARTIEL |
| Navigation CDC | 8 entrées | Tableau de bord, supports, prompts, mon espace, communauté | PARTIEL |
| Lecteur | Reprise, PDF, prompts | Préc./suiv., PDF, copie prompt ; démarre à la 1re leçon | PARTIEL |
| Positionnement / satisfaction | Questionnaires | Bandeaux dans le lecteur | PARTIEL |
| Attestation | Téléchargement | Page impression si 100 % | PARTIEL |
| Documents | Liste autorisée | Supports | PARTIEL |
| Aide | Page | Absente dédiée | ABSENT |
| Onglets « En attente » / « Toutes les offres » | Contenus | Compteurs à 0 | DÉCORATIF |

## Auth / invitations

| Action | État |
|---|---|
| Mot de passe | OK |
| Mot de passe oublié | OK (réponse neutre) |
| Activation invitation apprenant / formateur | OK (code) |
| Compte invited / disabled à la connexion mot de passe | OK |
| Message `compte-inactif` à l’écran | ABSENT |
| Callback OAuth : compte inactif | ABSENT |
| Portail déjà connecté : MFA + statut | PARTIEL |
| Simulation e-mail | OK |
| Livraison confirmée | Non : le mode simulé ne doit pas être présenté comme délivré |

## Boutons et écrans à ne pas laisser fictifs

- `/admin/cours/nouveau` — bouton sans enregistrement.
- Onglet Évaluations de la fiche session — texte seul.
- Filtre étiquettes formations — `disabled` « Bientôt disponible ».
- Campagnes / e-mails prospection — messages V2 (hors LMS, à conserver sans les présenter comme LMS).
