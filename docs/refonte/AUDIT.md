# Audit lot 0 — plateforme OFC

Date : 21/12/2026. Branche : `refonte/lot-0`. Base de code : `main` (`d4f65697`), sans les corrections de la passe précédente (stash `wip-passe-1-refonte-lots-melanges`).

Ce document ne déclare aucune conformité Qualiopi, RGPD ou sécurité globale. Les textes 2026 ont été relus le 21/12/2026 (`RESULTATS_TESTS.md`) ; le référentiel n’est pas encore implémenté.

## 1. Versions réellement installées

| Composant | package.json | Installé (`node_modules`) | Lockfile |
|---|---|---|---|
| Next.js | 16.5.3 | 16.5.3 | 16.5.3 |
| React | 19.2.3 | 19.2.3 | (aligné lock) |
| `@supabase/ssr` | ^0.9.0 | 0.9.0 | 0.9.0 |
| `@supabase/supabase-js` | ^2.99.0 | 2.99.0 | 2.99.0 |
| Prestataire e-mail | `resend` ^6.9.3 | **6.49.0** | 6.49.0 |

`EMAIL_MODE` : absent du code. Les envois Resend partent dès que `RESEND_API_KEY` est lu (`lib/send-invitation-email.ts`).

## 2. Cartographie

### Espaces et routes utiles

| Espace | Routes réelles |
|---|---|
| Admin | `/admin`, `/admin/apprenants`, `/admin/formateurs`, `/admin/sessions`, `/admin/formations`, `/admin/qualite`, `/admin/mon-espace`, `/admin/prospection`, `/admin/recrutement`, `/acces-admin` |
| Formateur | `/espace-formateurs/connexion`, `/espace-formateurs`, `/interventions`, `/interventions/[id]`, `/agenda`, `/documents`, `/charte`, `/supports`, `/kits`, `/programmes`, `/qualite`, `/conformite`, `/profil` |
| Apprenant | `/espace-apprenant`, `/mes-formations`, `/supports`, `/supports/[id]`, `/cours/[slug]`, `/attestation/[courseId]` |
| Auth | `/auth/connexion`, `/auth/inscription`, `/auth/callback`, `/auth/confirm`, `/auth/reset-password`, `/auth/portail`, `/auth/deconnexion` |
| Invitation apprenant | `/invitation/[token]`, `POST /api/invitation/accept`, `POST /api/invitation/request-link` |

### Server Actions (fichiers)

`app/admin/actions.ts`, `app/admin/apprenants/actions.ts`, `app/admin/formateurs/actions.ts`, `app/admin/formateurs/phase2-actions.ts`, `app/admin/formateurs/phase3-actions.ts`, `app/admin/sessions/actions.ts`, `app/admin/formations/actions.ts`, `app/admin/qualite/actions.ts`, `app/admin/satisfaction/actions.ts`, `app/admin/candidatures/actions.ts`, `app/admin/recrutement/actions.ts`, `app/admin/prospection/actions.ts`, `app/admin/prospection/annuaires/actions.ts`, `app/admin/mon-espace/**/actions.ts`, `app/espace-formateurs/actions.ts`, `app/espace-formateurs/phase2-actions.ts`, `app/espace-formateurs/phase3-actions.ts`, `app/espace-apprenant/actions.ts`, `app/auth/connexion/actions.ts`, `app/mon-espace/agenda/actions.ts`.

### Route Handlers (extraits plateforme)

Invitations / LMS : `/api/invitation/accept`, `/api/invitation/request-link`, `/api/admin/apprenants`, `/api/lms-supports/[id]`, `/api/lms-supports/[id]/preview`, `/api/kits-formateurs/*`, `/api/enroll-free`, `/api/quiz/*`, `/api/lesson-progress`, `/api/session-log`.  
Admin formateurs : `/api/admin/formateurs/*`.  
Crons Vercel (`vercel.json`) : `/api/cron/reindex`, `/api/cron/rdv-reminders`, `/api/cron/satisfaction-j1`, `/api/cron/training-satisfaction`.  
Jobs GitHub : `.github/workflows/veille-ao-import.yml`, `.github/workflows/media-generate.yml`.

### `createAdminClient`

Défini dans `lib/supabase/admin.ts` (service role, bypass RLS). Appelé notamment depuis : `lib/admin-access.ts` (`getProfileForAccessCheck`), `lib/invitation.ts`, `lib/extranet-formateurs/*`, `lib/training-ops/*`, pages admin sessions/formateurs/apprenants, `app/api/invitation/accept`, `app/api/enroll-free`, quiz, webhook Stripe, routes cron/dev. Chaque appel serveur doit rester précédé d’un contrôle métier. Inventaire fichier par fichier : recherche `createAdminClient` dans le dépôt.

### Tables (principales, migrations)

LMS : `profiles`, `courses`, `modules`, `lessons`, `enrollments`, `lesson_progress`, `session_logs`, `payments`, `invitations`.  
Ops : `training_companies`, `training_people`, `training_programs`, `training_sessions`, participants, documents, émargements, satisfaction.  
Extranet : `extranet_trainers`, documents, charte, `extranet_trainer_invitations` (**table présente, non utilisée par l’action d’invitation**), missions, ressources.  
Qualité / CRM / AO : `satisfaction_surveys`, recrutement, prospection, schéma `veille_ao`.

Rôle unique : `profiles.role` ∈ {`apprenant`,`formateur`,`admin`}. Pas de table d’affectations multi-rôles.  
État compte : `profiles.account_status` ∈ {`invited`,`active`,`disabled`}.

### Fonctions SQL / triggers / RLS

Helpers : `is_staff` (admin **ou** formateur **ou** moderator), `is_org_admin` (rôle admin), `is_extranet_trainer`, `extranet_trainer_id`, `is_training_admin`, `is_training_session_trainer`, `get_invitation_by_token_hash`.  
Triggers : `trg_prevent_profile_privilege_escalation`, updated_at extranet / recrutement.  
RLS : policies sur profiles, LMS, invitations, extranet, training_ops, recrutement, prospection. `084_hardening_lms_rls.sql` porte l’avertissement « ne pas appliquer en production sans validation » — **application réelle en base : non vérifiable ici**.

### Buckets

| Bucket | Public | Migration |
|---|---|---|
| `formations` | oui | 021 |
| `extranet-formateurs` | non | 071 |
| `career-cvs` | non | 068 |

Supports LMS apprenants : fichiers disque `content/lms-supports`, pas un bucket.

## 3. Parcours reconstitués

1. **Création de compte apprenant** : invitation admin → `ensureInvitedUser` crée l’utilisateur Auth avec mot de passe d’amorçage **non envoyé** → profil `invited` → e-mail Resend avec lien `/invitation/[token]`.
2. **Activation** : ouverture du lien (GET enregistre `opened_at`) → formulaire POST mot de passe → `POST /api/invitation/accept` → compte actif + inscription formation.
3. **Compte existant** : e-mail « nouvelle formation », connexion habituelle.
4. **Mot de passe oublié** : `resetPasswordForEmail` puis `/auth/reset-password`.
5. **Formateur** : admin crée `extranet_trainers` statut `invited` **sans e-mail**. À la connexion avec le même e-mail, `linkExtranetTrainerByEmail` rattache le dossier.
6. **Inscription publique** : `/auth/inscription` existe ; le CDC indique groupes uniquement / pas de formation individuelle — parcours public à traiter hors lot 0.
7. **E-mails** : Resend, expéditeur `EMAIL_FROM` / fallback `noreply@`. SPF/DKIM/DMARC : **non vérifiés** (lecture DNS hors session).

## 4. Défauts §3

| Réf. | Verdict | Preuve |
|---|---|---|
| 3.1 | **Confirmé** | `canAccessAdmin` : `formateur` → `true` sans allowlist (`lib/admin-access.ts:51`). `isAdmin` inclut formateur (`lib/auth.ts:31-32`). Test `assert-admin-access.ts` fige ce comportement. |
| 3.2 | **Confirmé** | `inviteExtranetTrainerAction` insert + audit, aucun Resend (`app/admin/formateurs/actions.ts:12-48`). `InviteTrainerForm` : `alert` + `e.currentTarget` après await. Table `extranet_trainer_invitations` inutilisée. |
| 3.3 | **Confirmé** | `.limit(100)` (`app/admin/apprenants/page.tsx:41`). Index par e-mail seul (l.65-69). `pending` dont la date est passée reste « à renvoyer » si le statut n’a pas été basculé. Renvoi : `invitationId` existe, repli encore par e-mail. Colonnes rôle / session absentes. |
| 3.4 | **Confirmé** (plafond API : **non vérifiable**) | Boucle par formateur (`app/admin/formateurs/page.tsx:23-45`). `session_logs` entier (dashboard l.26, apprenants l.35). `?? 0` / `?? []` masquent l’erreur. Aucun `max_rows` dans le dépôt. |
| 3.5 | **Confirmé** | Accès catalogue dès une inscription (`lib/lms-supports.ts:50-56`). Compteur = catalogue entier (`app/espace-apprenant/page.tsx:29`). Téléchargement sans filtre formation (`app/api/lms-supports/[id]/route.ts:23-26`). |

## 5. Constats (tableau)

| ID | Priorité | Fichier:ligne | Comportement actuel | Comportement attendu | Conséquence métier | Correction proposée | Risque de régression | Test de validation | Statut |
|---|---|---|---|---|---|---|---|---|---|
| A-01 | P0 | `lib/admin-access.ts:51` | Formateur entre dans `/admin` | Admin = rôle `admin` + allowlist | Formateur voit apprenants, sessions, exports | Restreindre `canAccessAdmin` | Formateur perd l’admin LMS | Scénario 07 | confirmé |
| A-02 | P0 | `lib/auth.ts:31` | `isAdmin` = staff | `isAdmin` = admin ; `isStaffRole` pour pédagogie | Exports et émargement ouverts au formateur via `isAdmin` | Séparer les helpers | Accès cours formateur | Scénario 07, 22 | confirmé |
| A-03 | P0 | `supabase/migrations/057_fix_is_staff_row_security.sql:44` | Staff lit tous les profils | Formateur : soi + apprenants de ses sessions | Fuite d’identités | Policy `is_org_admin` + lecture ciblée | Messagerie / listes | Test RLS identités fictives | confirmé |
| A-04 | P0 | `supabase/migrations/071_extranet_formateurs.sql:236` | Staff lit tous les dossiers formateurs | Un formateur ne voit que le sien | Fuite dossier sous-traitant | Retirer `is_staff` des policies extranet admin | Admin formateur si policy trop stricte | Scénario 08 | confirmé |
| A-05 | P0 | `lib/admin-access.ts:46` | `account_status=disabled` non testé pour `/admin` | Compte suspendu révoqué partout | Compte désactivé encore utilisable | Contrôle serveur + RLS | Faux refus admin | Scénario 21 | confirmé |
| A-06 | P0 | `lib/lms-supports.ts:50` | Une inscription ouvre tout le catalogue | Packs des formations inscrites | Supports hors habilitation | Filtrer liste + download | Apprenant d’une formation sans mapping | Scénario 20 | confirmé |
| A-07 | P0 | `app/admin/qualite/actions.ts:11` | Export CSV si `isAdmin` (donc formateur) | Export admin uniquement | Export données personnelles | `requireAdminAccess` | Formateur ne peut plus exporter | Scénario 22 | confirmé |
| A-08 | P1 | `app/admin/formateurs/actions.ts:12` | Dossier créé sans e-mail | Invitation traçable | Formateur non prévenu | Lot 2 | — | Scénarios 02-03 | confirmé |
| A-09 | P1 | `app/admin/apprenants/page.tsx:41` | 100 invitations max | Pagination serveur | Invitations invisibles | Lot 2 | — | Scénario 28 | confirmé |
| A-10 | P1 | `lib/extranet-formateurs/access.ts:13` | Liaison dossier par e-mail à la connexion | Activation explicite | Compte e-mail = accès dossier | Lot 2 | Formateurs déjà liés | Scénario 04 | confirmé |
| A-11 | P1 | `lib/invitation.ts:88` | Mot de passe d’amorçage créé, non envoyé | Pas de secret inutile | Surface Auth | Lot 2, sans retirer le test invitation-secure | Activation | `test:invitation-secure` | confirmé |
| A-12 | P1 | `app/invitation/[token]/page.tsx:27` | GET enregistre `opened_at` | Pas de suivi d’ouverture par défaut | Écart CDC §8 | Lot 2 | Stats « consultée » | — | confirmé |
| A-13 | P1 | `lib/send-invitation-email.ts:38` | Envoi réel si clé Resend | `EMAIL_MODE` simulation par défaut | Envoi involontaire en test | Fonction d’envoi centrale, lot 2 | Invitations prod | Simulation | confirmé |
| A-14 | P2 | `app/admin/formateurs/page.tsx:23` | N+1 requêtes | Requêtes groupées | Lenteur liste | Lot 7 (mesure avant/après) | — | Mesure | confirmé |
| A-15 | P2 | `app/admin/page.tsx:26` | Charge tout `session_logs` | Agrégat SQL | Stats fausses au-delà de 1 000 lignes | Lot 7 | — | Compteurs | confirmé |
| A-16 | P2 | plafond PostgREST | Plafond **1 000** confirmé le 21/12/2026 (`veille_ao.avis`, 2 436 lignes, 1 000 renvoyées) | Pagination avant 1 000 lignes | Listes tronquées | Lot 7 | — | Compteurs | confirmé |
| A-17 | P2 | `components/admin/formateurs/InviteTrainerForm.tsx:17` | `alert()` | Message accessible | Accessibilité | Lot 2 | — | Clavier / lecteur | confirmé |
| A-18 | P3 | `app/admin/page.tsx` | Dashboard LMS générique | Tableau de bord CDC §5 | Pilotage incomplet | Lot 3 | — | — | confirmé |
| A-19 | P0 | `lib/admin-access.ts:144` | Service role pour lire le profil d’accès | Acceptable si userId = session | Faible si mal appelé | Conserver + tests | — | 01 | confirmé |
| A-20 | P1 | Qualiopi 2026 | Décret 2026-728 et guide V.10 relus le 21/12/2026 ; référentiel encore absent du logiciel | Référentiel versionné sourcé | Écart audit | Lot 6 | — | — | textes lus, implémentation non faite |

## 6. Comptes dont l’accès admin dépend du fonctionnement actuel

Extraction lecture seule du 21/12/2026 (`RESULTATS_TESTS.md`) :

- **0** profil `role = formateur`. Quatre dossiers extranet, dont trois liés à des comptes `admin`.
- Trois comptes `admin` actifs : `c***@laureolivie.fr` et `r***@laureolivie.fr` (allowlist locale), `la***@yahoo.fr` (hors allowlist au 21/12/2026 matin ; Laure a ensuite validé son maintien).
- Un profil `role = admin` n’entre que si l’e-mail est dans `ADMIN_ALLOWED_EMAILS` **ou** dans le fallback `contact@` / `recrutement@`.

L’administratrice principale doit rester `role = admin` + e-mail allowlist. Les formateurs passent par `/espace-formateurs`.

## 7. Hors périmètre lot 0

Aucune correction de code. Aucune migration appliquée. Pages publiques non modifiées.
