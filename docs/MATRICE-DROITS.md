# Matrice des droits — plateforme OFC

Date : 22/12/2026. Décrit le **code actuel**, pas une preuve RLS en production.  
Les migrations `085`+ ne sont pas prouvées appliquées en production.

Légende : L lecture, C création, M modification, S suppression, T téléchargement, E export.  
« Serveur » = contrôle applicatif. « RLS » = policy SQL prévue dans les migrations.

## Rôles

| Rôle | Espace | Condition d’accès |
|---|---|---|
| Administrateur | `/admin` | `profiles.role = admin` + e-mail allowlist + compte actif |
| Formateur | `/espace-formateurs` | Dossier `extranet_trainers` lié ou e-mail correspondant + compte actif. Rôle `formateur` **ou** dossier extranet. N’ouvre pas `/admin`. |
| Apprenant | `/espace-apprenant` | Compte actif. Inscription pour un cours. |
| Anonyme | Vitrine | Pas d’accès LMS privé |

Compte `invited` ou `disabled` : connexion mot de passe refusée ; layouts apprenant redirigent. Callback OAuth et portail déjà connecté : contrôle incomplet (voir audit V4-05).

## Administrateur

| Ressource | L | C | M | S | T | E | Contrôle |
|---|---|---|---|---|---|---|---|
| Formations LMS | oui | oui | oui | oui | oui | — | `requireAdminAccess` |
| Sessions `training_*` | oui | oui | oui | oui (après archive si clôturée) | docs partiels | listes | admin + service role |
| Apprenants | oui | invitation | suspension | progression reset | — | CSV/Excel | admin |
| Formateurs extranet | oui | invitation | oui | — | docs | JSON/ZIP fiche | admin |
| Entreprises clientes | oui | oui | non (pas de fiche) | non | — | — | admin |
| Invitations | oui | oui | relance / révocation | — | — | historique mémoire | admin |
| Supports / fichiers cours | oui | upload | oui | — | oui | — | admin ou formateur habilité |
| Qualité / émargement LMS | oui | feuilles | — | — | — | CSV | admin (`isAdmin`, plus formateur) |
| Satisfaction | oui | envoi simulé/live | paramètres | — | — | — | admin |
| Prospection / recrutement | oui | oui | oui | selon module | CV | — | garde organisation |

## Formateur

| Ressource | L | C | M | S | T | E | Contrôle |
|---|---|---|---|---|---|---|---|
| Ses missions | oui | — | préparation, compte rendu | — | pièces | — | `requireExtranetTrainerAccess` |
| Missions d’un autre | non | — | — | — | — | — | filtre trainer |
| Participants session | non dans l’UI extranet | — | — | — | — | — | écart CDC |
| Présences | dépôt fichier | — | — | — | — | — | pas de grille nominative |
| Cours LMS de sessions confiées | oui | — | — | — | fichiers | — | `trainerCanAccessCourseId` |
| Cours sans session confiée | non | — | — | — | — | — | code 22/12 |
| Dossier / documents personnels | oui | dépôt | profil limité | — | URL signée | — | bucket privé |
| Dossiers des autres formateurs | non (code + 085) | — | — | — | — | — | RLS 085 non prouvée en prod |
| `/admin` | non | — | — | — | — | — | lot 1 |

## Apprenant

| Ressource | L | C | M | S | T | E | Contrôle |
|---|---|---|---|---|---|---|---|
| Ses inscriptions | oui | — | — | — | — | — | session + enrollment |
| Cours non inscrit | non | — | — | — | — | — | `userHasCourseAccess` |
| Progression / quiz | oui | soumission | — | — | — | — | API + user id session |
| Supports des formations inscrites | oui | — | — | — | oui | — | filtre packs |
| Supports hors inscription | non | — | — | — | non | — | lot 1 |
| Résultats d’un autre apprenant | non | — | — | — | — | — | RLS enrollments / progress |
| Attestation | si 100 % | — | — | — | impression | — | page attestation |
| Profil autorisé | oui | — | limité | — | — | — | espace compte |

## Points de vigilance

- `createAdminClient` contourne la RLS : chaque action serveur doit revérifier le rôle.
- Unicité de rôle : `profiles.role` unique. Cumul admin+formateur seulement si le compte est `admin` **et** dossier extranet.
- Isolation entreprise : non implémentée dans le LMS (ressources par inscription formation, pas par entreprise). Session interentreprises : les apprenants d’entreprises distinctes ne doivent pas voir les coordonnées des autres — aujourd’hui l’extranet n’affiche pas les participants ; l’admin voit tout.
- Documents personnels formateur : bucket `extranet-formateurs` privé.
- Ne jamais traiter une case de présence comme une signature d’émargement.
