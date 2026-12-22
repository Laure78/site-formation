# Guide administrateur — plateforme OFC

## Connexion

`/auth/connexion` puis `/admin`. Compte admin, allowlist et statut actif requis.

## Pilotage quotidien

- `/admin` : bonjour, sessions du jour, semaine, indicateurs cliquables.
- `/admin/actions` : file d’actions (formateur, lieu, participants, documents, clôture, invitations).
- `/admin/recherche` : apprenant, formateur, entreprise, formation, session, document.

## Sessions

La fiche `/admin/sessions/[id]` centralise les onglets 01 à 12, plus attestations, suivi et historique.

- Transitions de statut contrôlées.
- Présences : les lignes commencent « non renseigné ». Une présence n’est pas une signature.
- Duplication : n’emporte pas les invitations, présences, résultats ni documents personnels.
- Export du dossier : `/api/admin/sessions/[id]/export`.
- Import CSV participants : prénom, nom, e-mail. Un e-mail déjà connu réutilise la personne.

## Utilisateurs

- Formateurs : `/admin/formateurs/[id]` (onglets informations, compétences, planning, disponibilités, interventions, documents, accès).
- Apprenants : `/admin/apprenants` (recherche, import, invitations).
- Entreprises : `/admin/sessions/entreprises/[id]`.
- Invitations : `/admin/invitations`. Un envoi simulé n’est pas une preuve de livraison.

## Qualité

`/admin/qualite`, `/admin/satisfaction`, émargements. La plateforme suit des pièces ; elle ne garantit pas la conformité Qualiopi.

## E-mails

`EMAIL_MODE` absent = simulation. Ne passer à `live` qu’après recette et décision explicite.
