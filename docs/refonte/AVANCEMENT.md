# Avancement refonte

Mémoire de session. Relire ce fichier au début de chaque session.

## Lot 0 — Audit

### Fait
- Cahier des charges enregistré (`docs/refonte/CAHIER_DES_CHARGES.md`).
- Versions installées relevées (Next 16.5.3, React 19.2.3, Supabase 2.99.0 / ssr 0.9.0, Resend 6.49.0).
- Cartographie routes, actions, API, tables, RLS, buckets, crons, `createAdminClient`.
- Parcours invitation / activation / mot de passe / formateur reconstitués.
- Défauts 3.1 à 3.5 contrôlés (voir `AUDIT.md`).
- Travail de la passe précédente conservé dans le stash Git `wip-passe-1-refonte-lots-melanges`.
- Captures `.tmp-ux-*` conservées, hors commits.

### Testé
- `npx tsc --noEmit` (heap 4096) : succès, aucune erreur.
- `npm run test:auth-access` (lot 0) : OK, le test figeait alors `formateur → /admin`. Relance du 21/12/2026 après le code lot 1 local : OK, `formateur → admin refusé`. `npm run test:lot1-permissions` : OK.
- `npm run test:invitation-secure` : OK.
- `npm run test:lms-automation` : OK (satisfaction-j1, invitation-secure, training-satisfaction).
- `npm run build` : succès (469 pages). Avertissements existants : middleware déprécié, table `training_sessions_catalogue_public` absente du cache schéma local, cache sitemap > 2 Mo, tracing fichiers.
- `npm run lint` : échec préexistant — 466 problèmes (56 erreurs, 410 warnings). Non introduits par le lot 0 (documentation seule).

### Vérifications du 21/12/2026 (lecture seule)
Détail : `docs/refonte/RESULTATS_TESTS.md`. Aucune écriture production, aucun e-mail envoyé.

- Base : 10 profils, 3 `admin`, **0** `formateur`, 7 apprenants ; 8 invitations (1 `pending` déjà expirée, 4 `revoked`) ; 4 dossiers extranet, 0 invitation formateur.
- RLS : anon = 0 ligne sur profils / invitations / inscriptions. Policies non dumpées (pas de `DATABASE_URL`). `084` non prouvée. Tables `training_*` absentes (404).
- `max_rows` : **1 000** prouvé sur `veille_ao.avis` (2 436 lignes, 1 000 renvoyées).
- DNS : SPF sans include Resend ; DMARC `p=none` ; DKIM `resend` et `default` publiés. Pas d’en-tête de message réel.
- Qualiopi 2026 : décret 2026-728 relu ; 33 indicateurs ; n° 33 = CFA seulement ; référent pédagogique (ind. 19) au-delà de **8** intervenants.
- Recette 33 scénarios : jeu fictif non créé. Plusieurs échecs (sessions 500, invitation formateur sans e-mail, pas d’invitation express). Compteurs dashboard alignés.
- Parcours authentifié production : admin + espace formateur + espace apprenant, lecture seule. `/admin/sessions` en erreur.

### Non testé
- Isolation RLS avec JWT formateur / apprenant (aucun profil `formateur` ; pas de compte de recette).
- Recette complète hors production avec le jeu CDC.
- Signature DKIM d’un e-mail réellement reçu.

### Bloqué
- Rien pour clôturer l’audit documentaire.

### Questions pour Laure
- Confirmer la liste réelle des comptes `formateur` encore utilisés sur `/admin`. Au 21/12/2026 : **0** profil `formateur` ; 3 dossiers extranet liés à des comptes `admin`.
- Confirmer si la migration `084_hardening_lms_rls.sql` a été appliquée en production. Non prouvé (policies non dumpées).
- Compte admin `la***@yahoo.fr` : Laure a répondu **oui** le 21/12/2026 soir. Ajouté à l’allowlist locale. Variable production / Railway non modifiée.
- Appliquer `063` puis `085` sur staging : Laure a répondu **oui**. Non exécuté — aucun projet staging, `.env.local` = production.

## Lot 1 — Accès et permissions

### Plan (avant code)
1. Restreindre `/admin` au rôle `admin` + allowlist + compte actif ; garder l’accès de l’administratrice principale.
2. Séparer `isAdmin` (administration) et `isStaffRole` (pédagogie) ; rediriger le formateur vers `/espace-formateurs`.
3. Révoquer partout un compte `disabled` ou `invited` (serveur + middleware + connexion).
4. Exports qualité, émargement, dispos et uploads : administration uniquement.
5. Supports apprenants : packs des formations inscrites, contrôle à la liste et au téléchargement.
6. Migration `085` additive : `is_org_admin` / `is_staff` tiennent compte du compte ; un formateur ne lit plus tous les profils ni les dossiers des autres.
7. Policies admin (invitations, CRM, recrutement, écriture LMS) passent à `is_org_admin`.
8. Rollback SQL + `docs/refonte/MIGRATIONS.md` ; aucune application en production.
9. Tests d’identités fictives (admin, formateurs A/B, apprenants A/B, suspendu) : scénarios 01, 06, 07, 08, 20, 21, 22.
10. Lister les comptes dépendant de l’accès actuel (identifiants masqués, sans requête production) puis tests, lint, typecheck, build.

### Fait
- `/admin` : rôle `admin` + allowlist + compte actif. Formateur redirigé vers `/espace-formateurs`.
- `isAdmin` = administration ; `isStaffRole` = pédagogie LMS.
- Comptes `disabled` / `invited` refusés à la connexion, `/admin`, espace apprenant, espace formateur, supports, `mon-espace`.
- Exports qualité, émargement, disponibilités, paramètres de réservation : `requireAdminAccess`.
- Supports : packs des formations inscrites ; contrôle liste, aperçu et téléchargement.
- Migration `085` + rollback + `MIGRATIONS.md`. **Non appliquée.**
- Comptes concernés : voir `AUDIT.md` §6 et `RESULTATS_TESTS.md` (0 profil `formateur` ; 3 `admin`). L’admin `c***@laureolivie.fr` reste autorisé. `la***@yahoo.fr` est désormais dans l’allowlist locale.

### Testé
- `npm run test:auth-access` : OK (`formateur → admin refusé`). Relance après allowlist yahoo : OK.
- `npm run test:lot1-permissions` : OK (scénarios 01, 06, 07, 08, 20, 21, 22, identités fictives).
- Contrôle local `.env.local` : les 3 comptes `admin` actifs, dont `la***@yahoo.fr`, passent `canAccessAdmin`.
- `npm run test:invitation-secure` : OK.
- `npm run test:lms-automation` : OK.
- `npx tsc --noEmit` : OK.
- `npx eslint` sur les fichiers du lot 1 : OK.
- `npm run build` : OK.
- `npm run lint` (dépôt entier) : échec préexistant, 466 problèmes (56 erreurs, 410 warnings), même volume qu’au lot 0.

### Non testé
- Application réelle de `063` puis `085` : autorisée sur staging, bloquée faute de projet staging ; production toujours interdite.
- Isolation RLS avec JWT formateur A/B et apprenant A/B (0 profil `formateur` ; tables `training_*` absentes du cache API).
- Recette navigateur authentifiée du code local (pas de comptes de recette).
- Contrôle local non authentifié (build `next start`) : `/` et `/formations` en 200 ; `/admin` → `/auth/connexion?next=%2Fadmin` ; `/api/lms-supports/...` → 401.

### Décisions Laure (21/12/2026 soir)
- Allowlist `la***@yahoo.fr` : **oui**. Fait en local (`.env.local`). À reporter dans `ADMIN_ALLOWED_EMAILS` de production avant tout déploiement du lot 1.
- Appliquer `063` puis `085` sur staging : **oui**. **Bloqué** : aucun environnement staging.
- Créer un compte `formateur` de test hors production : **oui**. **Bloqué** : seule la base de production est configurée ; aucun compte créé.

### Encore bloqué
- Fournir une URL / clés Supabase de **staging** (distinctes de la production) pour appliquer `063` puis `085` et créer le formateur de test.
- Mettre à jour `ADMIN_ALLOWED_EMAILS` en production / Railway avant déploiement du lot 1.

Arrêt après le lot 1. Lots 2 à 7 non commencés.
