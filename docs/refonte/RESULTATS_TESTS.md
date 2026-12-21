# Résultats des vérifications — 21/12/2026

Branche de travail au moment des essais : `refonte/lot-1` (code local non déployé).  
Cible navigateur : `https://www.laureolivie.fr` (production).  
Aucune invitation envoyée, aucune migration appliquée, aucun jeu de recette fictif créé en production.

Ce document ne déclare aucune conformité Qualiopi, RGPD ou sécurité globale.

Identifiants masqués. Les e-mails complets ne sont pas recopiés ici.

## 1. Contenu réel de la base

Lecture service role, 21/12/2026. Hôte Supabase masqué.

### Profils

| Mesure | Valeur |
|---|---|
| Profils | 10 |
| Rôle `admin` | 3 |
| Rôle `formateur` | **0** |
| Rôle `apprenant` | 7 |
| `account_status = active` | 9 |
| `account_status = invited` | 1 |
| `account_status = disabled` | 0 |

Comptes staff (rôle `admin`, tous `active`) :

| Compte masqué | Allowlist locale (`.env.local` + fallback `contact@` / `recrutement@`) |
|---|---|
| `la***@yahoo.fr` | oui, depuis validation Laure du 21/12/2026 (`.env.local` uniquement) |
| `c***@laureolivie.fr` | oui |
| `r***@laureolivie.fr` | oui |

Décision Laure (21/12/2026 soir) : le compte `la***@yahoo.fr` entre dans l’allowlist. Ajouté à `ADMIN_ALLOWED_EMAILS` local. La variable Railway / production n’a pas été modifiée. Sans cet ajout en production, le déploiement du code lot 1 refuserait ce compte.

Le profil `invited` est un apprenant (`c***@ofc-creation-entrreprise.fr`, domaine tel qu’en base).

### Invitations apprenants

| Statut | Nombre |
|---|---|
| Total | 8 |
| `pending` | 1 |
| `accepted` | 3 |
| `expired` | 0 |
| `revoked` | 4 |
| `pending` dont `expires_at` déjà passé | **1** |

Le statut `pending` n’est pas passé automatiquement à `expired` tant qu’aucune nouvelle invitation n’est créée pour le même couple e-mail / formation (`lib/invitation.ts`). L’acceptation refuse déjà un jeton dont `expires_at` est dépassé, même si le statut reste `pending`.

### Formateurs extranet

| Mesure | Valeur |
|---|---|
| Dossiers `extranet_trainers` | 4, tous `onboarding` |
| Liés par `user_id` | 3, tous vers des profils `admin` |
| Non lié | 1 (`c***@gmail.com`) |
| `extranet_trainer_invitations` | **0** |

Il n’existe aucun profil `formateur`. Les trois dossiers liés appartiennent à des comptes administrateurs. Un dossier n’a pas de compte auth lié.

### Autres volumes LMS

| Table | Lignes |
|---|---|
| `enrollments` | 55 |
| `session_logs` | 183 |
| `courses` | 26 |
| `lesson_progress` | 28 |
| `satisfaction_surveys` | 0 |
| Utilisateurs distincts inscrits | 5 |
| Utilisateurs avec plus d’une inscription | 2 |

### Tables absentes du cache API

`training_sessions`, `training_companies`, `training_people`, `training_session_participants` : HTTP 404 `PGRST205` (« not in the schema cache »). La migration `063_training_ops.sql` n’est pas visible sur ce projet. La page production `/admin/sessions` renvoie une erreur serveur.

`is_training_admin` : RPC 404.  
`is_org_admin` et `is_staff` : RPC présentes (retour `false` pour un UUID nul).

## 2. RLS appliquée

### Ce qui a été vérifié

Clé **anon**, sans session :

| Table | Lignes visibles | Erreur |
|---|---|---|
| `profiles` | 0 | non |
| `invitations` | 0 | non |
| `extranet_trainers` | 0 | non |
| `extranet_trainer_invitations` | 0 | non |
| `enrollments` | 0 | non |
| `session_logs` | 0 | non |
| `lesson_progress` | 0 | non |
| `satisfaction_surveys` | 0 | non |
| `courses` publiés | 26 | non |
| `courses` non publiés | 0 | non |

Aucune écriture de test n’a été tentée (production).

### Ce qui n’a pas pu être listé

- Pas de `DATABASE_URL` : les policies `pg_policies` n’ont pas été dumpées.
- Pas de JWT `formateur` (0 profil de ce rôle) ni de JWT apprenant de recette.
- Application réelle de `084_hardening_lms_rls.sql` : **non prouvée**. Le commentaire de la migration dit de ne pas l’appliquer en production sans validation. Les tables opérationnelles de `063` sont absentes.
- `085_org_admin_least_privilege.sql` : fichier local lot 1, **non appliqué** depuis cette session (`docs/refonte/MIGRATIONS.md`).

Conclusion limitée : un visiteur anonyme ne lit pas les tables LMS sensibles testées. L’isolation formateur A / formateur B et apprenant A / apprenant B n’est pas démontrée en base.

## 3. Plafond de lignes Supabase (`max_rows`)

Les tables LMS sont toutes sous 1 000 lignes : le plafond n’y est pas observable.

Preuve sur `veille_ao.avis` (schéma `veille_ao`, 2 436 lignes) :

- requête `Range: 0-1999` → HTTP 206, `Content-Range: 0-999/2436`, **1 000** lignes renvoyées.

Le plafond PostgREST du projet est **1 000 lignes** par requête. Toute liste LMS qui charge une table sans pagination sera tronquée dès que le volume dépassera 1 000 (aujourd’hui `session_logs` = 183, sous le seuil).

## 4. SPF / DKIM / DMARC

Lecture DNS uniquement (Cloudflare). Aucun e-mail envoyé, aucun en-tête de message réel analysé.

| Enregistrement | Valeur observée |
|---|---|
| SPF `laureolivie.fr` | `v=spf1 ip4:109.234.164.110 +a +mx +ip4:109.234.163.0/24 ~all` |
| DMARC `_dmarc.laureolivie.fr` | `v=DMARC1; p=none; rua=mailto:contact@laureolivie.fr` |
| DKIM `resend._domainkey` | clé publique RSA présente |
| DKIM `default._domainkey` | clé publique RSA présente |
| MX | `mail.laureolivie.fr` |
| NS | `betty.ns.cloudflare.com`, `peyton.ns.cloudflare.com` |

Constats :

- Le SPF n’inclut ni `include:` Resend ni Amazon SES. Si les invitations partent de Resend avec un Return-Path hors des IP / MX listés, SPF peut échouer.
- DMARC est en **surveillance** (`p=none`), pas en quarantaine ni rejet.
- La présence des clés DKIM ne prouve pas qu’un message Resend est effectivement signé et aligné.
- `.env.local` : pas de `RESEND_API_KEY` ni `EMAIL_FROM`. La config d’envoi de production n’a pas été lue.

## 5. Textes Qualiopi 2026

Sources lues le 21/12/2026 :

- Décret n° 2026-728 du 1er août 2026, JO du 4 août 2026, Légifrance `JORFTEXT000054608509` (navigateur). Entrée en vigueur : **1er novembre 2026**.
- Guide de lecture Qualiopi, version novembre 2026 (V.10), PDF ministère.
- Page ministère « Référentiel national qualité | Guide de lecture Qualiopi », mise à jour 30/10/2026.
- Arrêté du 28 octobre 2026, extraits `JORFTEXT000055041105`.
- Article L. 6316-1 (extrait ; version affichée datée 2024 sur la source tierce).
- Article R. 6316-1 sur Code du travail numérique : texte des **7 critères** encore daté 01/01/2021. L’article Légifrance consolidé n’a pas pu être relu (403 hors navigateur). Les 7 critères cités par le ministère restent ceux du cadre Qualiopi.

### Cadre confirmé

- 7 critères, **33 indicateurs**. La numérotation 2019 est conservée.
- Colonnes du décret : L. 6313-1-1° actions de formation · 2° bilans · 3° VAE · 4° apprentissage.
- Indicateur **33** : croix uniquement sur L. 6313-1-4° (apprentissage). Guide V.10 : « 33 INDICATEUR SPECIFIQUE D’APPRECIATION (CFA) ». Le ministère écrit que la V.10 « apporte un meilleur suivi et accompagnement des apprentis (indicateur 33) ».
- Pour OFC, certifié **actions de formation** uniquement : l’indicateur 33 est hors catégorie. Justification à enregistrer au lot 6. Cela ne vaut pas constat de conformité.
- Indicateur **19** : commun aux 4 catégories. Référent pédagogique **au-delà d’un nombre d’intervenants fixé par arrêté**. Arrêté 28/10/2026, art. 10 : ce nombre est **huit**.
- Indicateur **20** : spécifique apprentissage. Seuil d’intervenants permanents : **50 %** (art. 11).
- Indicateur **27** : sous-traitance ou portage salarial, commun aux 4 catégories.
- Jusqu’au **31 décembre 2026**, un audit peut encore être conduit sur l’ancien ou le nouveau référentiel (arrêté, art. 11 bis ; page ministère).

Les numéros prioritaires du CDC (1-2, 4-12, 17-19, 21-27, 30-32) correspondent au décret 2026. Le texte officiel prime.

Aucun écran actuel ne stocke encore ce référentiel versionné (lot 6 non commencé).

## 6. Les 33 scénarios de recette

Jeu CDC (1 admin, 2 formateurs, 2 entreprises, 2 sessions, > 100 invitations, compte suspendu, invitation express) : **non créé**. Les essais ci-dessous portent sur la production réelle et sur le code local lot 1.

Légende : Réussi · Échec · Partiel · Bloqué · Non exécuté.

| N° | Scénario | Résultat | Preuve |
|---|---|---|---|
| 01 | Administratrice garde son accès | **Partiel** | Session production `c***@laureolivie.fr` : `/admin` s’ouvre, compteurs 7 / 26 / 55. Les deux autres comptes `admin` n’ont pas été connectés. Allowlist locale : `la***@yahoo.fr` ajouté après validation Laure ; connexion réelle de ce compte non rejouée. |
| 02 | Admin invite un formateur | **Échec** | Production `/admin/formateurs` : bouton « Créer le dossier », aucun e-mail. `inviteExtranetTrainerAction` insère seulement `extranet_trainers`. `extranet_trainer_invitations` = 0. Non soumis (pas d’écriture prod). |
| 03 | Un seul e-mail préparé | **Échec** | Aucun e-mail formateur n’est préparé. |
| 04 | Formateur active son espace | **Bloqué** | 0 profil `formateur`. Activation réelle non rejouée. |
| 05 | Formateur complète son dossier | **Partiel** | Espace formateur production du compte admin lié : dossier « complet à 0 % », 6 documents manquants. Ce n’est pas un formateur indépendant. |
| 06 | Formateur ne voit que ses missions | **Bloqué** | Aucune intervention planifiée sur le compte ouvert. 0 rôle `formateur`. Test local `assert-lot1-permissions` : OK sur fonctions fictives seulement. |
| 07 | Formateur sans droit admin général | **Bloqué** en prod | 0 rôle `formateur`. Code local lot 1 : `canAccessAdmin(formateur)` = false ; tests unitaires OK. Production encore sur le code déployé, non le lot 1 local. |
| 08 | Formateur ne voit pas le dossier d’un autre | **Bloqué** | Pas de deux comptes formateurs. RLS non testée avec JWT formateur. |
| 09 | Création de session | **Échec** | `/admin/sessions` : « This page couldn’t load », erreur serveur. Tables `training_*` absentes. Création non tentée. |
| 10 | Affectation du formateur | **Bloqué** | Dépend des sessions ops, indisponibles. |
| 11 | Import de plusieurs apprenants | **Non exécuté** | Boutons Import CSV / Plusieurs visibles. Aucun import lancé (écriture + e-mails). |
| 12 | Aperçu des invitations | **Échec** | Formulaire d’invitation apprenant présent, sans écran d’aperçu CDC. |
| 13 | Envoi simulé confirmé | **Échec** | `EMAIL_MODE` absent. Envoi réel dès que `RESEND_API_KEY` est lu. Aucun envoi de test. |
| 14 | Un accès par apprenant | **Non exécuté** | Pas de création de compte. |
| 15 | Compte existant garde ses formations | **Non exécuté** | Pas de réinvitation. |
| 16 | Invitation expirée traitée | **Partiel** | 1 invitation `pending` déjà expirée en base. `POST /api/invitation/accept` avec jeton factice → 400 « Invitation invalide ou expirée. » Jeton réel expiré / révoqué non rejoué (jetons non extraits). |
| 17 | Invitation révoquée inutilisable | **Partiel** | 4 invitations `revoked`. Acceptation refuse tout statut ≠ `pending`. Jeton révoqué réel non rejoué. Page `/invitation/<jeton factice>` : message générique, pas d’énumération d’état. |
| 18 | Double clic sans doublon | **Non exécuté** | Pas de soumission. |
| 19 | Échec d’envoi visible et récupérable | **Non exécuté** | Pas d’envoi. `.env.local` sans clé Resend. |
| 20 | Ressources conformes aux habilitations | **Échec** en prod | `/espace-apprenant` et `/supports` : **79** fichiers, catalogue entier. Le compte ouvert est admin ; le filtre par packs du lot 1 local n’est pas déployé. Pas de session apprenant simple pour prouver l’isolation. Tests unitaires lot 1 : OK. |
| 21 | Suspension effective | **Bloqué** | 0 compte `disabled` en base. Code local : connexion refuse `invited` / `disabled` ; tests unitaires OK. Non rejoué avec un vrai compte suspendu. |
| 22 | Exports réservés | **Partiel** | `/admin/qualite` et émargement s’ouvrent pour l’admin connecté. Export non téléchargé. Droit formateur non testable (0 formateur). Local : exports passent par `requireAdminAccess`. |
| 23 | Émargement rattaché au bon créneau | **Partiel** | Page `/admin/qualite/emargement` : choix formation + date, pas de créneau de session ops. Feuille non générée. |
| 24 | Relances arrêtées après réponse | **Non exécuté** | Automatisations visibles en lecture seule. Aucune relance déclenchée. |
| 25 | Session reportée sans ancien rappel | **Bloqué** | Sessions ops indisponibles. |
| 26 | Preuves Qualiopi bien rattachées | **Échec** | `/admin/qualite` : exports LMS génériques, 0 questionnaire satisfaction. Pas de dossier de preuves par session. |
| 27 | Compteurs exacts | **Réussi** | Dashboard et `/admin/apprenants` : 7 apprenants, 6 actifs, 1 en attente, 26 formations, 55 inscriptions — alignés sur la base. Qualité : 55 inscriptions, 0 questionnaire. |
| 28 | Listes au-delà de 100 invitations | **Bloqué** | 8 invitations en base. Le code charge encore `.limit(100)`. Plafond API 1 000 confirmé, sans jeu > 100. |
| 29 | Usage confortable sur téléphone | **Partiel** | `/admin` à 390 px : menu burger, cartes compteurs lisibles. `/admin/sessions` en erreur. Invitation express absente. Autres largeurs CDC non toutes rejouées. |
| 30 | Pages publiques intactes | **Réussi** | `/` et `/formations` : HTTP 200, titres catalogue / organisme. Pied : SIRET `905 244 281 00028`, NDA, Qualiopi actions de formation. |
| 31 | Invitation express le jour J, < 5 min | **Échec** | Aucune invitation express dans le code ni sur `/admin/sessions` (page en erreur). |
| 32 | Formateur sans droit : pas de bouton express, refus serveur | **Bloqué** | Fonctionnalité absente. 0 formateur. |
| 33 | Invitation express dans l’historique et « à régulariser » | **Échec** | Fonctionnalité absente. |

### Tests automatisés locaux (lot 1 en cours)

| Commande | Résultat 21/12/2026 |
|---|---|
| `npm run test:auth-access` | OK (`formateur → admin refusé`) |
| `npm run test:lot1-permissions` | OK (identités fictives, sans base) |
| `npm run test:invitation-secure` | OK |
| `npm run test:lms-automation` | OK |

Ces tests ne remplacent pas la recette navigateur ni la RLS avec de vrais JWT.

## 7. Parcours navigateur authentifié

Session déjà ouverte en production (compte administrateur allowlist, aussi lié à un dossier extranet). Parcours en lecture seule.

| Étape | Observation |
|---|---|
| `/admin` | Dashboard accessible. 7 apprenants, 2 actifs 30 j, 26 formations, 55 inscriptions, complétion 4 %. |
| `/admin/apprenants` | Liste, invitation unitaire, import, 1 invitation à renvoyer. Aucun envoi cliqué. |
| `/admin/formateurs` | 4 dossiers. Formulaire « Créer le dossier », pas d’e-mail d’invitation. |
| `/admin/sessions` | Erreur serveur. |
| `/admin/qualite` | Exports CSV, 0 satisfaction. Formulation d’écran « justifier la conformité » : le logiciel ne peut pas attester une conformité. |
| `/admin/qualite/emargement` | Formulaire formation + date. Non généré. |
| `/espace-formateurs` | Redirigé vers interventions. Dossier 0 %, aucune session confiée. |
| `/espace-apprenant` | 26 formations listées pour ce compte. Supports : 79 fichiers. |
| `/invitation/<jeton factice>` | Lien invalide, message générique. |
| `/formations` | Catalogue public OK, y compris à 390 px. |
| API `POST /api/admin/apprenants` sans cookie | 401. |
| API `POST /api/invitation/accept` jeton factice | 400 générique. |

Non parcouru : connexion d’un apprenant simple, d’un formateur `role = formateur`, d’un compte suspendu ; déconnexion volontaire (session conservée).

## 8. Encore non prouvé

- Policies RLS nominatives et isolation JWT formateur / apprenant.
- Application de `084` et `085`.
- Alignement SPF/DKIM d’un message Resend réel.
- Allowlist admin réellement déployée en production / Railway.
- Recette complète des 33 scénarios avec le jeu fictif CDC, hors production.
- Texte consolidé Légifrance de R. 6316-1 (page tierce 2021 seulement).
- Lots 2 à 7 : invitations e-mail, sessions ops, invitation express, référentiel Qualiopi versionné.
- Application `063` puis `085` : autorisée sur staging, bloquée faute de projet staging.
- Compte `formateur` de test : autorisé hors production, non créé (seul le projet production est configuré).

## 9. Décisions Laure — 21/12/2026

1. Compte admin `la***@yahoo.fr` : **oui**, il entre dans l’allowlist.
2. Appliquer `063` puis `085` sur staging avant recette JWT : **oui**. Non exécuté : aucun staging.
3. Créer un compte `formateur` de test hors production : **oui**. Non exécuté : aucune base hors production.
4. `084_hardening_lms_rls.sql` en production : toujours non prouvé.
