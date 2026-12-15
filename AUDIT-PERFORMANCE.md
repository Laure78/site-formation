# AUDIT-PERFORMANCE.md

**Site :** https://www.laureolivie.fr/  
**Date d’audit :** 14–15 décembre 2026  
**Branche de travail :** `main`  
**Stack vérifiée :** Next.js **16.1.6** (App Router) · React **19.2.3** · TypeScript · Tailwind CSS **v4** · Node ≥ 20 · npm (`package-lock.json`)

---

## 1. Synthèse exécutive

### État initial

| Environnement | Source | Accueil mobile | Catalogue `/formations` mobile |
|---|---|---|---|
| Production (07/12/2026) | `docs/perf/baseline-2026-12-07/` | Perf **90**, LCP **3,6 s**, TBT **90 ms**, CLS **0** | Perf **54**, LCP **4,6 s**, TBT **2 150 ms**, CLS **0** |
| Production desktop (07/12/2026) | idem | Perf **94**, LCP **0,9 s**, TBT **170 ms** | Non mesuré |
| Local post-correctif (07/12/2026) | idem | Perf **83** (lab local, non comparable à la prod) | TBT **110 ms** (LCP local non comparable) |

Architecture réelle : **serveur Node.js** (`npm run start`) déployé via **Railway** (`railway.toml`, Railpack). **Pas d’export statique**. Cloudflare devant l’origine. Supabase pour LMS / AO / auth. Vercel.json ne contient que des crons API.

### Principaux ralentissements (preuves)

1. **P0 — TBT catalogue** : hydratation lourde (filtre client + **ContactForm** ~585 lignes dans le chemin critique de `/formations`). Baseline prod : TBT **2 150 ms**.
2. **P0 — Polices redondantes** : layouts commerciaux chargeaient **Poppins** (4 graisses, ~48 Ko pour une seule graisse observée) **en plus** d’Inter + Outfit du layout racine.
3. **P1 — Logo header** : `next/image` sans `sizes` → variante jusqu’à **w=2048** (~39 Ko) pour un logo affiché ~208 px.
4. **P1 — CSS bloquant** : ~54 Ko de CSS initial (Tailwind agrégé) — **300 ms** estimés render-blocking (Lighthouse).
5. **P1 — LCP accueil mobile** : élément LCP = image hero (ancienne maquette visible mobile) ; délai principalement **resource load + render**, TTFB document ~240–270 ms (OK vs objectif 800 ms).

### Corrections réalisées (dans le dépôt)

| Commit / zone | Contenu |
|---|---|
| `0a7050e9` | Suppression Poppins layouts commerciaux ; `sizes` logos header/footer/drawer ; `FormationsContact2027Deferred` (idle + IntersectionObserver) |
| Suites (HEAD) | `fetchPriority="high"` hero accueil ; `images.formats` AVIF/WebP explicites ; scripts `perf:lighthouse` / `perf:probe` ; pages légales sans Poppins |
| Infra existante | Cache headers (`s-maxage`, immutable static) ; GSAP/Lenis conditionnels ; widgets layout différés ; `optimizePackageImports` lucide/supabase |

### Gains réellement mesurés

| Mesure | Statut |
|---|---|
| Lighthouse prod avant (07/12/2026) | **Mesuré** — rapports JSON dans `docs/perf/baseline-2026-12-07/` |
| Lighthouse prod après (15/12/2026) | **Non mesuré** — Cloudflare 403 depuis l’agent ; chrome-launcher échoue (`waiting for dynamic debugging port`) |
| Lighthouse / Playwright local après | **Non mesuré** — Chromium headless **SIGABRT / EPERM** dans l’environnement agent |
| Curl TTFB local `next start` | **Partiellement mesuré** — un démarrage réussi a donné TTFB HTML ~**97 ms** sur `/` (localhost), puis instabilité sandbox |
| INP (lab instrumenté) | **Non mesuré** |
| INP / CWV CrUX (terrain) | **Non mesuré** — PageSpeed API **429** ; CrUX non récupéré |
| Gains % LCP/TBT attribués au code | **Non annoncés** — pas de couple avant/après comparable post-correctifs sur le même environnement |

### Problèmes restant à résoudre

1. Rejouer **Lighthouse 12.8.2** (3 runs, médiane) en local hors agent : prod + `PORT=3010 npm run start`.
2. Réduire encore le JS catalogue (grille filtres côté client) si le TBT reste > 200 ms.
3. Surveiller le **CSS global ~81 Ko** source (`app/globals.css`) — budget render-blocking.
4. Valider manuellement les réglages **Cloudflare** (section 4) — non modifiés ici.
5. Ne pas confondre TBT lab et **INP** terrain.

---

## 2. Tableau comparatif avant/après

**Légende environnement :**  
- `LH-prod-2026-12-07` = Lighthouse 12.8.2, mobile `cpuSlowdownMultiplier=4`, URL production.  
- `Après` = Non mesuré dans cette session agent (outils headless bloqués).

### Accueil `/` — mobile

| Indicateur | Avant | Après | Gain | Objectif | Statut | Environnement |
|---|---|---|---|---|---|---|
| Perf Lighthouse | 90 | Non mesuré | Non mesuré | ≥ 90 | Partiel | LH-prod-2026-12-07 |
| LCP | 3,6 s | Non mesuré | Non mesuré | ≤ 2,5 s | Hors cible (avant) | LH-prod-2026-12-07 |
| FCP | 1,3 s | Non mesuré | Non mesuré | ≤ 1,8 s | OK (avant) | LH-prod-2026-12-07 |
| TBT | 90 ms | Non mesuré | Non mesuré | ≤ 200 ms | OK (avant) | LH-prod-2026-12-07 |
| CLS | 0 | Non mesuré | Non mesuré | ≤ 0,1 | OK (avant) | LH-prod-2026-12-07 |
| TTFB document | 240 ms | Non mesuré | Non mesuré | ≤ 800 ms | OK (avant) | LH-prod-2026-12-07 |
| Poids total | 677 KiB | Non mesuré | Non mesuré | ≤ 1 Mo | OK (avant) | LH-prod-2026-12-07 |
| INP | Non mesuré | Non mesuré | Non mesuré | ≤ 200 ms | Non mesuré | — |
| Accessibilité | Non mesuré (run perf-only) / 96 desktop | Non mesuré | — | ≥ 95 | Desktop OK | LH-prod desktop |
| SEO | 100 (desktop) | Non mesuré | — | ≥ 95 | OK (avant) | LH-prod desktop |

### Catalogue `/formations` — mobile

| Indicateur | Avant | Après | Gain | Objectif | Statut | Environnement |
|---|---|---|---|---|---|---|
| Perf Lighthouse | 54 | Non mesuré | Non mesuré | ≥ 90 | Critique (avant) | LH-prod-2026-12-07 |
| LCP | 4,6 s | Non mesuré | Non mesuré | ≤ 2,5 s | Hors cible (avant) | LH-prod-2026-12-07 |
| FCP | 1,2 s | Non mesuré | Non mesuré | ≤ 1,8 s | OK (avant) | LH-prod-2026-12-07 |
| TBT | 2 150 ms | Non mesuré | Non mesuré | ≤ 200 ms | Critique (avant) | LH-prod-2026-12-07 |
| CLS | 0 | Non mesuré | Non mesuré | ≤ 0,1 | OK (avant) | LH-prod-2026-12-07 |
| TTFB document | 270 ms | Non mesuré | Non mesuré | ≤ 800 ms | OK (avant) | LH-prod-2026-12-07 |
| Poids total | 848 KiB | Non mesuré | Non mesuré | ≤ 1 Mo | OK (avant) | LH-prod-2026-12-07 |
| INP | Non mesuré | Non mesuré | Non mesuré | ≤ 200 ms | Non mesuré | — |

### Accueil `/` — desktop

| Indicateur | Avant | Après | Gain | Objectif | Statut | Environnement |
|---|---|---|---|---|---|---|
| Perf Lighthouse | 94 | Non mesuré | Non mesuré | ≥ 95 | Quasi (avant) | LH-prod-2026-12-07 |
| LCP | 0,9 s | Non mesuré | Non mesuré | ≤ 2,5 s | OK | LH-prod-2026-12-07 |
| TBT | 170 ms | Non mesuré | Non mesuré | ≤ 200 ms | OK | LH-prod-2026-12-07 |
| CLS | 0,001 | Non mesuré | Non mesuré | ≤ 0,1 | OK | LH-prod-2026-12-07 |

### Autres pages prioritaires (AO, MOE, blog, formateurs, financement, contact, ressources, avis)

| Indicateur | Avant | Après | Gain | Objectif | Statut | Environnement |
|---|---|---|---|---|---|---|
| Scores Lighthouse / CWV | Non mesuré | Non mesuré | Non mesuré | Voir phase 4 | Non mesuré | Session 15/12/2026 |

---

## 3. Journal des interventions

| Fichier | Problème | Correction | Justification | Impact mesuré | Risque résiduel | Retour arrière |
|---|---|---|---|---|---|---|
| `app/formations/layout.tsx` (+ a-propos, claude-ai-btp, financement, conducteur) | Poppins ×4 graisses en plus d’Inter/Outfit | Layout = `children` uniquement | Charte runtime = Inter/Outfit ; Poppins doublon réseau | Non mesuré (attendu : −4 requêtes font / −~50–80 Ko) | Faible — typo légale inchangée sur pages doc | `git revert 0a7050e9` (partiel) |
| `components/formations/catalogue-2027/FormationsContact2027Deferred.tsx` + `app/formations/page.tsx` | ContactForm hydraté immédiatement | Dynamic `ssr:false` + idle / IO | Coupe le gros chunk JS du chemin critique | Non mesuré (attendu : baisse TBT) | Formulaire absent sans JS / léger délai avant affichage | Restaurer import direct `FormationsContact2027` |
| `components/Header.tsx`, `HeaderMobileDrawer.tsx`, `Footer.tsx` | Logo sans `sizes` → 2048 px | `sizes="208px"` / `160px` / `352px` | Affichage réel ≪ intrinsèque 1024 | Non mesuré (avant : ~39 Ko logo) | Faible | Retirer attributs `sizes` |
| `components/landing/AccueilHeroSection.tsx` | LCP desktop retardé | `fetchPriority="high"` (+ `priority` existant) | Priorise le vrai LCP ≥900 px (image masquée &lt;900 px) | Non mesuré | Faible | Retirer `fetchPriority` |
| `next.config.ts` | Formats image implicites | `formats: ['image/avif','image/webp']` | Documente / force la chaîne moderne | Non mesuré | Faible (déjà défaut Next récent) | Retirer la clé `formats` |
| Pages légales (réclamations, RI, accessibilité, livret, infos) | Poppins local | Alignement Inter/Outfit | Cohérence + moins de fonts | Non mesuré | Très faible | Réintroduire `next/font` Poppins |
| `scripts/lighthouse-baseline.mjs` | Chrome path fragile | Détection Chrome/Playwright + best-practices | Reproductibilité | N/A | — | — |
| `scripts/perf-playwright-probe.mjs` + `package.json` | Alternative si LH bloque | Probe Navigation Timing | Contournement chrome-launcher | Échec agent (SIGABRT) | — | — |

**Préservé :** modifications non liées (`lib/ao/*` initialement, puis travail parallèle **cas-clients** en cours — **non touché** par cet audit). Secrets / `.env` non modifiés. Aucun push.

---

## 4. Infrastructure

### Cloudflare (manuel — ne pas « Cache Everything »)

1. Vérifier que HTML marketing (`/`, `/formations`, fiches) peut recevoir **edge cache** aligné sur `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400` (déjà émis pour `/` dans `next.config.ts`).
2. S’assurer que `/_next/static/*`, `/images/*` restent **immutable** (déjà header app).
3. **Ne jamais** mettre en cache : `/admin`, `/auth`, `/espace-apprenant`, `/api/*`, cookies de session.
4. Contrôler `CF-Cache-Status` (HIT/MISS) et `Age` sur HTML après déploiement Railway.
5. Brotli / HTTP/2–3 : laisser activés (défaut Cloudflare).
6. Bot Fight / WAF : l’agent curl reçoit **403** — normaliser User-Agent pour monitoring synthétique ou allowlist IP monitoring.

### o2switch

Si encore utilisé pour DNS/mail uniquement : **aucune action perf applicative**. L’origine app est Railway.

### Railway

1. Confirmer `startCommand = npm run start` et mémoire build 4096 Mo (déjà).
2. Après déploiement du commit `0a7050e9`+, purger éventuellement le cache Cloudflare HTML.
3. Surveiller cold start / TTFB région (objectif ≤ 800 ms document).

### Supabase

1. Pages vitrine ISR : éviter les fetches bloquants non critiques (avis Google déjà tolérant en build).
2. Ne pas exposer de réponses authentifiées en cache public.

### Actions manuelles restantes

1. Sur ton Mac :  
   ```bash
   npm run build && PORT=3010 npm run start
   npm run perf:lighthouse:mobile -- --out docs/perf/baseline-$(date +%Y-%m-%d) \
     http://127.0.0.1:3010/ http://127.0.0.1:3010/formations
   npm run perf:lighthouse:mobile -- --out docs/perf/prod-$(date +%Y-%m-%d)
   ```
2. PageSpeed Insights (mobile + desktop) sur `/` et `/formations` — noter CrUX p75 LCP/INP/CLS.
3. Appliquer les checks Cloudflare ci-dessus.
4. Screenshots responsive 360→1920 : **Non réalisés** dans l’agent (navigateur MCP instable).

---

## 5. Contrôle qualité

| Contrôle | Résultat |
|---|---|
| Build production | **OK** (15/12/2026) — Next 16.1.6 Turbopack, 470 pages générées ; warnings fetch Google Places / dates-lieux hors réseau build |
| TypeScript | Inclus dans `next build` — build finalisé sans échec listé |
| ESLint | **Non exécuté** dans cette session |
| Tests automatisés / Playwright e2e | **Non exécutés** (Chrome headless agent cassé) |
| Formulaires | Contact catalogue différé — **à retester manuellement** (affichage + envoi en staging, sans spam prod) |
| SEO (titles, canonical, JSON-LD) | **Non modifié** volontairement |
| Visuel / charte | Poppins retiré des layouts commerciaux → Inter/Outfit (charte runtime actuelle) |
| Responsive screenshots | **Non mesuré** |
| Hydratation | **Non instrumenté** |

---

## 6. Maintien des performances

### Commandes

```bash
# Baseline Lighthouse (si Chrome headless fonctionne sur la machine)
npm run perf:lighthouse -- --out docs/perf/baseline-YYYY-MM-DD
npm run perf:lighthouse:mobile -- --out docs/perf/baseline-YYYY-MM-DD

# Probe Timing (alternative)
npm run build && PORT=3010 npm run start
npm run perf:probe:mobile -- --out tmp/perf-audit/probe -- \
  http://127.0.0.1:3010/ http://127.0.0.1:3010/formations
```

### Seuils d’alerte (lab, tolérance ±10–15 %)

| Métrique | Alerte mobile lab |
|---|---|
| Perf Lighthouse | &lt; 85 |
| LCP | &gt; 3,0 s |
| TBT | &gt; 300 ms |
| CLS | &gt; 0,1 |
| TTFB document | &gt; 800 ms |

Ne pas ajouter de dépendance de production. **Ne pas brancher LHCI sur le pipeline Railway** sans validation Laure.

### Budgets internes (indicatif)

- Hero mobile ≤ 150 Ko / desktop ≤ 300 Ko (sources déjà WebP ~67–82 Ko sur heroes principaux).
- JS initial compressé ≤ 200 Ko — à revalider après déploiement catalogue.
- Fonts : **Inter 400/700 + Outfit 700** uniquement sur pages marketing.

---

## 7. Vérification finale (auto-critique)

| Question | Réponse |
|---|---|
| Es-tu sûr que les perfs se sont améliorées ? | **Partiellement** : correctifs justifiés et déjà en HEAD ; **gains chiffrés après non prouvés** dans cette session |
| Gains annoncés mesurés ? | **Non** pour l’après — uniquement baseline 07/12 |
| Tests avant/après comparables ? | **Non** (prod LH avant vs local/agent après impossible) |
| Compatible hébergement ? | **Oui** (Node Railway + `next/image` + headers existants) |
| Mobile plus rapide ? | **Probable** sur `/formations` (moins de JS initial) — **à confirmer** |
| Design préservé ? | Oui (pas de refonte visuelle ; fonts alignées layout racine) |
| Formulaires ? | Catalogue : chargement différé — **retest manuel requis** |
| SEO préservé ? | Oui |
| Build OK ? | Oui |
| Réversible ? | Oui via git |
| Limites documentées ? | Oui (sections 1–2, 4–5) |

---

*Rapport généré dans le cadre de l’audit performance laureolivie.fr — ne pas confondre TBT (lab) et INP (interaction réelle).*
