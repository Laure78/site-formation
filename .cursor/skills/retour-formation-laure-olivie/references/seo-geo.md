# SEO et GEO — Retours de formation

## Hub `/retours-formations`

| Champ | Règle |
|-------|--------|
| Title segment | `Retours de formation IA BTP` → suffixe auto ` \| Laure Olivié` via `createPageMetadata` |
| Meta description | Phrase complète 140–160 car., fédérations / écoles / cas pratiques — `RETOURS_FORMATIONS_HUB_SEO` |
| H1 | `Retours de formation et interventions IA BTP` (composant hub, pas dans metadata) |
| Intro GEO | Résumé autonome en 2 paragraphes : PME BTP, Qualiopi, OFC, présentiel IDF, ChatGPT/Claude — **sans nouveau bloc graphique** |
| Open Graph | `openGraphTitle` / `openGraphDescription` dédiés ; type `website` ; image WebP 1200×630 |
| JSON-LD | `@graph` : `CollectionPage` + `ItemList` (registre publié) + `BreadcrumbList` ; `publisher` → `@id` organisation layout (pas de nœud Organization dupliqué) |
| Maillage | ESTP (carte), catalogue, `/a-propos`, ressources, `/avis-clients` |
| Indexabilité | Canonical `path` ; pas de `noindex` ; entrée `app/sitemap.ts` + `ROUTE_SOURCE_FILES` dans `lib/sitemap-last-modified.ts` |

## Page détail `/retours-formations/<slug>`

| Champ | Règle |
|-------|--------|
| Title | Mot-clé + bénéfice, `descriptionFinal: true`, `appendAuthorSuffix: false` |
| Meta description | Rédigée à la main, 140–160 car., CTA implicite |
| H1 | Aligné sur l’intention (distinct du title) |
| Bloc « En bref » | 2–3 phrases factuelles, dates/lieu/durée, cas fictif vs réel, liens métier sans doublon d’URL |
| Open Graph | Type `article` ; `article:published_time` / `modified_time` ≠ date d’intervention si publication ultérieure |
| `datePublishedIso` / `dateModifiedIso` | Registre `lib/retours-formations.ts` |
| JSON-LD | `@graph` : `WebPage`, `Article`, `BreadcrumbList`, FAQ si seuil ; `author` / `publisher` par `@id` ; `about` + `mentions` ; `isPartOf` → hub `#collection` ; **pas** de nœuds Person/Organization complets (layout global) |
| Images | `alt` factuels ≤ 125 car. — pas de listes de mots-clés |

## Maillage page détail (vérifier routes `LINKS`)

- Hub retours · 3 guides (`guide-chatgpt-btp`, `guide-claude-btp`, `guide-conducteur-de-travaux`) · fiche formation associée · parcours métier · financement · `CtaVisio` (`/prendre-rdv`)
- **Max 5 liens** vers des URLs distinctes par section ; pas 2 liens même URL sur la page

## GEO (moteurs génératifs)

- Auteur et organisme identifiables dès l’intro
- Dates et lieux précis ; acronymes métier développés à la première occurrence (MOE, CCTP, etc.)
- Contenus citables hors contexte ; FAQ visible et factuelle
- Lien vers site officiel de l’événement si applicable (ex. EduBIM)
- Ne pas présenter un client / école comme partenaire commercial permanent
- Pas de meta keywords ; pas de propriété schema.org inventée ; pas de promesse de citation IA

## Fichiers systématiques

1. `lib/retours-formations.ts` — SEO + registre + `datePublishedIso` / `dateModifiedIso`
2. `lib/retours-formations-<slug>-content.ts` — H1, en bref, FAQ, `EDUBIM_SCHEMA_*` si besoin
3. `lib/retours-formations-schema.ts` — JSON-LD hub + détail
4. `lib/breadcrumb-trail.ts` si nouveau slug
5. `lib/sitemap-last-modified.ts` — `ROUTE_SOURCE_FILES` pour le slug
6. `lib/llms-txt-content.ts` + `LLMS_TXT_LAST_UPDATED` + `npm run llms:sync`

## Contrôles

- `npm run validate:schema` · `npm run lint` · comparer title/description/JSON-LD dans le HTML généré
- `npm run audit:cta-labels` si CTA touchés

## Interdits JSON-LD

- Review, AggregateRating, partenariat non justifié
- Chiffres participants / satisfaction non sourcés
- Doublon Organization/Person déjà dans `GlobalSiteJsonLd`