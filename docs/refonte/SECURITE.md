# Sécurité applicative — plateforme OFC

Date : 21/12/2026. Branche : `securite/2026-12-21` (créée depuis `refonte/lot-2`, dernière branche de lot terminée ; `AVANCEMENT.md` ne nommait aucune recette validée).  
Projet visé par `.env.local` : hôte `xzwxtocaqffzwuylxvzl.supabase.co` (**production**). Aucune requête ni écriture sur cette base pendant cet audit.  
`EMAIL_MODE` : absent = simulation (`lib/email/mode.ts`). Aucun e-mail réel.  
`RECETTE.md` : absent. `supabase db lint` : CLI Supabase absente, Docker sans conteneur local. Conseiller Supabase : non accessible sans projet de test.

Ce document ne déclare pas la plateforme « sécurisée » ni « conforme ». Les preuves sont les tests cités et les lectures de code / migrations. L’isolation RLS réelle avec JWT n’a **pas** été rejouée.

## 1. Cartographie

### 1.1 Rôles (attendus CDC §4)

| Rôle | Lecture | Création | Modification | Suppression |
|---|---|---|---|---|
| Admin allowlist + compte actif | Tout le périmètre organisme | Invitations, sessions, comptes | Droits, dossiers, qualité | Actions admin prévues (pas de purge d’historique demandée) |
| Formateur | Son dossier, ses missions, apprenants de **ses** sessions (infos nécessaires) | Documents de son dossier, bilans | Son profil extranet | Non (sauf brouillons à soi, si prévus) |
| Apprenant | Son profil, ses inscriptions, supports de ses formations, ses résultats | Questionnaires, messages de ses conversations | Son profil hors rôle / statut | Non |
| Visiteur | Pages publiques | Formulaires publics (contact, RDV, candidature) | Non | Non |
| Compte `invited` / `disabled` | Aucun espace | Non | Non | Non |

Rôle lu dans `profiles.role` (base), jamais dans `user_metadata` pour l’autorisation. Allowlist admin : `ADMIN_ALLOWED_EMAILS` + e-mails fondatrice.

### 1.2 Matrice réelle après corrections de code (SQL 085/087/088/089/090/093/094/095 **non appliqués**)

Légende : **A** = applicatif serveur ; **R** = RLS dépôt (état **si** migrations correspondantes appliquées — **non prouvé en production**).

| Table / ressource | Admin | Formateur | Apprenant A | Apprenant B | Suspendu | Visiteur |
|---|---|---|---|---|---|---|
| `profiles` | A+R lecture | A : pas `/admin`. **R dépôt actuel (057)** : `is_staff` lit **tous** les profils. **085** restreint à admin + apprenants de ses sessions | soi | pas l’autre (A helpers ; R 057 = soi sauf staff) | refusé A | 0 (audit lot 0, anon) |
| `enrollments` | admin | pédagogie staff tant que 085 absent | les siennes | pas celles de B si RLS 084/085 | API LMS refuse désormais compte inactif | non |
| `invitations` | admin | non (085) / staff possible avant 085 | non | non | non | RPC hash pending seulement |
| `extranet_trainers` | admin | son dossier (085) ; avant 085 staff trop large | non | non | non | non |
| `training_*` | admin | ses sessions si 063+085 | via personne liée | autre entreprise : non visé | non | vue catalogue publique |
| Supports LMS disque | tout catalogue | kits si extranet | packs de ses inscriptions | pas les packs de B | 403 | 401 |
| Bucket `formations` | upload admin | upload extranet | lecture via `/api/course-storage` si inscrit ou staff | idem | n/a | bucket privé en production (`public: false`, 22/12) |
| Bucket `message-attachments` | URL signée 60 s (après 089 + code H6) | idem si accès conversation | idem | pas sans RLS | API refuse inactif | non |
| Bucket `extranet-formateurs` | admin | le sien | non | non | non | non |
| Bucket `career-cvs` | URL signée 300 s | non | non | non | non | dépôt candidature |
| Messages | admin lit tout (009 actuel) | **tout** tant que 090 non appliquée ; après 090 : DM seulement si participant, cours si staff | participant | pas sans participation si RLS OK | API refuse inactif | non |
| `/api/enroll-free` | n’inscrit plus | n’inscrit plus | seulement si déjà inscrit | idem | refus | login |

### 1.3 Portes d’entrée

**Pages auth / invitation :** `/auth/connexion`, `/auth/inscription` (informatif, pas de `signUp`), `/auth/callback`, `/auth/confirm`, `/auth/reset-password`, `/invitation/[token]`, `/invitation-formateur/[token]`.

**Espaces :** `/admin/*`, `/espace-formateurs/*`, `/espace-apprenant/*`, `/mon-espace/*`, `/messages`.

**Server Actions :** fichiers `app/**/actions.ts` (admin, extranet, agenda, connexion, candidature, RDV, prospects). Les actions admin appellent `requireAdminAccess` ou `requireOrganisationAdminAccess`. Les actions publiques (RDV, candidature) utilisent le service role **après** validation métier / rate-limit, sans session.

**Route Handlers :** `app/api/**/route.ts` (59 fichiers). Sensibles : invitation accept, enroll-free, quiz, lesson-progress, upload, messages, lms-supports, kits, stripe webhook, crons, satisfaction token, routes `/api/dev/*` (bloquées en production).

**Webhooks :** `POST /api/stripe/webhook` — signature `stripe.webhooks.constructEvent`. Pas de webhook Resend dans le dépôt.

**Crons :** `/api/cron/reindex`, `rdv-reminders`, `satisfaction-j1`, `training-satisfaction` — `assertCronAuthorized` (secret obligatoire, fail-closed).

**RPC SQL exposées (dépôt) :** `get_invitation_by_token_hash` (anon+authenticated), `get_invitation_by_token` (inerte depuis 033 ; 087 retire EXECUTE anon), helpers `is_staff`, `is_org_admin`, `is_extranet_trainer`, `extranet_trainer_id`, `is_training_*`, `is_conversation_participant`, `can_access_course*`.

**Buckets :** `formations` (public), `extranet-formateurs` (privé), `career-cvs` (privé), `message-attachments` (privé, migration `089` **non appliquée**).

**Realtime (dépôt) :** `public.messages` dans `supabase_realtime` (migration 009). RLS messages = filtre Realtime **si** RLS active. Non vérifié en production.

**Edge Functions :** aucune dans le dépôt.

**Schémas API :** `public` + `veille_ao` (AO). Pas d’autre schéma applicatif relevé.

### 1.4 `createAdminClient` / service role

Définition : `lib/supabase/admin.ts` (désormais `import 'server-only'`).

Contrôle **avant** usage, par famille :

| Famille | Contrôle précédent | Absence / réserve |
|---|---|---|
| Pages / actions `/admin` | `requireAdminAccess` (layout **et** action) | OK applicatif |
| `/api/admin/*` | middleware admin + `requireAdminAccess` | OK applicatif |
| Invitation accept | jeton hashé + statut pending | service role justifié |
| Quiz / lesson-progress | `userHasLessonAccess` (compte actif + inscription ou staff) | OK après correctif |
| enroll-free | compte + inscription existante ; plus d’insert | OK après correctif |
| Stripe webhook | signature Stripe | metadata `userId`/`courseId` non re-vérifiés hors session |
| Satisfaction token | connaissance du jeton UUID | jeton en clair, pas de session |
| `getProfileForAccessCheck` | lecture du **propre** `userId` session | service role pour fiabilité RLS |
| Chat RAG `/api/chat` | clé service role, pas de données apprenant | `server-only` ajouté |
| Pages invitation formateur | jeton | fuite limitée au dossier invité |
| Routes `/api/dev/*` | `NODE_ENV=development` | hors production |
| `lib/ao/queries.ts` | clé service **ou** anon | AO public, pas LMS |

Chaque fichier listé par `createAdminClient` n’a pas été ré-audité ligne à ligne dans ce livrable au-delà de ces familles ; les Server Actions admin déjà contrôlées au lot 1–2 restent le motif dominant.

### 1.5 Données envoyées aux composants clients

Layouts serveur. Clients notables : `CourseViewer`, `SupportViewer`, `KitFormateurViewer`, `MessagesClient` (`userId`, liste de cours, messages). Messages : e-mail des expéditeurs **retiré** pour les non-staff. Pas de `SUPABASE_SERVICE_ROLE_KEY` en `NEXT_PUBLIC_*`.

### 1.6 Analyseurs

- `supabase db lint` : non exécuté (CLI absente, pas de base locale).
- Conseiller sécurité Supabase : non accessible.
- `npm audit` : 5 critical, 8 high, 15 moderate (voir § constats DEP).
- En-têtes déjà posés par `next.config.ts` : HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options, CSP **Report-Only**. Hébergeur : non relevé en production (pas d’appel au site en ligne).

## 2. Constats

| ID | Gravité | Emplacement | Description | Scénario | Correction | Test | Statut |
|---|---|---|---|---|---|---|---|
| SEC-C1 | Critique | RLS `profiles` (057) + 085 non appliquée | Un `formateur` staff lit tous les profils via l’API Supabase (clé anon + JWT). | Un formateur sous-traitant liste e-mails et identités de tous les apprenants. | Appliquer `085` sur staging puis production après accord. | `test:security-permissions` (SQL 085 présent) ; **RLS live non exécutée** | documenté non corrigé (migration prête, prod interdite) |
| SEC-C2 | Critique | Production RLS non dumpée ; 084/063 non prouvées | Impossible d’affirmer l’isolation réelle tables / buckets. | Un apprenant modifie un UUID et lit une ligne d’un autre **si** une policy trop large est encore en base. | Staging + dump policies + tests JWT. | non exécuté | documenté non corrigé |
| SEC-H1 | Élevé | `app/api/enroll-free` | Tout compte actif pouvait s’inscrire à un cours gratuit via service role. | Un compte (y compris créé hors invitation si signup ouvert) obtient un cours LMS. | Plus d’insert ; refus si pas déjà inscrit. | `test:security-permissions` | corrigé et testé |
| SEC-H2 | Élevé | `quiz/submit`, `lms-access` | Staff sans contrôle `account_status` ; inscription suffisait même compte suspendu. | Un compte suspendu avec session encore valide soumet un quiz ou progresse. | Compte actif obligatoire avant inscription/staff. | `test:security-permissions` | corrigé et testé |
| SEC-H3 | Élevé | uploads | Type déclaré seulement ; HTML/SVG possibles. | Un formateur ou admin dépose un HTML nommé `.png` servi depuis le bucket public. | Magic bytes + refus HTML/SVG. | `test:security-permissions` | corrigé et testé |
| SEC-H4 | Élevé | aperçu DOCX | Sanitizer regex insuffisant (`onerror`, svg). | Un support Word piégé exécute du script dans l’espace apprenant / kits. | Allowlist HTML. | `test:security-permissions` | corrigé et testé |
| SEC-H5 | Élevé | dashboard Auth + `handle_new_user` | `/auth/inscription` n’appelle pas `signUp`, mais l’API Auth publique peut encore créer un compte **si** l’inscription n’est pas désactivée. Trigger actuel : profil `active` par défaut. | Quelqu’un s’inscrit avec la clé publique et obtient un profil utilisable. | `088` : nouveaux profils `invited` (login bloqué). Désactiver l’inscription publique reste une action Laure. | `test:security-permissions` (SQL 088) | partiel : code/SQL prêts, 088 non appliquée, dashboard non vérifié |
| SEC-H6 | Élevé | supports de cours | Fichiers de leçons servis depuis `public/formations` ; bucket `formations` déjà privé en production. | Une URL `/formations/….pdf` ouvrait le support sans session. | Messages : bucket privé (089). Cours : fichiers déplacés vers `content/course-files`, lecture `/api/course-files` ou réécriture middleware, session + inscription. | `test:security-permissions` + contrôle HTTP local | partiel : code fichiers prêt ; textes de leçons encore lisibles tant que 094 n’est pas appliquée ; effet production après déploiement |
| SEC-H7 | Élevé | RLS messages 009 | `formateur` lit **tous** les messages. | Un formateur lit les conversations d’autres sessions. | `090` : DM = participant ou admin ; cours = inscrit / créateur / staff. Non appliquée. | `test:security-permissions` (SQL 090) | documenté non corrigé en base (migration prête) |
| SEC-H8 | Élevé | React 19.2.3 | GHSA-83fc-fqcc-2hmg (DoS RSC), correctif 19.2.4. | Requête forgée vers une Server Function, déni de service. | `react`/`react-dom` 19.2.4. | `package.json` | corrigé |
| SEC-H9 | Élevé | MFA admin | Aucune MFA obligatoire. | Mot de passe admin réutilisé → prise de contrôle. | Pages `/admin/mfa` et `/auth/mfa` ; challenge seulement si un facteur TOTP est déjà vérifié. Procédure `MFA_RECUPERATION.md`. MFA projet Auth non activée ici. | `test:security-permissions` | préparé, non obligatoire, non activé côté Auth |
| SEC-M1 | Moyen | `lib/supabase/admin.ts` | Pas de `server-only`. | Import client ferait fuiter le module service role au build. | `import 'server-only'`. | `test:security-permissions` | corrigé et testé |
| SEC-M2 | Moyen | exports qualité | CSV sans neutralisation de formules. | Commentaire `=1+1` s’exécute à l’ouverture Excel. | `csvSafeCell`. | `test:security-permissions` | corrigé et testé |
| SEC-M3 | Moyen | connexion | Pas de rate-limit applicatif (Supabase Auth a le sien, non vérifié). | Bourrage d’identifiants. | 10 tentatives / 15 min / IP+email. | lecture code | corrigé, vérification externe nécessaire |
| SEC-M4 | Moyen | messages APIs | `error.message` renvoyé ; e-mails exposés. | Fuite technique / coordonnées. | Messages génériques ; e-mail staff seulement. | lecture code | corrigé et testé (source) |
| SEC-M5 | Moyen | satisfaction token | UUID en clair, POST complète sans login. | Jeton transféré marque le questionnaire terminé. | `093` hash + expiration 90 j ; code cherche le hash puis le clair. Rate-limit déjà en place. Jeton clair encore stocké pour les liens admin. | `test:security-permissions` | partiel : code prêt, 093 non appliquée |
| SEC-M6 | Moyen | URL signée CV | 7 jours dans l’e-mail de candidature. | Lien transféré trop longtemps. | 1 h. | lecture code | corrigé et testé (source) |
| SEC-M7 | Moyen | helpers messagerie 009 | `SECURITY DEFINER` sans `search_path`. | Search path hijack théorique. | `087`. | SQL | documenté non corrigé (migration prête) |
| SEC-M8 | Moyen | `084` `community_likes` `USING (true)` | Lecture likes authentifiée sans filtre. Écriture 004 `FOR ALL USING (true)` si 084 absente. | Un compte like au nom d’un autre **si** 084 absente. | `095` : SELECT authentifié, INSERT/UPDATE/DELETE du seul `user_id`. | `test:security-permissions` (SQL 095) | documenté non corrigé en base (migration prête) |
| SEC-M9 | Moyen | policies `FOR ALL` | Plusieurs tables admin n’ont pas 4 policies distinctes SELECT/INSERT/UPDATE/DELETE. | Écart au contrôle demandé, pas un exploit démontré seul. | Découper dans une migration ultérieure. | lecture 085 | documenté non corrigé |
| SEC-M10 | Moyen | npm audit | 5 critical / 8 high surtout `to-ico` / `@vercel/og` (majeures). | Selon usage runtime de ces paquets. | Majeures proposées, non faites. `npm audit fix` non forcé. | `npm audit` | documenté non corrigé |
| SEC-M11 | Moyen | leçons publiées | Contenu de leçon lisible si cours publié (RLS 001), hors inscription. | Fuite pédagogique, pas forcément données perso. | `094` : SELECT inscrit, admin, ou formateur d’une session confiée + vue `lessons_catalogue`. Code : un formateur sans session n’ouvre plus un cours. | `test:security-permissions` | partiel : code prêt, 094 non appliquée |
| SEC-M12 | Moyen | `POST /api/conversations/direct` | Tout compte actif pouvait ouvrir un DM vers n’importe quel UUID. | Un apprenant contacte un autre hors cours / hors staff. | Staff ou inscription commune ; destinataire actif. | `test:security-permissions` | corrigé et testé (source) |
| SEC-F1 | Faible | CSP | Report-Only seulement. | XSS résiduelle moins contenue. | Durcir après observation. | `next.config.ts` | documenté non corrigé |
| SEC-F2 | Faible | rate-limit mémoire | Inefficace multi-instances. | Contournement selon hébergement. | Table Postgres si besoin. | lecture | documenté non corrigé |
| SEC-F3 | Faible | historique e-mail | Mémoire d’instance tant que 086 absente. | Perte de trace, pas une fuite. | Appliquer 086 sur staging. | lot 2 | documenté non corrigé |
| SEC-F4 | Faible | `lessons` HTML admin | Contenu admin, pas saisie apprenant. | Compromission admin. | Relecture. | CourseViewer `escapeHtml` | faux positif partiel (texte échappé) |
| SEC-I1 | — | Next.js 16.5.3 | Avis déc. 2026 corrigés en 16.5.2. | — | Déjà ≥ 16.5.2. | notes Next.js | faux positif (version déjà patchée) |
| SEC-I2 | — | `@supabase/ssr` 0.9.0 / js 2.99.0 | Pas d’advisory GitHub directe relevée. | — | Majeures non faites. | GHSA / Snyk | documenté |
| SEC-I3 | — | secrets Git | Motif `PRIVATE KEY` = placeholder doc Calendar, pas une clé. | — | Aucune révocation demandée sur cette base. | `git log` + fichier | faux positif |

Gravité : Critique 2 · Élevé 9 · Moyen 11 · Faible 4 · infos / faux positifs 3.

Corrigés et testés (code) : H1 H2 H3 H4 H8 M1 M2 M4 M6 M12 (+ M3 partiel). Conversations : compte actif exigé.  
Partiels : H5 (088 prête, non appliquée) ; H6 (messages privés en code, 089 non appliquée, médias cours publics) ; H9 (préparé, non obligatoire) ; M5 (093) ; M11 (094) ; M8 (095).  
Restants Critique : C1 C2. Restants Élevé en base / dashboard : H5 H6 H7 (migrations) + inscription Auth publique.

## 3. Migrations préparées (non appliquées)

| Fichier | Rôle |
|---|---|
| `085_org_admin_least_privilege.sql` (+ rollback) | Moindre privilège ; **prérequis C1** |
| `086_invitations_envoi_trace.sql` (+ rollback) | Journal d’envoi |
| `087_security_hardening.sql` | search_path messagerie, revoke quiz client, journal sans UPDATE/DELETE, revoke RPC jeton clair |
| `087_security_hardening.rollback.sql` | Retour GRANT documentés |
| `088_handle_new_user_invited.sql` (+ rollback) | SEC-H5 : nouveaux comptes Auth en `invited` |
| `089_message_attachments_private.sql` (+ rollback) | SEC-H6 : bucket privé pièces jointes messages |
| `090_messages_least_privilege.sql` (+ rollback) | SEC-H7 : formateur ne lit plus tous les messages |
| `093_satisfaction_token_hash.sql` (+ rollback) | SEC-M5 : hash + expiration des jetons satisfaction |
| `094_lessons_enrollment_read.sql` (+ rollback) | SEC-M11 : contenu des leçons réservé inscrit/staff |
| `095_community_likes_least_privilege.sql` (+ rollback) | SEC-M8 : likes — écriture du seul auteur |

Ne pas appliquer en production.

## 4. Scénarios prioritaires

| # | Scénario | Résultat | Preuve |
|---|---|---|---|
| 1 | IDOR URL / autre apprenant | **Ouvert côté RLS production non prouvée**. Helpers A refusent. | `test:security-permissions` + `test:lot1-permissions` ; live bloqué |
| 2 | Formateur dump API Supabase | **Ouvert tant que 085 non appliquée** (policy 057 `is_staff` → tous les profils). | lecture SQL ; 0 profil `formateur` au 21/12 (audit lot 0), non re-vérifié |
| 3 | Ancien formateur / suspendu | **Partiel**. App : compte `disabled`/`invited` refusé (lots 1 + ce correctif LMS/messages). Session JWT encore valide jusqu’à expiration. URL publiques bucket `formations` restent lisibles. Invitations : révocation prévue, live non testée. | tests helpers ; live non exécuté |
| 4 | signUp clé publique | **Code app : pas de signUp**. **Auth production 22/12/2026** : `disable_signup: false` (inscription encore ouverte). Auto-enroll fermé. Après 088, un signup créerait un compte `invited` sans accès. | GET `/auth/v1/settings` lecture seule + grep |
| 5 | Élévation de rôle | Trigger 036 + `canAccessAdmin` lit la base. Live RLS non rejouée. | SQL 036 + tests admin |
| 6 | Invitation transférée / scanner | GET n’active pas. POST consomme. Jeton encore porteur si intercepté avant usage. | lecture routes + tests source |
| 7 | HTML / script saisi | Messages rendus en texte React. Aperçu DOCX durci. E-mails React Email. Blog HTML = contenu éditorial, pas saisie apprenant. | `test:security-permissions` |
| 8 | Fichier piégé | Magic bytes. Nouvelles pièces messages : bucket privé **si** 089 appliquée. Médias cours : bucket public. PDF inline supports : nosniff. | tests magic + source upload messages |
| 9 | Admin compromis sans MFA | Allowlist + rôle base restent. MFA préparée, non obligatoire, Auth non configurée ici. Session jusqu’à expiry. | source MFA + procédure récupération |

## 5. Tests

```bash
EMAIL_MODE=simulate npm run test:security-permissions
EMAIL_MODE=simulate npm run test:auth-access
EMAIL_MODE=simulate npm run test:lot1-permissions
EMAIL_MODE=simulate npm run test:lot2-invitations
EMAIL_MODE=simulate npm run test:invitation-secure
```

Non exécuté : clients Supabase par identité sur tables/buckets (pas de base locale/test ; production interdite).  
`RECETTE.md` absent : blocs 1 à 3 non automatisés. Parcours à revérifier à la main : connexion admin / formateur / apprenant ; invitation POST ; supports ; upload admin ; cours déjà inscrit ; refus `/admin` formateur ; compte suspendu.

## 6. Actions qui reviennent à Laure

1. Fournir un projet Supabase de **staging** (URL distincte). Autoriser dump policies + tests JWT.
2. Tableau de bord Auth : **désactiver l’inscription publique** ; confirmer e-mails ; durée des sessions ; protection mots de passe compromis si l’offre le propose ; **MFA admin** seulement après procédure de récupération écrite.
3. Appliquer `063` → `084` (si absente) → `085` → `087` → `088` → `089` → `090` → `093` → `094` → `095` sur staging, puis production après recette. Vérifier Realtime `messages`. Avant `090` : confirmer les comptes `formateur` encore utilisés (lot 0 : 0 profil).
4. Confirmer existence des sauvegardes et qu’une **restauration a déjà été testée**.
5. Hébergeur : comparer les en-têtes déjà ajoutés (ne pas dupliquer HSTS/CSP). DNS e-mail déjà relevé lot 0 (DMARC `p=none`).
6. `ADMIN_ALLOWED_EMAILS` production avant déploiement lot 1.
7. Décider `EMAIL_MODE=live` seulement après recette.
8. Mises à jour : React 19.2.4 fait dans le dépôt ; majeures `@vercel/og` / `to-ico` à part.
9. Secrets : aucune clé réelle trouvée dans le code suivi ; `.env*` ignorés. Si une clé a fuité ailleurs, la révoquer (retirer le fichier ne suffit pas).

## 7. Risques restants

- Isolation production **non prouvée**.
- Formateur = `is_staff` trop large tant que 085 n’est pas en base.
- Formateur lit tous les messages tant que 090 n’est pas en base.
- Supports de cours : code privé dans le dépôt ; production encore sur l’ancien déploiement tant que ce n’est pas mis en ligne. Textes de leçons : 094 non appliquée. Pièces messages : code privé, 089 non appliquée.
- Invitation = secret porteur jusqu’à consommation.
- MFA préparée, non obligatoire, projet Auth non modifié.
- Inscription Auth éventuellement ouverte ; 088 non appliquée donc un signup resterait `active`.
- Jeton satisfaction encore en clair tant que 093 n’est pas appliquée ; après 093 le clair reste en base pour les liens admin.
- RLS live et recette navigateur non faites.

## 8. Journal d’activité

`extranet_audit_log` : policies SELECT/INSERT seulement dans 071 ; 087 révoque UPDATE/DELETE client. Application 087 non faite. Pas de journal organisme unique encore (lot 6).
