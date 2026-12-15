# Recette — Veille appels d'offres

**Branche** : `feat/audit-fiabilisation-appels-offres`  
**Date** : 2026-12-15  
**Déploiement prod** : non effectué (conformément au cahier des charges)

---

## 1. Synthèse de l’intervention

Audit complet du module `/appels-offres`, puis correctifs ciblés (pas de réécriture totale) :

- Fiabilisation données (natures d’avis, géo lieu ≠ siège, retry BOAMP, verrou d’import, sync partielle).
- Moteur : recherche sans accents, tri stable, zone IDF par défaut, multi-filtres (métiers, acheteur, source).
- UX hub + fiches + baromètre calculé (DECP, seuil N≥30).
- Tests unitaires déterministes OK ; smoke Playwright partiel (T19 overflow constaté puis corrigé en code).

## 2. Anomalies confirmées

Voir `docs/audit-appels-offres.md` (A01–A14). Principales : hub France vs promesse IDF, accents, géo acheteur, baromètre stub, natures incomplètes, overflow tablette.

## 3. Causes techniques

- Filtrage mémoire sans fold Unicode ; hub default sans `zone=idf`.
- `primaryDepartement` / TED mélangeaient siège acheteur et lieu d’exécution.
- Modèle statut trop pauvre ; baromètre non branché (`stats.ts` absent).
- Tableau résultats affiché dès `md` (768px) → overflow horizontal.

## 4. Corrections réalisées

| Sujet | Correction |
|-------|------------|
| Accents | `lib/ao/text-search.ts` |
| Natures | `lib/ao/nature-avis.ts` + mapping BOAMP/TED |
| Géo | `resolveDepartementsBoamp`, `resolveTedGeo` séparé acheteur/exécution |
| Sync | retry BOAMP, lock `import-lock.ts`, import partiel ≠ succès |
| Hub IDF | bundle cache `v2-idf`, UI zone IDF |
| Métiers | `lib/ao/metiers.ts` + filtres avancés |
| Fiches | rubriques Synthèse / Calendrier / Technique / Actions |
| Baromètre | `lib/ao/stats.ts` + page calculée, noindex, seuil 30 |
| Overflow | cartes jusqu’à `lg`, tableau `lg+` |
| Lint upsert | variables omises marquées `void` |

## 5. Fichiers modifiés / ajoutés (principaux)

- `lib/ao/*` (queries, normalize, geo-fr, types, index, text-search, nature-avis, metiers, delai-restant, stats)
- `components/appels-offres/{AoHubView,AoSearchPanel,AoResultsTable,AoEncartIa}.tsx`
- `app/appels-offres/{page,filtre/page,avis/[id]/page,barometre-ile-de-france/page}.tsx`
- `scripts/import-ao/{fetch-boamp,fetch-ted,run-incremental,repair-ted-departements,upsert,import-lock}.ts`
- `supabase/migrations/083_veille_ao_nature_sync.sql`
- `scripts/assert-ao-text-search.ts`, `scripts/playwright-ao-smoke.mjs`
- `docs/audit-appels-offres.md`, `docs/recette-appels-offres.md`, `docs/roadmap-ao-phase9.md`
- `package.json` (`test:ao`, `test:ao:smoke`)

**Non touché volontairement** : WIP cas-clients local (préservé sur la branche).

## 6. Migrations proposées

Fichier **additif** : `supabase/migrations/083_veille_ao_nature_sync.sql`

- Colonnes `nature_avis`, `departement_acheteur`
- Table `veille_ao.sync_runs`

Application : `npm run db:migrate:veille-ao` (ou script existant) **après revue**. Aucune destruction.

## 7–10. Tests

| ID | Statut | Preuve |
|----|--------|--------|
| Asserts unitaires (accents, natures, géo, métier) | **Réussi** | `tmp/audit-ao/assert-text-search.txt` · `npm run test:ao` |
| Lint module AO | **Réussi** | `tmp/audit-ao/lint-phase2.txt` |
| T01 chargement hub | **Réussi** (prod + local post-build) | Playwright smoke |
| T02 accents (compteur résultats) | **Réussi** (3 = 3 pour étanchéité / etancheite, zone France) | `tmp/audit-ao/overflow-after-build.txt` — le libellé de query diffère, pas le total |
| T17 recherche vide | **Réussi** | Playwright smoke |
| T19 responsive | **Réussi** post-build (overflow 0 aux largeurs 320–1440) | `tmp/audit-ao/overflow-after-build.txt` + smoke local |
| T03–T16, T18, T20–T22 | **Partiels / bloqués** | Pas de suite E2E complète ni réimport prod (écriture interdite) |
| Build production | **Réussi** | `tmp/audit-ao/build-phase.txt` · exit 0 |
| tsc projet entier | Non concluant (trop long en session) | Relancer avant merge |

## 11. Captures

- Avant : `docs/audit-ao-assets/ao-hub-mobile-phase1.png`, `ao-hub-desktop-phase1.png`
- Après : à reprendre post-déploiement / rebuild local

## 12. Perf

| Mesure | Avant (prod 2026-12-15) |
|--------|-------------------------|
| Hub TTFB HEAD | ~0,36 s |
| Filtre dép. 78 | ~0,38 s |
| HTML hub | ~351 Ko |

Pas encore de Lighthouse ×3 post-fix (environnement / temps). Objectif CWV : à mesurer en RUM, pas confondre TBT et INP.

## 13. Risques résiduels

- Corpus toujours chargé largement en mémoire (plafond 8000) — pagination SQL pure non finalisée.
- Rapprochement BOAMP↔TED inter-sources non fait (volontaire : pas de fusion incertaine).
- Migration 083 non appliquée en prod → colonnes optionnelles ignorées jusqu’à migrate (upsert strip déjà prévu).
- Changement géo (plus de département inventé depuis acheteur) peut **baisser** le volume IDF affiché — comportement correct mais à expliquer à Laure.
- Suite Playwright T03–T22 incomplète (pas de fixtures déterministes connectées à Supabase lecture).

## 14. Fonctionnalités reportées

Voir `docs/roadmap-ao-phase9.md` (favoris, alertes, exports, GO/NO GO IA).

## 15. Procédure de déploiement

1. Revue PR branche `feat/audit-fiabilisation-appels-offres` (séparer ou exclure WIP cas-clients).
2. Appliquer migration `083` sur Supabase staging puis prod.
3. `npm run test:ao` + lint + build.
4. Déployer ; déclencher workflow import ou attendre cron.
5. Vérifier hub `?zone=idf`, baromètre, une fiche avis, `npm run test:ao:smoke`.
6. `npm run llms:sync` si textes hub changés côté contenu indexable.

## 16. Retour arrière

1. Revert git de la PR.
2. Migration 083 additive : colonnes/table peuvent rester (compatibles) ou DROP manuel si besoin.
3. Invalider cache tag `avis` / redéployer ISR.
4. Ancien bundle hub sans IDF : restaurer clé cache précédente si nécessaire.

---

## Auto-audit (« es-tu sûr ? »)

| Rôle | Verdict |
|------|---------|
| Développeur senior | Correctifs solides sur le cœur ; pagination SQL et E2E complets encore incomplets — **pas prêt à garantir 100 % T01–T22**. |
| QA | Unitaires OK ; T01/T02/T17/T19 OK en local post-build ; reste de la grille Txx partiel. |
| Dirigeant PME BTP | Hub IDF + métiers + encart formation : mieux aligné métier. |
| Chargé d’affaires | Filtres avancés utiles ; attention volume IDF après fix géo. |
| MOE | Famille archi/ingé + métiers AMO/OPC/économie présents. |
| Mobile | Overflow 768 corrigé et retesté (0 px). |

**Recommandation mise en production** : **conditionnelle** — OK technique pour staging après migration `083` et exclusion du WIP cas-clients ; **pas de GO prod** tant que la grille T03–T22 et la validation métier Laure (volume IDF post-fix géo) ne sont pas bouclées.
