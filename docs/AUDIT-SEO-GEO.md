# AUDIT SEO / GEO — laureolivie.fr

**Date :** 16 décembre 2026  
**Dépôt :** `site-formation` (branche `main`, Next.js **16.1.6**)  
**Production de référence :** https://www.laureolivie.fr/  
**Objectif :** inventaire, crawl technique, maillage, métadonnées, sitemap/robots, GEO, corrections appliquées, prévention des régressions.

---

## Synthèse exécutive

L’architecture SEO du site est globalement saine : App Router, métadonnées via `createPageMetadata` / `buildMetadata`, sitemap dynamique, robots GEO ouverts, `llms.txt` à jour, JSON-LD Course/Article/FAQ.

**Anomalies P1 confirmées et corrigées dans le dépôt :**

1. **Satellites MOE absents du sitemap** (`/ia-redaction-cctp`, `/ia-analyse-offres-moe`, `/ia-dpgf-quantitatifs`) alors qu’elles sont indexables en production.
2. **Page Constructys absente du sitemap** (`/financement-constructys-formation-ia-btp`).
3. **Lien blog vers parcours AMO masqué** (`/formations/parcours/amo-btp` → redirect catalogue) dans `ia-amo-assistant-maitrise-ouvrage.mdx`.
4. **Audit sitemap local faux négatifs** : le parseur `GSC_EXCLUDED` excluait à tort des piliers (`/formation-ia-btp`, `/a-propos`, etc.).
5. **Maillage Constructys** : sous-menu Financement pointe désormais vers la page dédiée (plus seulement une ancre hub).

**Script de prévention :** `npm run audit:seo` (orchestrateur non destructif).

**Non déployé :** les corrections sitemap n’apparaissent en production qu’après déploiement. L’absence en prod n’est **pas** une erreur SEO du dépôt.

---

## Périmètre réellement audité

| Source | Couverture |
|--------|------------|
| Routes `app/**/page.tsx` | **287** fichiers (dont ~193 publics / marketing) |
| Sitemap local reconstruit | **282** URLs canoniques (hors avis AO Supabase) |
| Sitemap production | **398** URLs (inclut avis AO indexables) |
| Crawl HTML récursif local | Non (serveur `localhost:3000` non démarré) |
| Crawl production page-à-page | Échantillon navigateur (UA Chrome) — HEAD bloqué Cloudflare **403** |
| Google Search Console | **Non accessible** dans cette session |
| `robots.txt` / `llms.txt` / titles helpers | OK (`assert-robots-txt`, `assert-llms-txt`, `assert-branded-titles`) |
| `npm run audit:seo` | **OK** (0 erreur, 0 avertissement majeur) |

### Limites / non vérifiable

- Indexation Google réelle (GSC) et paramètre « IA générative dans la Recherche ».
- Crawl exhaustif post-JS de toutes les URLs (volume AO + CF).
- Titles/meta/H1 unitaires sur les 282 URLs (extraction runtime complète = `audit:metadescriptions-seo-geo`, non rejouée en entier ici).
- Avis AO individuels (dépendent de Supabase / ISR).
- Parcours CDT et AMO volontairement **masqués** (publication progressive) — ne pas les « réparer » sans décision éditoriale.

---

## Nouvelles pages / lots récents (Git ~14 j)

Hub **cas clients** (+ 9 fiches), **veille appels d’offres**, guide **IA BTP** (`/ressources/guide-ia-btp`), formateurs (URLs prénom+initiale), formation **maîtrise d’œuvre** mise en avant, blog cluster MOE, retours ESTP.  
Navigation : rubrique Cas clients, sous-menus unifiés, footer catalogue.

---

## Arborescence actuelle (réelle)

```
ACCUEIL (/)
├── Formations
│   ├── Catalogue (/formations) + fiches /formations/*
│   ├── Pilier (/formation-ia-btp)
│   ├── Parcours métiers (/parcours-metiers) — publié : maître d’œuvre
│   └── Landings métier / géo (/formation-ia-*, /formation-ia-btp-*)
├── Usages IA (/ia-*)
│   ├── AO / DCE, devis, CR chantier
│   └── Cluster MOE : CCTP, offres/RAO, DPGF
├── Cas clients (/cas-clients)
├── Ressources (/ressources, /blog, tutos, guides, veille AO)
├── Expertise (/a-propos, /formateurs, /retours-formations)
├── Financement (/financement-formation + Constructys)
└── Contact / Prendre RDV
```

**Arborescence « optimisée » :** inchangée structurellement — renforcement du maillage thématique MOE + présence sitemap des satellites, sans créer de nouvelles catégories.

---

## Anomalies détectées (priorisées)

| Prio | URL / sujet | Preuve | Cause | Correction | Statut |
|------|-------------|--------|-------|------------|--------|
| P1 | `/ia-redaction-cctp`, `/ia-analyse-offres-moe`, `/ia-dpgf-quantitatifs` | Absentes sitemap prod ; pages 200 indexables | `getSitemapIaTaskPaths` incomplet | Ajout LINKS dans `lib/sitemap-public-routes.ts` | Corrigé local |
| P1 | `/financement-constructys-formation-ia-btp` | Absente sitemap prod | Hors `getAdditionalMarketingRoutes` | Ajout `LINKS.financementConstructys` dans `app/sitemap.ts` | Corrigé local |
| P1 | Lien `/formations/parcours/amo-btp` | `check:links` + redirect runtime | Parcours AMO non publié | Lien → fiche AMO + AO dans MDX | Corrigé |
| P1 | Audit sitemap faux positifs | Piliers marqués exclus | Parse trop large de `gsc-redirects-2026.ts` | Parse uniquement `GSC_EXCLUDED_SITEMAP_PATHS` | Corrigé |
| P2 | `/formation-ia-construction` | 200 + canonical self, hors sitemap (liste cannibale) | Intention cannibalisation non finalisée en 301 | **Arbitrage Laure** | En attente |
| P2 | Blocs `<EnBref>` morts sur pages `/ia-*` MOE | Composant → `null` | Dette éditoriale | Retrait imports/JSX sur 3 pages | Corrigé |
| P3 | hors-sitemap warnings (prod) pour nouvelles URLs | `check:links` vs sitemap prod | Pas encore déployé | Déployer | Après déploiement |

---

## Corrections effectuées — fichiers modifiés

- `lib/sitemap-public-routes.ts` — tâches IA MOE dans sitemap  
- `app/sitemap.ts` — Constructys dans marketing  
- `content/blog/ia-amo-assistant-maitrise-ouvrage.mdx` — maillage AMO  
- `app/ia-redaction-cctp/page.tsx` — EnBref + lien DPGF  
- `app/ia-analyse-offres-moe/page.tsx` — EnBref  
- `app/ia-dpgf-quantitatifs/page.tsx` — EnBref  
- `lib/header-nav-financement.ts` — lien page Constructys  
- `scripts/audit-sitemap-routes.mjs` — exclusions GSC + cas clients + custom blog  
- `scripts/check-links.mjs` — routes dynamiques + slugs blog TS  
- `scripts/audit-seo.mjs` — **nouveau** orchestrateur  
- `package.json` — `"audit:seo"`  
- Livrables `docs/AUDIT-SEO-GEO.md`, `INVENTAIRE-SEO.csv`, `MAILLAGE-INTERNE.md`, `CHECKLIST-PUBLICATION-SEO.md`

**Aucun changement d’URL, slug, ni redirection stratégique** sans autorisation.

---

## Indexabilité technique & GEO

- **robots.txt :** Allow `/` pour Googlebot, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended ; Disallow `/api/`, `/auth/`, `/espace-apprenant/`.
- **Admin / mon-espace / formateurs :** protégés par middleware (pas Disallow robots) — conforme aux règles projet.
- **llms.txt :** présent et assert OK ; ne pas le traiter comme facteur de ranking Google.
- **Canonical :** échantillon prod OK (dont Constructys canonical complète).
- **JSON-LD :** scripts `validate:schema` disponibles ; non rejoué en totalité dans ce passage (recommandé avant merge).

---

## Cannibalisation — risques à surveiller (sans fusion auto)

| Intention | URL canonique | Concurrent à ne pas fusionner sans accord |
|-----------|---------------|-------------------------------------------|
| Formation IA BTP | `/formation-ia-btp` | Accueil, `/formations` |
| CDT fiche vs guide | `/formations/ia-conduite-travaux-suivi-chantier` | `/formation-ia-conducteur-de-travaux` |
| MOE fiche vs usages | `/formations/ia-maitrise-oeuvre` | `/ressources/guide-maitrise-oeuvre-ia`, blog MOE |
| AMO | `/formations/ia-assistance-maitrise-ouvrage` | Blog AMO (OK satellite) |
| Construction générique | `/formation-ia-construction` | Pilier — **arbitrage** |

---

## Résultats des tests (exécutés)

| Commande | Résultat |
|----------|----------|
| `npm run audit:sitemap` | 282 URLs, **0** missing, **0** extra |
| `npm run check:links` | **0** 404 / redirect-source |
| `npm run audit:seo` | **OK** |
| `npm run test:robots-txt` | OK |
| `npm run test:seo-titles` | OK |
| `npm run test:llms-txt` | OK |
| `npm run build` | Relancé en suite d’audit (voir section suite 16/12) |

---

## Indicateurs avant / après (dépôt local)

| Indicateur | Avant | Après |
|------------|-------|-------|
| URLs registre sitemap local | ~240 | **282** |
| Satellites MOE dans sitemap | 0/3 | **3/3** |
| Constructys dans sitemap | Non | **Oui** |
| Liens internes cassés (`check:links`) | 1+ | **0** |
| Pages stratégiques orphelines | 0 | **0** |
| Faux positifs exclusion GSC (piliers) | Oui | **Non** |
| Couverture inventaire CSV | — | **282** lignes |
| Blocages involontaires robots | Non détecté | Non détecté |
| Changements d’URL non autorisés | — | **0** |

Objectifs non atteints volontairement :

- Crawl HTML local exhaustif (pas de `next start` dans la session).
- Données GSC (accès absent).
- Build Next complet (à lancer avant prod).

---

## Décisions nécessitant ton accord

1. **`/formation-ia-construction`** : page 200 indexable, exclue du sitemap (`SITEMAP_REDIRECTED_CANNIBAL_PATHS`) **sans** 301 (contrairement à `/expert-ia-btp`). Suite 16/12 : En bref retiré + lien explicite vers le pilier `/formation-ia-btp`. Options restantes : (A) **301 → `/formation-ia-btp`**, (B) réintégrer sitemap + différenciation nette, (C) `noindex`.
2. **Publication parcours** CDT / AMO / référent IA : rester masqués ou publier (impact nav + sitemap + `llms:sync`). Redirect 301 AMO → `/formations` ajouté (aligné CDT / référent).
3. **Paramètre GSC « IA générative »** : ne pas modifier sans validation.
4. **Permissions entraînement** (GPTBot vs OAI-SearchBot) : ne pas restreindre sans validation.
5. **Commit / push / déploiement** : en attente de ton feu vert.

---

## Suite 16/12 (après « continu »)

- Redirect 301 `/formations/parcours/amo-btp` → `/formations` (aligné CDT / référent).
- Retrait des blocs « En bref » morts : CR chantier, DCE, devis, landing construction.
- Landing `/formation-ia-construction` : lien contextuel vers le pilier `/formation-ia-btp` (sans 301 — arbitrage ouvert).
- Contre-audit : `npm run audit:seo` + `check:links` → **OK**.
- `npm run build` : compilation Turbopack OK ; phase TypeScript longue / non finalisée dans la session (lock `.next` possible si un autre build tourne). Relancer le build avant déploiement.

## Actions après déploiement

1. Vérifier dans GSC que le sitemap `https://www.laureolivie.fr/sitemap.xml` est lu sans erreur.
2. Contrôler la présence des 4 nouvelles URLs sitemap (3 `/ia-*` MOE + Constructys).
3. Inspection URL des pages prioritaires (cas clients, guide IA BTP, fiches MOE/AMO, satellites).
4. Relancer `npm run audit:seo` et `LOCAL_URL=https://www.laureolivie.fr npm run check:links` (UA navigateur si CF).
5. Ne pas soumettre en masse via Indexing API (réservée JobPosting / live).

---

## Livrables associés

- [`docs/INVENTAIRE-SEO.csv`](./INVENTAIRE-SEO.csv)  
- [`docs/MAILLAGE-INTERNE.md`](./MAILLAGE-INTERNE.md)  
- [`docs/CHECKLIST-PUBLICATION-SEO.md`](./CHECKLIST-PUBLICATION-SEO.md)  
- Rapport machine : `tmp/audit-seo-report.json`
