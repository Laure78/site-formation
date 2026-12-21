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
- `npm run test:auth-access` : OK (`assert-admin-access : OK`). Ce test fige encore `formateur → /admin`.
- `npm run test:invitation-secure` : OK.
- `npm run test:lms-automation` : OK (satisfaction-j1, invitation-secure, training-satisfaction).
- `npm run build` : succès (469 pages). Avertissements existants : middleware déprécié, table `training_sessions_catalogue_public` absente du cache schéma local, cache sitemap > 2 Mo, tracing fichiers.
- `npm run lint` : échec préexistant — 466 problèmes (56 erreurs, 410 warnings). Non introduits par le lot 0 (documentation seule).

### Non testé
- Contenu réel de la base (rôles, invitations, RLS appliquée) : pas de base de test locale confirmée, production interdite.
- Plafond `max_rows` du projet Supabase.
- SPF / DKIM / DMARC.
- Textes Qualiopi 2026.

### Bloqué
- Rien pour clôturer l’audit documentaire.

### Questions pour Laure
- Confirmer la liste réelle des comptes `formateur` encore utilisés sur `/admin`.
- Confirmer si la migration `084_hardening_lms_rls.sql` a été appliquée en production.

## Lot 1 — Accès et permissions
Non commencé.
