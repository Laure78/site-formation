# SEO et GEO — Retours de formation

## Hub `/retours-formations`

- Title (spec) : `Retours de formation IA BTP et interventions | Laure Olivié`
- Description : formations et interventions auprès entreprises, orgas pro, écoles d’ingénieurs
- JSON-LD : `CollectionPage` — `buildRetoursFormationsHubJsonLd()` dans `lib/retours-formations-schema.ts`

## Page détail

- `createPageMetadata()` — `lib/seo.ts` (title ≤ 60 car. avec suffixe marque selon `appendAuthorSuffix`)
- Meta description 140–160 car., phrase complète
- Canonical auto via `path` dans metadata
- OG image : WebP 1200×630 sous `public/images/retours-formations/<slug>/`
- JSON-LD : `@graph` Article + BreadcrumbList + Organization/Person + FAQ si `getFAQSchema` retourne un schéma (seuil FAQ projet)
- Dates : `datePublished` / `dateModified` = dates réelles du contenu (ISO `YYYY-MM-DD`)

## Expressions cibles (naturelles, pas de bourrage)

Formation IA BTP · intelligence artificielle BTP · ChatGPT BTP · Claude BTP · présentiel Île-de-France · cas d’usage métier (CR, CCTP, devis, etc.)

## Maillage obligatoire

- ≥ 3 liens internes contextuels : formation catalogue (`data/formations`), guide métier (`LINKS` dans `lib/internal-links.ts`), hub ressources
- Pas deux liens vers la même URL sur une page
- Hub index : lien depuis carte + nav organisme + optionnel `RessourcesHubValueSections`

## Fichiers à mettre à jour

1. `lib/retours-formations.ts` — metadata de l’entrée
2. `lib/breadcrumb-trail.ts` — titre fil
3. `lib/internal-links.ts` — constante URL si besoin
4. `app/sitemap.ts`
5. `lib/llms-txt-content.ts` + `LLMS_TXT_LAST_UPDATED` + `npm run llms:sync`

## Interdits JSON-LD

- Review, AggregateRating, partenariat non justifié
- Chiffres participants / satisfaction non sourcés