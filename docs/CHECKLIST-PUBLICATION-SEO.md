# Checklist publication SEO — laureolivie.fr

À cocher **avant** de merger / déployer toute nouvelle page publique indexable.

---

## 1. Intention & cannibalisation

- [ ] L’intention de recherche est **unique** (pas déjà couverte par une fiche, un pilier, un guide ou un article).
- [ ] Si intention proche : canonical, différenciation nette, ou plan 301 validé par Laure — **pas** de double page 200.
- [ ] Slug aligné sur `lib/internal-links.ts` (`LINKS`) — **jamais** d’URL en dur ailleurs.
- [ ] Public autorisé (BTP, MOE, AMO bâtiment, CDT…) — pas « artisans » comme label principal.

---

## 2. Contenu & Qualiopi

- [ ] 1 seul H1 ; H2/H3 en questions quand c’est naturel.
- [ ] Faits issus de `lib/site-config.ts` / `data/formations.ts` (tarifs, SIRET 00028, Paris 12e, Qualiopi…).
- [ ] Présentiel + zone IDF rappelés sur pages commerciales.
- [ ] Pas de bloc « En bref » ; pas de CPF sauf « non éligible » ; pas de promesses OPCO garanties.
- [ ] Fiche formation : 9 sections Qualiopi via composants catalogue.
- [ ] Promesses chiffrées → `<DisclaimerGains />`.

---

## 3. Métadonnées Next.js

- [ ] `metadata` ou `generateMetadata` avec `createPageMetadata` / `buildMetadata` et `path` correct.
- [ ] Title ≤ ~60 car. **avec** suffixe `| Laure Olivié` (via helper).
- [ ] Meta description ~140–160 car., rédigée à la main, mot-clé en tête + CTA.
- [ ] Canonical auto-référencé (pas l’accueil).
- [ ] `robots: index` sauf page volontairement noindex.
- [ ] Open Graph cohérent ; image si page stratégique.

---

## 4. Maillage

- [ ] ≥ 1 lien depuis une page déjà indexable (nav, hub parent, article, fiche sœur).
- [ ] ≥ 3 liens contextuels sortants utiles (fiche + satellite + local/organisme) sur pages cluster.
- [ ] Ancres descriptives ; pas 2 liens vers la même URL sur la page.
- [ ] Blog : max 5 liens internes ; pas de lien vers parcours **masqués** (référent IA, CDT parcours, AMO parcours tant que non publiés).
- [ ] Cas client → formation correspondante si elle existe.

---

## 5. Sitemap / robots / GEO

- [ ] URL ajoutée au mécanisme sitemap (`getAdditionalMarketingRoutes`, registre, ou source données) — **pas** oubliée.
- [ ] Pas d’URL 3xx, noindex, merci, filtre, PDF hors exceptions, dans le sitemap.
- [ ] `lastmod` via `resolveSitemapLastModified` (date de contenu réelle).
- [ ] Si faits site changés : `npm run llms:sync`.
- [ ] Schema JSON-LD adapté (Course, Article, Breadcrumb, FAQ si pertinent) via `lib/schema*`.

---

## 6. Contrôles automatiques (obligatoires)

```bash
npm run audit:seo
npm run check:links
npm run audit:sitemap
npm run test:robots-txt
npm run test:llms-txt   # si llms synchronisé
```

Optionnels selon le type de page :

```bash
npm run audit:metadescriptions-seo-geo
npm run validate:schema
npm run audit:cta-labels
npm run check:interdits
```

- [ ] `audit:seo` = 0 erreur bloquante  
- [ ] `check:links` = 0 404 / redirect-source  

---

## 7. Après déploiement

- [ ] URL répond **200** (canonical = URL finale).
- [ ] Présente dans `https://www.laureolivie.fr/sitemap.xml` si indexable.
- [ ] Inspection GSC des URLs prioritaires (pas Indexing API en masse).
- [ ] Vérifier que les espaces `/admin`, `/auth`, `/espace-apprenant` restent protégés.

---

## Interdits absolus (rappel)

Ne pas modifier sans accord écrit : URLs/slugs existants, redirections stratégiques, stratégie d’indexation, suppression/fusion de pages, permissions bots d’entraînement, paramètre GSC IA générative.
