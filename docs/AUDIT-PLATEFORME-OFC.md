# Audit plateforme OFC — mission V4

Date : 22/12/2026. Branche : `securite/2026-12-21` (`47f3c4f2`).  
Aucun déploiement. Aucune écriture sur la base de production. Aucun e-mail réel.

Ce document ne déclare aucune conformité Qualiopi, RGPD ou sécurité globale.

## 1. État de référence avant intervention

| Élément | Valeur |
|---|---|
| Dépôt | `/Users/laure/Documents/site-formation` |
| Branche | `securite/2026-12-21`, à jour avec `origin` |
| HEAD | `47f3c4f2` — métadonnées notes de chantier (accueil) |
| Modifications locales préservées | `components/landing/accueil/AccueilExerciceCrChantier.module.css`, `AccueilExerciceResultat.tsx`, `lib/accueil-exercice-cr-chantier.ts` |
| Fichiers non suivis préservés | `.tmp-ux-*`, scripts invitation (`assert-invitation-*`, `prepare-invitation-s3.ts`) |
| Serveur de dev déjà lancé | `npm run dev` (port 3000) — non arrêté |
| Base configurée dans `.env.local` | Projet Supabase cloud (production documentée). Hôte non recopié ici. |
| `EMAIL_MODE` | Absent → simulation (`lib/email/mode.ts`) |
| Docker | Desktop 29.3.1, démarré pendant le lot 0 |
| Supabase CLI | Disponible via `npx supabase` 3.7.0 ; `supabase/config.toml` absent au début du lot 0 |
| Staging cloud | Absent (décision Laure 21/12/2026) |

Travaux antérieurs pris en compte : `docs/refonte/*`, `docs/suivi-refonte-plateforme-ofc.md` (éditeur par blocs, invitations simulées, lots 0–2 d’une passe précédente). Cette mission V4 reprend l’ensemble de la plateforme.

## 2. Versions

| Composant | Version |
|---|---|
| Node | v24.12.0 |
| npm | 11.6.2 |
| Next.js | 16.5.3 |
| React / react-dom | 19.2.4 |
| TypeScript | 5.9.3 |
| `@supabase/ssr` | ^0.9.0 |
| `@supabase/supabase-js` | ^2.99.0 |
| Resend | ^6.9.3 |
| Playwright | ^1.63.0 (scripts ad hoc, pas de `@playwright/test` ni `playwright.config`) |
| Tailwind CSS | v4 |

## 3. Architecture

- App Router `app/` : vitrine SEO, LMS, admin, extranet formateurs, API, crons.
- Auth : Supabase (`@supabase/ssr`), cookies, `middleware.ts`, MFA optionnelle.
- Accès admin : rôle `admin` + allowlist + compte actif (`lib/admin-access.ts`). Un formateur est renvoyé vers `/espace-formateurs`.
- Données : Postgres Supabase. LMS (`courses` / `modules` / `lessons`). Sessions opérationnelles (`training_*`, migration `063`). Extranet (`extranet_*`, `071`–`074`).
- Stockage : bucket `formations` (privé en production selon le suivi du 22/12), `extranet-formateurs`, fichiers disque `content/course-files`, `content/lms-supports`, `content/kits-formateurs`.
- E-mails : `sendOrgEmail` ; simulation par défaut ; historique en mémoire tant que `086` n’est pas appliquée.
- Tâches : crons Vercel (`reindex`, `rdv-reminders`, `satisfaction-j1`, `training-satisfaction`).
- Tests existants : scripts `assert-*`, pas de suite unitaire Jest/Vitest, pas de 105 scénarios Playwright.

## 4. Routes réelles (ne pas inventer)

### Administration (`app/admin/**/page.tsx`)

Pilotage LMS : `/admin`, `/admin/dashboard` (redirige vers `/admin`), `/admin/progression`.  
Sessions : `/admin/sessions`, `/admin/sessions/nouvelle`, `/admin/sessions/[id]`, `/admin/sessions/tableau-de-bord`, `/admin/sessions/entreprises`.  
Formations : `/admin/formations`, `/admin/formations/nouveau`, `/admin/formations/[id]`, modules et leçons, `/admin/mediatheque`, `/admin/prompts`, `/admin/cours/nouveau` (formulaire non branché).  
Utilisateurs : `/admin/apprenants`, `/admin/apprenants/[id]`, `/admin/formateurs`, `/admin/formateurs/[id]`, sous-pages charte / programmes / supports / planning / qualité, `/admin/invitations`, `/admin/invitations/historique`.  
Qualité : `/admin/qualite`, `/admin/qualite/emargement`, `/admin/satisfaction` (+ `[id]`, paramètres, e-mails).  
Kits : `/admin/kits-formateurs`.  
Organisation : `/admin/mon-espace` et sous-pages, `/admin/prospection/*`, `/admin/candidatures`, `/admin/recrutement/*`.  
Paramètres : `/admin/disponibilites`, `/admin/mfa`.

Demandées dans le cahier et **absentes** comme routes dédiées : `/admin/entreprises` (existe `/admin/sessions/entreprises` sans fiche), recherche globale, `/admin/actions`, centre réclamations dédié.

### Formateur

`/espace-formateurs` redirige vers `/espace-formateurs/interventions`.  
Pages utiles : connexion, interventions, détail, documents, charte, conformité, kits, supports.  
Redirections : agenda, programmes, qualité, profil.  
**Absentes** : accueil dédié, disponibilités formateur, bilans listés, mode animation, planning.

### Apprenant

`/espace-apprenant`, `/supports`, `/supports/[id]`, `/prompts`, `/cours/[slug]`, `/attestation/[courseId]`.  
`/mes-formations` redirige vers le tableau de bord.  
Espaces liés hors préfixe : `/mon-espace`, `/messages`.

### Auth et invitations

`/auth/connexion`, `/auth/portail`, `/auth/inscription` (informatif), `/auth/reset-password`, `/auth/confirm`, `/auth/mfa`, `/auth/callback`, `/auth/deconnexion`, `/acces-admin`.  
`/invitation/[token]`, `/invitation-formateur/[token]`.

## 5. Défauts identifiés (code lu le 22/12/2026)

| ID | Priorité | Constat | Preuve |
|---|---|---|---|
| V4-01 | P0 | Tables `training_*` absentes du cache API production au 21/12 ; `/admin/sessions` en erreur hors tables | `docs/refonte/RESULTATS_TESTS.md` |
| V4-02 | P0 | Pas de base isolée au début du lot 0 ; `.env.local` = production | host cloud, pas localhost |
| V4-03 | P0 | Feuille d’émargement : toutes les lignes créées `present` | `lib/training-ops/ops.ts` `addAttendanceSheet` |
| V4-04 | P0 | Présence ≠ signature : aucune UI de marquage présent/absent | fiche session onglet Émargements |
| V4-05 | P0 | Callback OAuth et portail déjà connecté : pas de contrôle `account_status` | `app/auth/callback/route.ts`, `app/auth/portail/page.tsx` |
| V4-06 | P1 | Connexion : `?error=compte-inactif` non affiché | `ConnexionClient.tsx` |
| V4-07 | P1 | Fiche session : 11 onglets, pas les 12 du CDC ; évaluations = texte « prochaine itération » | `SESSION_TABS`, page session |
| V4-08 | P1 | Statut session : changement libre, pas de transitions | `updateSessionStatusAction` |
| V4-09 | P1 | Pas d’état « À clôturer » dans les statuts persistés | `SESSION_STATUS_LABELS` |
| V4-10 | P1 | Tableau de bord `/admin` : compteurs LMS, pas « Bonjour Laure » ni jour/semaine ; charge tout `session_logs` | `app/admin/page.tsx` |
| V4-11 | P1 | Recherche globale admin absente | pas de route ni composant |
| V4-12 | P1 | Fiche formateur sans onglets ; pas de suspension de compte depuis la fiche | `app/admin/formateurs/[id]/page.tsx` |
| V4-13 | P1 | Entreprises : liste + création, pas de fiche | `companies.ts`, page entreprises |
| V4-14 | P1 | Accueil formateur redirigé ; pas de mode animation ; bilan qualité non monté | `FormateurShell`, `/qualite` redirect |
| V4-15 | P1 | Lecteur apprenant : ouvre toujours la première leçon | `CourseViewer.tsx` |
| V4-16 | P1 | `/admin/cours/nouveau` : bouton « Créer (à connecter API) » | page client |
| V4-17 | P2 | Modalités `distanciel` / `hybride` proposées à la création de session | `MODALITY_LABELS` |
| V4-18 | P2 | Historique e-mails en mémoire d’instance | `lib/email/send-history.ts` |
| V4-19 | P2 | Invitations : colonnes entreprise / session toujours « — » | centre invitations |
| V4-20 | P2 | Liste apprenants : filtre client, placeholder « entreprise ou tag » trompeur | `ApprenantsDirectory` |
| V4-21 | P2 | Documents session : liste sans dépôt ni téléchargement | onglet Documents |
| V4-22 | P2 | Attestations : statut `generee` sans PDF visible | fiche session |
| V4-23 | P2 | Inscription publique encore ouverte côté Auth production (lecture 22/12) | `docs/refonte/AVANCEMENT.md` |
| V4-24 | P2 | Lint dépôt : échec préexistant (dizaines d’erreurs) | terminal lint 22/12 |
| V4-25 | P3 | Composants orphelins : `DashboardCharts`, `ApprenantsListTable`, `ProfilForm`, `QualiteTrainerView` | exploration |

Points déjà corrigés avant cette mission (code local, non forcément déployé) : formateur hors `/admin`, `EMAIL_MODE` simulation, invitation formateur, import CSV apprenants avec aperçu, éditeur par blocs, duplication de formation LMS, supports filtrés par inscription.

## 6. Tests initiaux exécutés (lot 0)

Tous en `EMAIL_MODE=simulate`, sans écriture base :

| Commande | Résultat |
|---|---|
| `npm run test:auth-access` | OK |
| `npm run test:lot1-permissions` | OK |
| `npm run test:lot2-invitations` | OK |
| `npm run test:security-permissions` | OK (RLS live non exécutée) |
| `npm run test:invitation-secure` | OK |
| `npx tsx scripts/assert-lms-blocks.ts` | OK |
| `npx tsx scripts/assert-trainer-course-match.ts` | OK |
| `npm run test:lms-automation` | OK |

Non exécutés au lot 0 : `assert-invitation-isolated.ts` (écrirait sur la base de `.env.local`), `assert-invitation-prod-learner-activate.ts` (production), build, lint dépôt, Playwright 105 scénarios.

## 7. Environnements

| Environnement | Usage autorisé dans cette mission |
|---|---|
| Production Supabase / laureolivie.fr | Lecture seule éventuellement ; **aucune écriture**, aucun e-mail |
| `.env.local` actuel | Conservé ; le serveur de dev existant n’est pas reconfiguré |
| Supabase local Docker | Cible de recette isolée (lot 0, après démarrage) |
| `EMAIL_MODE=live` | Interdit |

## 8. Qualiopi

Textes de référence déjà relus le 21/12/2026 (`docs/refonte/RESULTATS_TESTS.md`) : décret 2026-728, guide de lecture. La plateforme peut **suivre** des pièces ; elle ne garantit pas la conformité. Une présence n’est pas une signature. Aucune preuve ne doit être générée automatiquement comme si elle avait été recueillie.

## 9. Suite

Lot 1 : messages d’auth, contrôle `account_status` sur callback/portail, redirection `/admin/cours/nouveau`, environnement isolé.  
Lots suivants : sessions, espaces formateur/apprenant, éditeur, invitations, qualité, UX, tests, documentation.
