# Audit initial — Veille appels d'offres

**Date** : 2026-12-15  
**Branche** : `feat/audit-fiabilisation-appels-offres`  
**Site de référence** : https://www.laureolivie.fr/appels-offres  
**Statut Phase 1** : terminée (diagnostic + sauvegarde)  
**WIP local préservé** : modifications « cas-clients » non commités (sitemap, internal-links, llms, pages cas-clients)

---

## 1. État initial

### 1.1 Git

| Élément | Valeur |
|--------|--------|
| Branche de départ | `main` @ `900c9f56` |
| Branche de travail | `feat/audit-fiabilisation-appels-offres` |
| WIP non lié AO | Cas clients (à ne pas écraser) |
| Stash existants | `stash@{0}` videos · `stash@{1}` meta/llms |

### 1.2 Stack & versions (package.json)

| Dépendance | Version |
|------------|---------|
| Next.js | 16.1.6 |
| React | 19.2.3 |
| TypeScript | ^5 |
| Tailwind | ^4 |
| @supabase/supabase-js | ^2.99.0 |
| Playwright (dev) | ^1.63.0 |
| Node | ≥ 20 |

### 1.3 Arborescence module AO

```
app/appels-offres/
  page.tsx                    # Hub ISR (défaut travaux / France)
  filtre/page.tsx             # Vues filtrées (rewrite middleware)
  travaux/ + [departement]/
  architecture-ingenierie/ + [departement]/
  avis/[id]/page.tsx
  archives/ · sources/ · barometre-ile-de-france/
components/appels-offres/     # 20 composants UI
lib/ao/                       # 19 modules (queries, normalize, geo, cpv…)
scripts/import-ao/            # BOAMP, TED, DECP, upsert, repair*
supabase/migrations/
  079_veille_ao.sql
  080_… 081_… 082_veille_ao_avis_extras.sql
.github/workflows/veille-ao-import.yml  # cron 06h/18h UTC
```

### 1.4 Sources & sync

| Source | Connecteur | Endpoint utilisé | Sync |
|--------|------------|-----------------|------|
| BOAMP (DILA) | `fetch-boamp.ts` | OpenDataSoft Explore **v2.1** `…/datasets/boamp/records` | 2×/j |
| TED (UE) | `fetch-ted.ts` | `https://api.ted.europa.eu/v3/notices/search` ITERATION | 2×/j |
| DECP | `fetch-decp.ts` | data.gouv / API DECP | 1×/j (cron matin) |

Déduplication upsert : `UNIQUE (source, id_source)`.  
Cache Next : tag `avis`, revalidate 3600 s + invalidation post-import.

### 1.5 Données live (prod, 2026-12-15)

| Indicateur | Valeur observée |
|------------|-----------------|
| Avis en cours (compteur hub) | 575 |
| Dont IDF | 120 |
| Travaux CPV 45 (liste défaut) | 276 (14 pages × 20) |
| Dernière MAJ affichée | 15 décembre 2026 |
| Hub TTFB (HEAD) | ~0,36 s · HTTP 200 |
| Filtre `?departement=78` TTFB | ~0,38 s · HTTP 200 |
| Baromètre TTFB | ~0,26 s · HTTP 200 |
| Taille HTML hub (GET) | ~351 Ko |

### 1.6 Contrôles automatisés Phase 1

| Contrôle | Résultat | Preuve |
|----------|----------|--------|
| Lint AO (`lib/ao`, composants, routes, import) | **Échec** (3 warnings unused `_tp/_nl/_le` dans `upsert.ts`) | `tmp/audit-ao/lint-phase1.txt` |
| `tsc --noEmit` projet entier | **Bloqué / trop long** en session (pas de verdict fiable) | À relancer en Phase 8 |
| Build production | Non exécuté en Phase 1 (coût) | Prévu après corrections |
| Tests unitaires AO dédiés | **Absents** | — |
| Playwright AO | **Absents** | À créer Phase 8 |
| Captures référence | Mobile + desktop | `docs/audit-ao-assets/ao-hub-*-phase1.png` |

### 1.7 Baromètre IDF

Page **stub** (`noindex`) : aucun chiffre, référence un `lib/ao/stats.ts` **inexistant**.  
`llms.txt` annonce pourtant un baromètre chiffré — écart produit / contenu.

---

## 2. Anomalies reproductibles (confirmées)

| ID | Anomalie | Criticité | Fichiers | Cause |
|----|----------|-----------|----------|-------|
| A01 | Hub H1 « Île-de-France » mais filtre département = « Toute la France » et liste France entière | **Haute** (UX + promesse) | `app/appels-offres/page.tsx`, `AoSearchPanel.tsx`, `getCachedHubDefaultBundle` | Pas de présélection IDF côté données ni UI |
| A02 | Recherche mot-clé sensible aux accents (`étanchéité` ≠ `etancheite`) | **Haute** | `lib/ao/queries.ts` `matchesFilters` | `toLowerCase()` sans fold Unicode |
| A03 | Corpus jusqu’à 8000 lignes chargé puis filtré en mémoire pour pagination / totaux | **Haute** (perf / scalabilité) | `lib/ao/queries.ts` | Pas de `count` / `range` PostgREST pour listes filtrées hors page 1 |
| A04 | Tri sans critère secondaire stable (`id` / `source+id_source`) | **Moyenne** | `sortAvis` | Risque de doublons / trous entre pages |
| A05 | BOAMP : pas de retry 429/5xx (contrairement à TED) | **Moyenne** | `fetch-boamp.ts` | Import fragile sous charge |
| A06 | Pas de verrou d’import / journal de sync par source | **Moyenne** | `run-incremental.ts`, schéma SQL | Imports simultanés possibles ; pas de fraîcheur par source |
| A07 | Types d’avis incomplets : pas d’annulé / rectificatif / préinformation distincts | **Haute** (qualité métier) | `constants.ts`, `computeStatut`, mappeurs BOAMP/TED | Modèle `en_cours\|cloture\|attribue` uniquement |
| A08 | Géo : mélange lieu d’exécution et adresse acheteur (TED `buyer-post-code` dans la même liste ; BOAMP préfère IDF parmi codes mixtes) | **Haute** | `fetch-ted.ts`, `primaryDepartement` | Filtres département faux positifs / faux négatifs |
| A09 | Baromètre non opérationnel (stub + fichier stats manquant) | **Haute** vs promesse éditoriale | `barometre-ile-de-france/page.tsx` | Feature inachevée |
| A10 | Lint warnings upsert (destructuring renommé unused) | **Basse** | `scripts/import-ao/upsert.ts` | ESLint unused vars |
| A11 | Catégories métiers (gros œuvre, VRD, AMO…) absentes | **Moyenne** (cahier des charges) | UI + modèle | Seulement `travaux` / `archi_inge` |
| A12 | Compteur hub « Travaux » absent de la grille (4 cases : en cours, IDF, travaux dans snap mais 4e = MAJ ; archi non affiché) | **Basse** | `AoHubView.tsx` | Snapshot a `archi` non affiché ; libellés « consultations » vs « avis » flous |
| A13 | Champ BOAMP `etat` lu mais non exploité (annulations) | **Moyenne** | `fetch-boamp.ts` | Mapping incomplet |
| A14 | DECP correctement exclu des « en cours » en requête — **OK** | — | `queries.ts` | Non-anomalie (contrôle positif) |

---

## 3. Hypothèses à vérifier (non confirmées)

| ID | Hypothèse | Comment vérifier |
|----|-----------|------------------|
| H01 | Migration 081/082 peut-être absente sur certains environnements | Logs upsert « stripped columns » ; `information_schema` |
| H02 | Doublons BOAMP↔TED pour une même procédure (pas de rapprochement inter-sources) | Comparer `contractfolderid` / publication-number vs idweb |
| H03 | `date_limite` sans fuseau explicite Paris sur certains TED | Échantillon timestamps |
| H04 | Lighthouse LCP > 2,5 s (hero image + HTML 351 Ko) | `npm run perf:lighthouse` × 3 |
| H05 | Import partiel marqué OK si une source échoue après l’autre | Lire sortie Actions + exit codes |

---

## 4. Plan de correction (par phase)

### Phase 2 — Données

1. Fold accents + recherche unifiée (`lib/ao/text-search.ts`).
2. Tri stable + pagination cohérente.
3. Retry BOAMP (429/5xx) + timeout.
4. Table `veille_ao.sync_runs` (migration additive) + verrou advisory / fichier lock.
5. Classification avis : nature/type TED → `annule`, `rectificatif`, `preinformation` (étendre CHECK statut ou colonne `nature_avis`).
6. Géo : prioriser `code_departement_prestation` / place-of-performance ; ne plus injecter buyer CP avant lieu d’exécution ; ne pas forcer IDF si prestation hors IDF.
7. Journal `maj` par source exposé au hub.
8. Référentiel métiers CPV (`lib/ao/metiers.ts`) — labels **non officiels**.

### Phase 3 — Moteur

1. Présélection IDF sur hub (sauf URL déjà filtrée).
2. Multi-départements (`departements=75,78`).
3. Famille « tous » + filtres métiers + avancés (acheteur, source, dates, procédure, montant).
4. Règles ET/OU documentées ; reset page sur changement filtre.

### Phase 4–5 — UX / fiches

1. Hero compact, indicateurs fiables, chips filtres, encart IA existant à conserver.
2. Fiche : rubriques Synthèse / Calendrier / Technique / Actions ; « Information non disponible… ».

### Phase 6 — Baromètre

1. Implémenter `lib/ao/stats.ts` depuis DECP uniquement.
2. Seuils méthodologiques (≥ 30 marchés) ; noindex tant que non validé **ou** publication avec limites.

### Phase 7–8 — Perf / a11y / SEO / tests

1. Requêtes paginées serveur ; indexes si explain le justifie.
2. Playwright T01–T22 + jeux déterministes.
3. Lint / tsc / build / recette.

### Phase 9 — Roadmap seulement (favoris, alertes, export…) — pas avant tests bloquants verts.

---

## 5. Critères de validation Phase 1 (bloquants pour passer Phase 2)

- [x] Branche créée sans perte du WIP utilisateur  
- [x] Cartographie routes / connecteurs / schéma / cron  
- [x] Anomalies confirmées vs hypothèses séparées  
- [x] Captures de référence archivées  
- [x] Mesures TTFB initiales  
- [x] Document `docs/audit-appels-offres.md` rédigé  
- [ ] Lint AO à 0 warning — **à corriger en Phase 2 (A10)**  
- [ ] Build — reporté après correctifs critiques  

**Décision** : les critères bloquants d’audit sont remplis ; Phases 2–6 implémentées en code (voir `docs/recette-appels-offres.md`).

---

## 6. Captures & perf

- Mobile : `docs/audit-ao-assets/ao-hub-mobile-phase1.png`  
- Desktop : `docs/audit-ao-assets/ao-hub-desktop-phase1.png`  
- Perf : `tmp/audit-ao/perf-phase1.txt`

---

## 7. Notes sécurité

- Lecture prod uniquement pendant l’audit.  
- Aucune migration destructive.  
- Aucune clé exposée dans ce document.  
- Schéma `veille_ao` : pas d’accès anon RLS public (service_role) — conforme.
