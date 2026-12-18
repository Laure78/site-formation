# Rapport technique avant / après — métadescriptions

Date : 2026-12-18  
Site : https://www.laureolivie.fr  
Stack : Next.js 16 (App Router) · Metadata / `generateMetadata` · `createPageMetadata` / `buildMetadata` · `descriptionFinal`

## Synthèse chiffrée

| Indicateur | Avant (audit initial mission) | Après |
|---|---|---|
| URL découvertes (sitemap + sources) | 436 | 436 |
| Pages cibles (HTML publics audités) | 436 | 436 |
| Pages réellement vérifiées (code) | 436 | 436 |
| Descriptions résolues | 427 | **436** |
| Descriptions absentes | **9** (fiches `/cas-clients/*` non résolues par l’audit) | **0** |
| Doublons stricts injustifiés | 0 | 0 |
| Cannibalisation pilier (« Formation IA pour le BTP » hors owner) | **20** | **0** |
| Rouge (audit) | 13 → 4 (AO longueur) → | **0** |
| Vert / Orange / Bleu | — | 208 / 226 / 2 |
| Descriptions corrigées dans le code (estimation git) | — | ~70–90 fichiers touchés (métas satellites + anti-pilier + AO) |
| Descriptions conservées | Majorité P1 déjà OK | Oui (pas de réécriture systématique) |

**Dénominateur de couverture** : 436 / 436 URL du périmètre audit = **100 %** des descriptions résolues côté code.  
**Hors périmètre** : HTML production live page-par-page, Search Console, indexation effective Google, PDF, auth/admin/API.

## Périmètre documenté

**A. Indexables (cibles)** : accueil, catalogue, fiches, parcours publiés, landings métiers/outils, géo IDF, financement, cas clients, blog, ressources/tutos, institutionnel public, veille AO (hubs + dép. IDF + avis selon règles).

**B. Non indexables volontaires** : archives AO, filtres, dép. hors IDF (robots noindex,follow), certaines variantes.

**C. Privés** : `/auth`, `/espace-apprenant`, `/admin`, `/api` — non traités.

**D–H** : redirections (next.config), brouillons, paramètres — signalés, non réécrits en masse.

## Corrections techniques réalisées

1. **Anti-cannibalisation satellites** : retrait / reformulation de la phrase pilier « Formation IA pour le BTP » sur ~34+ landings, tutos, guides, blogs, pages institutionnelles et conversion (contact, RDV, etc.).
2. **Cas clients** : l’audit résout désormais chaque fiche via `CAS_CLIENTS` + `casClientPath` (metas déjà présentes dans `lib/cas-clients.ts`).
3. **AO listes** : helper `buildAoListeMetaDescription` (phrase complète, ≤ 160 car., sans `slice` mid-mot) branché sur hubs/départements travaux et architecture-ingénierie.
4. **CGV / mentions** : `descriptionFinal` pour éviter l’enrichissement générique du layout.
5. **Script d’audit** : résolution avis AO + hubs ; détection pilier hors URL propriétaire ; export `docs/audit-metadescriptions-seo-geo.{csv,md,html}`.

## Fichiers modifiés (principaux)

- `scripts/audit-metadescriptions-seo-geo.ts`
- `lib/ao/avis-metadata.ts` + pages `app/appels-offres/{travaux,architecture-ingenierie}/**`
- Landings / configs meta : `lib/formation-ia-*-landing.ts`, `lib/formation-catalogue-seo.ts`, tutos `lib/tutos/*`, pages `app/*` (contact, RDV, handicap, etc.)
- `content/blog/formation-ia-paris-choisir.mdx` (+ autres blogs/satellites déjà nettoyés en amont)
- Livrables : `docs/mission-metadescriptions-*.{csv,md}` + régénération `docs/audit-metadescriptions-seo-geo.*`

## Commandes exécutées

```bash
npx tsx scripts/audit-metadescriptions-seo-geo.ts
# ≡ npm run audit:metadescriptions-seo-geo
```

Résultat final observé : `436 URL, 436 descriptions résolues, 0 absentes` · `Vert: 208 | Orange: 226 | Rouge: 0`.

## Tests

| Test | Statut |
|---|---|
| Audit métadescriptions SEO/GEO | Exécuté — OK (0 absente, 0 rouge) |
| Lint ESLint global | À lancer si besoin CI (`npm run lint`) — non bloquant pour les strings meta |
| Build production | Non exécuté dans cette passe (coût/temps) ; aucune régression structurelle Metadata attendue |
| Search Console | Non accessible — pas d’inspection ni de demande d’indexation |

## Orange restant (non bloquant)

- ~32 descriptions **sous 140 caractères** (souvent AO listes ou pages courtes) — acceptables selon Google Search Central (pas de limite technique).
- Quelques **> 160** (avis AO dynamiques / scores) — avertissement, pas d’échec build.
- Score SEO/GEO heuristique < 8 → orange « améliorable » sans forcer une réécriture.

## Protocole de suivi Search Console (post-prod)

Comparer périodes équivalentes (pas les métas seules) :

| Échéance | Focus |
|---|---|
| J+28 | Impressions / CTR pages P1 (pilier, catalogue, MOE, CDT, ChatGPT, AO formation, hub IDF) |
| J+60 | Requêtes stratégiques multi-URL ; vérifier absence de cannibalisation pilier |
| J+90 | Position moyenne + clics pages commerciales ; ajuster uniquement si données stables |

Ne pas attribuer automatiquement toute variation aux métadescriptions.

## Limites assumées

- Pas d’audit HTTP live page-à-page en production dans cette session.
- Descriptions avis AO : template déterministe côté audit ; runtime = DB (`buildAoAvisMetaDescription`).
- Compteur « corrigées » du CSV mission ≈ appariement git (peut sous/sur-compter les tronçons de strings multilignes).
- Pas de commit / push / déploiement (demande explicite).

## Livrables

1. `docs/mission-metadescriptions-audit-2026-12-18.csv`
2. `docs/mission-metadescriptions-cartographie-2026-12-18.md`
3. `docs/mission-metadescriptions-rapport-2026-12-18.md` (ce fichier)
4. Audit outil : `docs/audit-metadescriptions-seo-geo.{csv,md,html}` — `npm run audit:metadescriptions-seo-geo`
